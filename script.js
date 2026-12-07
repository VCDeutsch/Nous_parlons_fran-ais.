// Встроенная база противоположных французских глаголов (Verbes opposés)
const antonymsFrDatabase = [
  {
    level: "A1",
    front: {
      fr: "venir",
      ru: "приходить",
      frSentence: 'Je <span class="verb-red">viens</span> à la maison.',
      ruSentence: "Я прихожу домой.",
    },
    back: {
      fr: "partir",
      ru: "уходить / уезжать",
      frSentence: 'Je <span class="verb-red">pars</span> de la maison.',
      ruSentence: "Я ухожу из дома.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "donner",
      ru: "давать",
      frSentence: 'Je te <span class="verb-red">donne</span> le livre.',
      ruSentence: "Я даю тебе книгу.",
    },
    back: {
      fr: "prendre",
      ru: "брать",
      frSentence: 'Je <span class="verb-red">prends</span> le livre.',
      ruSentence: "Я беру книгу.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "ouvrir",
      ru: "открывать",
      frSentence: 'J\'<span class="verb-red">ouvre</span> la porte.',
      ruSentence: "Я открываю дверь.",
    },
    back: {
      fr: "fermer",
      ru: "закрывать",
      frSentence: 'Je <span class="verb-red">ferme</span> la porte.',
      ruSentence: "Я закрываю дверь.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "commencer",
      ru: "начинать",
      frSentence: 'Nous <span class="verb-red">commençons</span> le cours.',
      ruSentence: "Мы начинаем урок.",
    },
    back: {
      fr: "finir",
      ru: "заканчивать",
      frSentence: 'Nous <span class="verb-red">finissons</span> le cours.',
      ruSentence: "Мы заканчиваем урок.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "acheter",
      ru: "покупать",
      frSentence: 'J\'<span class="verb-red">achète</span> un vélo.',
      ruSentence: "Я покупаю велосипед.",
    },
    back: {
      fr: "vendre",
      ru: "продавать",
      frSentence: 'Je <span class="verb-red">vends</span> mon vélo.',
      ruSentence: "Я продаю свой велосипед.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "aimer",
      ru: "любить / нравиться",
      frSentence: 'J\'<span class="verb-red">aime</span> ce film.',
      ruSentence: "Мне нравится этот фильм.",
    },
    back: {
      fr: "détester",
      ru: "ненавидеть",
      frSentence: 'Je <span class="verb-red">déteste</span> ce film.',
      ruSentence: "Я ненавижу этот фильм.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "arriver",
      ru: "прибывать / приезжать",
      frSentence: 'Le train <span class="verb-red">arrive</span> à l\'heure.',
      ruSentence: "Поезд прибывает вовремя.",
    },
    back: {
      fr: "partir",
      ru: "отправляться / уезжать",
      frSentence: 'Le train <span class="verb-red">part</span> maintenant.',
      ruSentence: "Поезд отправляется сейчас.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "monter",
      ru: "подниматься",
      frSentence: 'Je <span class="verb-red">monte</span> l\'escalier.',
      ruSentence: "Я поднимаюсь по лестнице.",
    },
    back: {
      fr: "descendre",
      ru: "спускаться",
      frSentence: 'Je <span class="verb-red">descends</span> l\'escalier.',
      ruSentence: "Я спускаюсь по лестнице.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "entrer",
      ru: "входить",
      frSentence: 'J\'<span class="verb-red">entre</span> dans la pièce.',
      ruSentence: "Я вхожу в комнату.",
    },
    back: {
      fr: "sortir",
      ru: "выходить",
      frSentence: 'Je <span class="verb-red">sors</span> de la pièce.',
      ruSentence: "Я выхожу из комнаты.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "gagner",
      ru: "выигрывать",
      frSentence: 'Nous <span class="verb-red">gagnons</span> le match.',
      ruSentence: "Мы выигрываем матч.",
    },
    back: {
      fr: "perdre",
      ru: "проигрывать / терять",
      frSentence: 'Nous <span class="verb-red">perdons</span> le match.',
      ruSentence: "Мы проигрываем матч.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "allumer",
      ru: "включать (свет/прибор)",
      frSentence: 'J\'<span class="verb-red">allume</span> la lumière.',
      ruSentence: "Я включаю свет.",
    },
    back: {
      fr: "éteindre",
      ru: "выключать",
      frSentence: 'J\'<span class="verb-red">éteins</span> la lumière.',
      ruSentence: "Я выключаю свет.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "s'asseoir",
      ru: "садиться",
      frSentence: 'Je m\'<span class="verb-red">assieds</span> sur la chaise.',
      ruSentence: "Я сажусь на стул.",
    },
    back: {
      fr: "se lever",
      ru: "вставать",
      frSentence: 'Je me <span class="verb-red">lève</span> tôt.',
      ruSentence: "Я встаю рано.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "s'endormir",
      ru: "засыпать",
      frSentence: 'Le bébé <span class="verb-red">s\'endort</span> vite.',
      ruSentence: "Малыш быстро засыпает.",
    },
    back: {
      fr: "se réveiller",
      ru: "просыпаться",
      frSentence: 'Le bébé se <span class="verb-red">réveille</span>.',
      ruSentence: "Малыш просыпается.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "s'habiller",
      ru: "одеваться",
      frSentence: 'Je m\'<span class="verb-red">habille</span> chaudement.',
      ruSentence: "Я одеваюсь тепло.",
    },
    back: {
      fr: "se déshabiller",
      ru: "раздеваться",
      frSentence:
        'Je me <span class="verb-red">déshabille</span> avant de dormir.',
      ruSentence: "Я раздеваюсь перед сном.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "remplir",
      ru: "наполнять",
      frSentence: 'Je <span class="verb-red">remplis</span> la bouteille.',
      ruSentence: "Я наполняю бутылку.",
    },
    back: {
      fr: "vider",
      ru: "опустошать / выливать",
      frSentence: 'Je <span class="verb-red">vide</span> la bouteille.',
      ruSentence: "Я опустошаю бутылку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "économiser",
      ru: "копить / экономить",
      frSentence: "J'<span class=\"verb-red\">économise</span> de l'argent.",
      ruSentence: "Я коплю деньги.",
    },
    back: {
      fr: "dépenser",
      ru: "тратить",
      frSentence: 'Je <span class="verb-red">dépense</span> de l\'argent.',
      ruSentence: "Я трачу деньги.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "oublier",
      ru: "забывать",
      frSentence: 'J\'<span class="verb-red">oublie</span> souvent les clés.',
      ruSentence: "Я часто забываю ключи.",
    },
    back: {
      fr: "se souvenir",
      ru: "вспоминать / помнить",
      frSentence: 'Je me <span class="verb-red">souviens</span> de son nom.',
      ruSentence: "Я помню его имя.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "accepter",
      ru: "принимать / соглашаться",
      frSentence: 'J\'<span class="verb-red">accepte</span> ton invitation.',
      ruSentence: "Я принимаю твоё приглашение.",
    },
    back: {
      fr: "refuser",
      ru: "отказываться / отклонять",
      frSentence: 'Je <span class="verb-red">refuse</span> cette offre.',
      ruSentence: "Я отклоняю это предложение.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "pousser",
      ru: "толкать",
      frSentence: 'Je <span class="verb-red">pousse</span> la porte.',
      ruSentence: "Я толкаю дверь.",
    },
    back: {
      fr: "tirer",
      ru: "тянуть",
      frSentence: 'Je <span class="verb-red">tire</span> la porte.',
      ruSentence: "Я тяну дверь.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "construire",
      ru: "строить",
      frSentence: 'Ils <span class="verb-red">construisent</span> une maison.',
      ruSentence: "Они строят дом.",
    },
    back: {
      fr: "détruire",
      ru: "разрушать",
      frSentence: 'La tempête a <span class="verb-red">détruit</span> le toit.',
      ruSentence: "Буря разрушила крышу.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "augmenter",
      ru: "увеличивать / повышать",
      frSentence: 'Les prix <span class="verb-red">augmentent</span>.',
      ruSentence: "Цены растут.",
    },
    back: {
      fr: "diminuer",
      ru: "уменьшать / снижать",
      frSentence: 'Les prix <span class="verb-red">diminuent</span>.',
      ruSentence: "Цены снижаются.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "améliorer",
      ru: "улучшать",
      frSentence:
        'La pratique <span class="verb-red">améliore</span> le français.',
      ruSentence: "Практика улучшает французский.",
    },
    back: {
      fr: "aggraver",
      ru: "ухудшать / усугублять",
      frSentence:
        'Le retard <span class="verb-red">aggrave</span> la situation.',
      ruSentence: "Опоздание ухудшает ситуацию.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "accélérer",
      ru: "ускорять",
      frSentence: 'Le conducteur <span class="verb-red">accélère</span>.',
      ruSentence: "Водитель ускоряется.",
    },
    back: {
      fr: "ralentir",
      ru: "замедлять",
      frSentence: 'Le conducteur <span class="verb-red">ralentit</span>.',
      ruSentence: "Водитель замедляется.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "approuver",
      ru: "одобрять",
      frSentence: 'Le comité <span class="verb-red">approuve</span> le projet.',
      ruSentence: "Комитет одобряет проект.",
    },
    back: {
      fr: "désapprouver",
      ru: "не одобрять / осуждать",
      frSentence:
        'Le public <span class="verb-red">désapprouve</span> cette décision.',
      ruSentence: "Публика не одобряет это решение.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "élargir",
      ru: "расширять",
      frSentence: 'La ville va <span class="verb-red">élargir</span> la rue.',
      ruSentence: "Город расширит улицу.",
    },
    back: {
      fr: "rétrécir",
      ru: "сужать",
      frSentence: 'Le passage <span class="verb-red">rétrécit</span> ici.',
      ruSentence: "Проход здесь сужается.",
    },
  },
];

// Ключ для сохранения списка сложных французских слов в localStorage браузера
const STORAGE_KEY_HARD_WORDS = "french_antonyms_hard_words_v1";

// Резервное хранилище в памяти на случай, если localStorage недоступен
let memoryHardWords = new Set();

function getDb() {
  if (
    typeof antonymsFrDatabase !== "undefined" &&
    Array.isArray(antonymsFrDatabase)
  ) {
    return antonymsFrDatabase;
  }
  if (Array.isArray(window.antonymsFrDatabase)) {
    return window.antonymsFrDatabase;
  }
  return [];
}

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

function loadHardWordIndices() {
  const maxLen = getDb().length;
  if (!canUseStorage) return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_HARD_WORDS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxLen),
    );
  } catch (e) {
    return new Set();
  }
}

function getHardWordSet() {
  return canUseStorage ? persistedHardWords : memoryHardWords;
}

function saveHardWordSet(set) {
  if (!canUseStorage) {
    memoryHardWords = new Set(set);
    return;
  }
  try {
    window.localStorage.setItem(
      STORAGE_KEY_HARD_WORDS,
      JSON.stringify([...set]),
    );
  } catch (e) {
    memoryHardWords = new Set(set);
  }
}

const persistedHardWords = loadHardWordIndices();

let onlyHardMode = false;
let currentIndex = 0;

let isAutoPlaying = false;
let autoToken = 0;
let speechToken = 0;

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
  betweenSpeechItems: 650,
  afterResetFlip: 750,
  beforeFlip: 1200,
  flipAnimation: 900,
  afterFlipBeforeSpeak: 700,
  beforeNextCard: 1300,
};

// Скорость речи (1.0 — стандартная)
const SPEECH_RATES = {
  frVerb: 0.72,
  ruVerb: 0.85,
  frSentence: 0.72,
  ruSentence: 0.85,
};

function setStatusNotice(text) {
  if (hintTextEl) {
    hintTextEl.textContent = text;
  }
}

function updateLevelBadges(level) {
  const normalized = ["A1", "A2", "B1", "B2"].includes(level) ? level : "A1";
  const cssClass = `level-${normalized.toLowerCase()}`;

  [levelBadgeFront, levelBadgeBack].forEach((badge) => {
    if (!badge) return;
    badge.textContent = normalized;
    badge.className = `level-badge ${cssClass}`;
  });
}

function getActiveIndices() {
  const db = getDb();
  const hardSet = getHardWordSet();
  if (onlyHardMode && hardSet.size > 0) {
    return [...hardSet]
      .filter((idx) => idx >= 0 && idx < db.length)
      .sort((a, b) => a - b);
  }
  return db.map((_, idx) => idx);
}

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
      : "Нажмите на голубую плашку со словом, чтобы перевернуть карточку ↔",
  );
}

function syncHardCheckboxes(index) {
  const isHard = getHardWordSet().has(index);
  if (hardCheckboxFront) hardCheckboxFront.checked = isHard;
  if (hardCheckboxBack) hardCheckboxBack.checked = isHard;
}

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

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
}

function stopSpeech() {
  speechToken += 1;
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {
    // игнорируем
  }
}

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

function stopAutoMode({ cancelSpeech = true } = {}) {
  autoToken += 1;
  isAutoPlaying = false;
  updateAutoButton();
  if (cancelSpeech) {
    stopSpeech();
  }
}

function waitPause(ms, expectedAutoToken = null, expectedSpeechToken = null) {
  return new Promise((resolve) => {
    const isStillValid = () => {
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
        return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
        return false;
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

function findVoiceForLang(langCode) {
  try {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!Array.isArray(voices) || voices.length === 0) return null;

    const normalizedTarget = langCode.toLowerCase();
    const shortPrefix = normalizedTarget.split("-")[0];

    const exactMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase() === normalizedTarget,
    );
    if (exactMatch) return exactMatch;

    const prefixMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase().startsWith(shortPrefix),
    );
    return prefixMatch || null;
  } catch (e) {
    return null;
  }
}

function speakSinglePhrase(
  text,
  lang,
  rate,
  expectedAutoToken,
  expectedSpeechToken,
) {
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
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
        return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
        return false;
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

async function speakSideSequence(
  sideData,
  expectedAutoToken = null,
  expectedSpeechToken = null,
) {
  if (!sideData) return false;

  const isStillValid = () => {
    if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
      return false;
    if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
      return false;
    return true;
  };

  if (!isStillValid()) return false;

  const cleanFrSentence = stripHtml(sideData.frSentence);

  const ok1 = await speakSinglePhrase(
    sideData.fr,
    "fr-FR",
    SPEECH_RATES.frVerb,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!ok1 || !isStillValid()) return false;

  const pause1 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!pause1 || !isStillValid()) return false;

  const ok2 = await speakSinglePhrase(
    sideData.ru,
    "ru-RU",
    SPEECH_RATES.ruVerb,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!ok2 || !isStillValid()) return false;

  const pause2 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!pause2 || !isStillValid()) return false;

  const ok3 = await speakSinglePhrase(
    cleanFrSentence,
    "fr-FR",
    SPEECH_RATES.frSentence,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!ok3 || !isStillValid()) return false;

  const pause3 = await waitPause(
    TIMINGS.betweenSpeechItems,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!pause3 || !isStillValid()) return false;

  const ok4 = await speakSinglePhrase(
    sideData.ruSentence,
    "ru-RU",
    SPEECH_RATES.ruSentence,
    expectedAutoToken,
    expectedSpeechToken,
  );
  if (!ok4 || !isStillValid()) return false;

  return true;
}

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

    const okAfterFlip = await waitPause(
      TIMINGS.afterFlipBeforeSpeak,
      token,
      null,
    );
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

function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true });
  stopSpeech();
  if (card) card.classList.toggle("flipped");
}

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
        setStatusNotice(
          "Список сложных слов пока пуст — отметьте чекбокс на нужной карточке",
        );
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

if (
  "speechSynthesis" in window &&
  typeof window.speechSynthesis.addEventListener === "function"
) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

updateHardFilterButton();
updateAutoButton();
renderCard(currentIndex);
