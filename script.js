// Ключ для сохранения списка сложных французских слов в localStorage браузера
const STORAGE_KEY_HARD_WORDS = "french_antonyms_hard_words_v1";

// Резервное хранилище в памяти на случай, если localStorage недоступен
let memoryHardWords = new Set();

/**
 * Безопасно получает массив карточек из глобальной переменной antonymsFrDatabase.
 */
function getDb() {
  if (typeof antonymsFrDatabase !== "undefined" && Array.isArray(antonymsFrDatabase)) {
    return antonymsFrDatabase;
  }
  if (Array.isArray(window.antonymsFrDatabase)) {
    return window.antonymsFrDatabase;
  }
  return [];
}

/**
 * Проверяет доступность localStorage.
 */
function isStorageAvailable() {
  try {
    const key = "__fr_antonyms_test__";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return true;
  } catch (e) {
    return false;
  }
}

const canUseStorage = isStorageAvailable();

/**
 * Загружает сохранённые индексы сложных карточек и отсеивает некорректные значения.
 */
function loadHardWordIndices() {
  const maxLen = getDb().length;
  if (!canUseStorage) return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_HARD_WORDS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxLen)
    );
  } catch (e) {
    return new Set();
  }
}

/**
 * Возвращает активный Set со сложными словами.
 */
function getHardWordSet() {
  return canUseStorage ? persistedHardWords : memoryHardWords;
}

/**
 * Сохраняет Set со сложными словами в localStorage или в память.
 */
function saveHardWordSet(set) {
  if (!canUseStorage) {
    memoryHardWords = new Set(set);
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY_HARD_WORDS, JSON.stringify([...set]));
  } catch (e) {
    memoryHardWords = new Set(set);
  }
}

const persistedHardWords = loadHardWordIndices();

// Состояние навигации и режимов работы приложения
let onlyHardMode = false;
let currentIndex = 0;

let isAutoPlaying = false;
let autoToken = 0;   // Токен цикла авторежима
let speechToken = 0; // Токен текущей последовательности озвучки

// Получение ссылок на элементы DOM
const card = document.getElementById("flashcard");
const counterPrefixEl = document.getElementById("counter-prefix");
const counterSuffixEl = document.getElementById("counter-suffix");
const cardNumberInput = document.getElementById("card-number-input");
const hintTextEl = document.getElementById("hint-text");
const headerFront = document.getElementById("header-front");
const headerBack = document.getElementById("header-back");
const levelBadgeFront = document.getElementById("level-badge-front");
const levelBadgeBack = document.getElementById("level-badge-back");
const autoBtn = document.getElementById("autoBtn");
const hardFilterBtn = document.getElementById("hardFilterBtn");

const hardBoxFront = document.getElementById("hard-box-front");
const hardBoxBack = document.getElementById("hard-box-back");
const hardCheckboxFront = document.getElementById("hard-checkbox-front");
const hardCheckboxBack = document.getElementById("hard-checkbox-back");

const frontFrVerb = document.getElementById("front-fr-verb");
const frontFrSentence = document.getElementById("front-fr-sentence");
const frontRuVerb = document.getElementById("front-ru-verb");
const frontRuSentence = document.getElementById("front-ru-sentence");
const speakFrontBtn = document.getElementById("speak-front");

const backFrVerb = document.getElementById("back-fr-verb");
const backFrSentence = document.getElementById("back-fr-sentence");
const backRuVerb = document.getElementById("back-ru-verb");
const backRuSentence = document.getElementById("back-ru-sentence");
const speakBackBtn = document.getElementById("speak-back");

// Настройки пауз (в миллисекундах)
const TIMINGS = {
  betweenSpeechItems: 650,   // Пауза между каждым произнесённым фрагментом
  afterResetFlip: 750,       // Пауза после возврата карточки на лицевую сторону в авторежиме
  beforeFlip: 1200,          // Пауза после озвучки лицевой стороны перед переворотом
  flipAnimation: 900,        // Время проигрывания 3D-анимации переворота карточки
  afterFlipBeforeSpeak: 700, // Пауза после переворота перед озвучкой обратной стороны
  beforeNextCard: 1300       // Пауза после озвучки обратной стороны перед переходом к следующей карточке
};

// Скорость речи для французского и русского языков (1.0 — стандартная)
const SPEECH_RATES = {
  frVerb: 0.72,
  ruVerb: 0.85,
  frSentence: 0.72,
  ruSentence: 0.85
};

/**
 * Обновляет строку подсказки / статуса над карточкой.
 */
function setStatusNotice(text) {
  if (hintTextEl) {
    hintTextEl.textContent = text;
  }
}

/**
 * Обновляет бейдж уровня CEFR (A1, A2, B1, B2) на обеих сторонах карточки.
 */
function updateLevelBadges(level) {
  const normalized = ["A1", "A2", "B1", "B2"].includes(level) ? level : "A1";
  const cssClass = `level-${normalized.toLowerCase()}`;

  [levelBadgeFront, levelBadgeBack].forEach((badge) => {
    if (!badge) return;
    badge.textContent = normalized;
    badge.className = `level-badge ${cssClass}`;
  });
}

/**
 * Возвращает массив индексов карточек в зависимости от активного фильтра.
 */
function getActiveIndices() {
  const db = getDb();
  const hardSet = getHardWordSet();
  if (onlyHardMode && hardSet.size > 0) {
    return [...hardSet].filter((idx) => idx >= 0 && idx < db.length).sort((a, b) => a - b);
  }
  return db.map((_, idx) => idx);
}

/**
 * Обновляет счётчик карточек.
 */
function updateCounterDisplay(index) {
  const db = getDb();
  if (db.length === 0) {
    if (counterPrefixEl) counterPrefixEl.textContent = "Карточка";
    if (cardNumberInput) cardNumberInput.value = "0";
    if (counterSuffixEl) counterSuffixEl.textContent = "из 0";
    return;
  }

  if (onlyHardMode) {
    const active = getActiveIndices();
    const pos = active.indexOf(index);
    if (pos !== -1) {
      if (counterPrefixEl) counterPrefixEl.textContent = "Сложное слово";
      if (cardNumberInput) cardNumberInput.value = String(pos + 1);
      if (counterSuffixEl) counterSuffixEl.textContent = `из ${active.length}`;
      return;
    }
  }

  if (counterPrefixEl) counterPrefixEl.textContent = "Карточка";
  if (cardNumberInput) cardNumberInput.value = String(index + 1);
  if (counterSuffixEl) counterSuffixEl.textContent = `из ${db.length}`;
}

/**
 * Обновляет внешний вид кнопки фильтра сложных слов.
 */
function updateHardFilterButton() {
  if (!hardFilterBtn) return;
  const count = getHardWordSet().size;
  hardFilterBtn.textContent = onlyHardMode
    ? `★ Только сложные (${count})`
    : `★ Сложные (${count})`;
  hardFilterBtn.classList.toggle("active", onlyHardMode);

  setStatusNotice(
    onlyHardMode
      ? "Режим сложных слов: кликните по голубой плашке для переворота ↔"
      : "Нажмите на голубую плашку со словом, чтобы перевернуть карточку ↔"
  );
}

/**
 * Синхронизирует состояние чекбоксов на обеих сторонах карточки.
 */
function syncHardCheckboxes(index) {
  const isHard = getHardWordSet().has(index);
  if (hardCheckboxFront) hardCheckboxFront.checked = isHard;
  if (hardCheckboxBack) hardCheckboxBack.checked = isHard;
}

/**
 * Сохраняет или снимает отметку «Сложное слово» для карточки по индексу.
 */
function setHardWordState(index, checked) {
  const hardSet = getHardWordSet();
  if (checked) {
    hardSet.add(index);
  } else {
    hardSet.delete(index);
  }
  saveHardWordSet(hardSet);
  syncHardCheckboxes(currentIndex);
  updateHardFilterButton();

  if (onlyHardMode && !checked) {
    const hardList = [...hardSet].sort((a, b) => a - b);
    if (hardList.length === 0) {
      onlyHardMode = false;
      updateHardFilterButton();
      renderCard(currentIndex);
    } else if (!hardList.includes(currentIndex)) {
      currentIndex = hardList[0];
      renderCard(currentIndex);
    } else {
      updateCounterDisplay(currentIndex);
    }
  }
}

/**
 * Удаляет HTML-теги из строки французского примера.
 */
function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
}

/**
 * Останавливает текущую озвучку и сбрасывает ожидающие таймеры.
 */
function stopSpeech() {
  speechToken += 1;
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {
    // Игнорируем сбои speechSynthesis
  }
}

/**
 * Обновляет текст и состояние кнопки «Авто» / «Стоп».
 */
function updateAutoButton() {
  if (!autoBtn) return;
  if (isAutoPlaying) {
    autoBtn.textContent = "⏹ Стоп";
    autoBtn.classList.add("active");
  } else {
    autoBtn.textContent = "▶ Авто";
    autoBtn.classList.remove("active");
  }
}

/**
 * Останавливает авторежим; при необходимости прерывает озвучку.
 */
function stopAutoMode({ cancelSpeech = true } = {}) {
  autoToken += 1;
  isAutoPlaying = false;
  updateAutoButton();
  if (cancelSpeech) {
    stopSpeech();
  }
}

/**
 * Универсальная пауза на заданное число миллисекунд с проверкой токенов.
 */
function waitPause(ms, expectedAutoToken = null, expectedSpeechToken = null) {
  return new Promise((resolve) => {
    const isStillValid = () => {
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken) return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken) return false;
      return true;
    };

    if (!isStillValid()) {
      resolve(false);
      return;
    }

    const timer = setTimeout(() => {
      clearInterval(watcher);
      resolve(isStillValid());
    }, ms);

    const watcher = setInterval(() => {
      if (!isStillValid()) {
        clearTimeout(timer);
        clearInterval(watcher);
        resolve(false);
      }
    }, 50);
  });
}

/**
 * Подбирает голос из установленных в браузере под указанный язык ('fr-FR' или 'ru-RU').
 */
function findVoiceForLang(langCode) {
  try {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!Array.isArray(voices) || voices.length === 0) return null;

    const normalizedTarget = langCode.toLowerCase();
    const shortPrefix = normalizedTarget.split("-")[0];

    const exactMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase() === normalizedTarget
    );
    if (exactMatch) return exactMatch;

    const prefixMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase().startsWith(shortPrefix)
    );
    return prefixMatch || null;
  } catch (e) {
    return null;
  }
}

/**
 * Произносит одну фразу на заданном языке и ждёт окончания воспроизведения.
 */
function speakSinglePhrase(text, lang, rate, expectedAutoToken, expectedSpeechToken) {
  return new Promise((resolve) => {
    const cleanText = String(text || "").trim();
    if (!cleanText) {
      resolve(true);
      return;
    }

    if (!("speechSynthesis" in window)) {
      resolve(false);
      return;
    }

    const isStillValid = () => {
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken) return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken) return false;
      return true;
    };

    if (!isStillValid()) {
      resolve(false);
      return;
    }

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearInterval(abortWatcher);
      resolve(result);
    };

    const abortWatcher = setInterval(() => {
      if (!isStillValid()) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // игнорируем
        }
        finish(false);
      }
    }, 50);

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = rate;

      const matchedVoice = findVoiceForLang(lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        finish(isStillValid());
      };

      utterance.onerror = (event) => {
        if (event && event.error === "interrupted") {
          finish(false);
          return;
        }
        finish(isStillValid());
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      finish(false);
    }
  });
}

/**
 * Озвучивает одну сторону карточки в порядке:
 * 1) Французское слово
 * 2) Русский перевод слова
 * 3) Французское предложение
 * 4) Русский перевод предложения
 */
async function speakSideSequence(sideData, expectedAutoToken = null, expectedSpeechToken = null) {
  if (!sideData) return false;

  const isStillValid = () => {
    if (expectedAutoToken !== null && expectedAutoToken !== autoToken) return false;
    if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken) return false;
    return true;
  };

  if (!isStillValid()) return false;

  const cleanFrSentence = stripHtml(sideData.frSentence);

  // 1. Французское слово
  const ok1 = await speakSinglePhrase(
    sideData.fr,
    "fr-FR",
    SPEECH_RATES.frVerb,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!ok1 || !isStillValid()) return false;

  const pause1 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!pause1 || !isStillValid()) return false;

  // 2. Русский перевод слова
  const ok2 = await speakSinglePhrase(
    sideData.ru,
    "ru-RU",
    SPEECH_RATES.ruVerb,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!ok2 || !isStillValid()) return false;

  const pause2 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!pause2 || !isStillValid()) return false;

  // 3. Французское предложение
  const ok3 = await speakSinglePhrase(
    cleanFrSentence,
    "fr-FR",
    SPEECH_RATES.frSentence,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!ok3 || !isStillValid()) return false;

  const pause3 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!pause3 || !isStillValid()) return false;

  // 4. Русский перевод предложения
  const ok4 = await speakSinglePhrase(
    sideData.ruSentence,
    "ru-RU",
    SPEECH_RATES.ruSentence,
    expectedAutoToken,
    expectedSpeechToken
  );
  if (!ok4 || !isStillValid()) return false;

  return true;
}

/**
 * Запуск озвучки выбранной стороны ("front" или "back") по нажатию кнопки в правом верхнем углу.
 */
async function triggerManualSideSpeech(sideKey) {
  if (!("speechSynthesis" in window)) {
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  if (isAutoPlaying) {
    stopAutoMode({ cancelSpeech: false });
  }

  stopSpeech();
  const currentSpeechToken = speechToken;

  const item = getDb()[currentIndex];
  if (!item || !item[sideKey]) return;

  await speakSideSequence(item[sideKey], null, currentSpeechToken);
}

/**
 * Отрисовывает карточку по указанному индексу и возвращает её на лицевую сторону.
 */
function renderCard(index) {
  const db = getDb();
  if (db.length === 0) {
    updateCounterDisplay(0);
    return;
  }

  const safeIndex = ((index % db.length) + db.length) % db.length;
  currentIndex = safeIndex;

  if (card) card.classList.remove("flipped");

  const item = db[safeIndex];
  if (!item) return;

  updateLevelBadges(item.level);

  if (frontFrVerb) frontFrVerb.textContent = item.front.fr;
  if (frontFrSentence) frontFrSentence.innerHTML = item.front.frSentence;
  if (frontRuVerb) frontRuVerb.textContent = item.front.ru;
  if (frontRuSentence) frontRuSentence.textContent = item.front.ruSentence;

  if (backFrVerb) backFrVerb.textContent = item.back.fr;
  if (backFrSentence) backFrSentence.innerHTML = item.back.frSentence;
  if (backRuVerb) backRuVerb.textContent = item.back.ru;
  if (backRuSentence) backRuSentence.textContent = item.back.ruSentence;

  syncHardCheckboxes(safeIndex);
  updateCounterDisplay(safeIndex);
}

/**
 * Переход к карточке по номеру из поля ввода.
 */
function jumpToInputCard() {
  const db = getDb();
  if (db.length === 0 || !cardNumberInput) return;

  const rawValue = cardNumberInput.value.trim();
  const num = parseInt(rawValue, 10);

  if (Number.isNaN(num)) {
    updateCounterDisplay(currentIndex);
    return;
  }

  stopAutoMode({ cancelSpeech: true });

  if (onlyHardMode) {
    const active = getActiveIndices();
    if (active.length === 0) {
      updateCounterDisplay(currentIndex);
      return;
    }
    const clampedPos = Math.min(Math.max(num, 1), active.length) - 1;
    currentIndex = active[clampedPos];
    renderCard(currentIndex);
    return;
  }

  const clampedIndex = Math.min(Math.max(num, 1), db.length) - 1;
  currentIndex = clampedIndex;
  renderCard(currentIndex);
}

if (cardNumberInput) {
  cardNumberInput.addEventListener("focus", () => {
    cardNumberInput.select();
  });

  cardNumberInput.addEventListener("input", () => {
    cardNumberInput.value = cardNumberInput.value.replace(/\D+/g, "");
  });

  cardNumberInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      jumpToInputCard();
      cardNumberInput.blur();
    } else if (e.key === "Escape") {
      updateCounterDisplay(currentIndex);
      cardNumberInput.blur();
    }
  });

  cardNumberInput.addEventListener("blur", () => {
    jumpToInputCard();
  });
}

/**
 * Шаг вперёд (delta = 1) или назад (delta = -1).
 */
function stepCard(delta) {
  const db = getDb();
  if (db.length === 0) return;

  const active = getActiveIndices();
  if (active.length === 0) {
    currentIndex = (currentIndex + delta + db.length) % db.length;
    renderCard(currentIndex);
    return;
  }

  let pos = active.indexOf(currentIndex);
  if (pos === -1) {
    currentIndex = active[0];
  } else {
    pos = (pos + delta + active.length) % active.length;
    currentIndex = active[pos];
  }
  renderCard(currentIndex);
}

/**
 * Основной цикл авторежима.
 */
async function runAutoLoop(token) {
  const db = getDb();

  while (isAutoPlaying && token === autoToken) {
    const active = getActiveIndices();
    if (active.length === 0) break;

    if (!active.includes(currentIndex)) {
      currentIndex = active[0];
      renderCard(currentIndex);
    }

    const item = db[currentIndex];
    if (!item) break;

    if (card && card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      const okReset = await waitPause(TIMINGS.afterResetFlip, token, null);
      if (!okReset) return;
    }

    const okFront = await speakSideSequence(item.front, token, null);
    if (!okFront) return;

    const okBeforeFlip = await waitPause(TIMINGS.beforeFlip, token, null);
    if (!okBeforeFlip) return;

    if (card) card.classList.add("flipped");
    const okFlipAnim = await waitPause(TIMINGS.flipAnimation, token, null);
    if (!okFlipAnim) return;

    const okAfterFlip = await waitPause(TIMINGS.afterFlipBeforeSpeak, token, null);
    if (!okAfterFlip) return;

    const okBack = await speakSideSequence(item.back, token, null);
    if (!okBack) return;

    const okBeforeNext = await waitPause(TIMINGS.beforeNextCard, token, null);
    if (!okBeforeNext) return;

    const updatedActive = getActiveIndices();
    if (updatedActive.length === 0) break;
    const pos = updatedActive.indexOf(currentIndex);
    const nextPos = pos === -1 ? 0 : (pos + 1) % updatedActive.length;
    currentIndex = updatedActive[nextPos];
    renderCard(currentIndex);
  }

  stopAutoMode({ cancelSpeech: false });
}

/**
 * Включает или выключает режим «Авто».
 */
function toggleAutoMode() {
  if (isAutoPlaying) {
    stopAutoMode({ cancelSpeech: true });
    return;
  }

  if (!("speechSynthesis" in window)) {
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  if (onlyHardMode && getHardWordSet().size === 0) {
    onlyHardMode = false;
    updateHardFilterButton();
    setStatusNotice("Сложных слов нет — авторежим запущен по всем карточкам");
  }

  stopSpeech();
  autoToken += 1;
  const currentToken = autoToken;
  isAutoPlaying = true;
  updateAutoButton();
  runAutoLoop(currentToken);
}

/**
 * Переворачивает карточку вручную при клике на голубую шапку.
 */
function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true });
  stopSpeech();
  if (card) card.classList.toggle("flipped");
}

// Назначение обработчиков событий интерфейса
if (headerFront) headerFront.addEventListener("click", toggleCardFlip);
if (headerBack) headerBack.addEventListener("click", toggleCardFlip);

if (hardBoxFront) {
  hardBoxFront.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target !== hardCheckboxFront && hardCheckboxFront) {
      hardCheckboxFront.checked = !hardCheckboxFront.checked;
      setHardWordState(currentIndex, hardCheckboxFront.checked);
    }
  });
}

if (hardBoxBack) {
  hardBoxBack.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target !== hardCheckboxBack && hardCheckboxBack) {
      hardCheckboxBack.checked = !hardCheckboxBack.checked;
      setHardWordState(currentIndex, hardCheckboxBack.checked);
    }
  });
}

if (hardCheckboxFront) {
  hardCheckboxFront.addEventListener("change", (e) => {
    e.stopPropagation();
    setHardWordState(currentIndex, e.target.checked);
  });
}

if (hardCheckboxBack) {
  hardCheckboxBack.addEventListener("change", (e) => {
    e.stopPropagation();
    setHardWordState(currentIndex, e.target.checked);
  });
}

if (speakFrontBtn) {
  speakFrontBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerManualSideSpeech("front");
  });
}

if (speakBackBtn) {
  speakBackBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerManualSideSpeech("back");
  });
}

if (hardFilterBtn) {
  hardFilterBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true });
    stopSpeech();

    if (!onlyHardMode) {
      if (getHardWordSet().size === 0) {
        setStatusNotice("Список сложных слов пока пуст — отметьте чекбокс на нужной карточке");
        return;
      }
      onlyHardMode = true;
      const hardList = getActiveIndices();
      if (!hardList.includes(currentIndex)) {
        currentIndex = hardList[0];
      }
    } else {
      onlyHardMode = false;
    }

    updateHardFilterButton();
    renderCard(currentIndex);
  });
}

if (autoBtn) {
  autoBtn.addEventListener("click", toggleAutoMode);
}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const randomBtn = document.getElementById("randomBtn");

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true });
    stopSpeech();
    stepCard(1);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true });
    stopSpeech();
    stepCard(-1);
  });
}

if (randomBtn) {
  randomBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true });
    stopSpeech();
    const active = getActiveIndices();
    if (active.length <= 1) return;

    let nextIdx;
    do {
      nextIdx = active[Math.floor(Math.random() * active.length)];
    } while (nextIdx === currentIndex);

    currentIndex = nextIdx;
    renderCard(currentIndex);
  });
}

if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

// Первичная инициализация интерфейса
updateHardFilterButton();
updateAutoButton();
renderCard(currentIndex);