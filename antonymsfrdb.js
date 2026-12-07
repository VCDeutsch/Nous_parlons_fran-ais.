// Полная база противоположных французских слов (Verbes et antonymes opposés) — 319 карточек
// Формат: level (A1, A2, B1, B2), front (первое слово) <-> back (противоположное слово)
// В frSentence целевые слова выделены тегом <span class="verb-red">...</span>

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
  {
    level: "A1",
    front: {
      fr: "écrire",
      ru: "писать",
      frSentence: 'J\'<span class="verb-red">écris</span> le mot au crayon.',
      ruSentence: "Я пишу слово карандашом.",
    },
    back: {
      fr: "effacer",
      ru: "стирать",
      frSentence:
        'J\'<span class="verb-red">efface</span> le mot avec une gomme.',
      ruSentence: "Я стираю слово ластиком.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "rire",
      ru: "смеяться",
      frSentence: 'L\'enfant <span class="verb-red">rit</span>.',
      ruSentence: "Ребёнок смеётся.",
    },
    back: {
      fr: "pleurer",
      ru: "плакать",
      frSentence: 'L\'enfant <span class="verb-red">pleure</span>.',
      ruSentence: "Ребёнок плачет.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "demander",
      ru: "спрашивать",
      frSentence: 'Je <span class="verb-red">demande</span> au professeur.',
      ruSentence: "Я спрашиваю учителя.",
    },
    back: {
      fr: "répondre",
      ru: "отвечать",
      frSentence: 'Le professeur me <span class="verb-red">répond</span>.',
      ruSentence: "Учитель отвечает мне.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "chercher",
      ru: "искать",
      frSentence: 'Je <span class="verb-red">cherche</span> ma clé.',
      ruSentence: "Я ищу свой ключ.",
    },
    back: {
      fr: "trouver",
      ru: "находить",
      frSentence: 'Je <span class="verb-red">trouve</span> ma clé.',
      ruSentence: "Я нахожу свой ключ.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "envoyer",
      ru: "отправлять",
      frSentence: 'J\'<span class="verb-red">envoie</span> un message.',
      ruSentence: "Я отправляю сообщение.",
    },
    back: {
      fr: "recevoir",
      ru: "получать",
      frSentence: 'Tu <span class="verb-red">reçois</span> un message.',
      ruSentence: "Ты получаешь сообщение.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "vivre",
      ru: "жить",
      frSentence: 'La plante <span class="verb-red">vit</span>.',
      ruSentence: "Растение живо.",
    },
    back: {
      fr: "mourir",
      ru: "умирать / погибать",
      frSentence: 'La plante <span class="verb-red">meurt</span>.',
      ruSentence: "Растение погибает.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "parler",
      ru: "говорить",
      frSentence: 'Il <span class="verb-red">parle</span> doucement.',
      ruSentence: "Он говорит тихо.",
    },
    back: {
      fr: "se taire",
      ru: "молчать",
      frSentence: 'Il se <span class="verb-red">tait</span> maintenant.',
      ruSentence: "Он сейчас молчит.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "rester",
      ru: "оставаться",
      frSentence: 'Je <span class="verb-red">reste</span> à la maison.',
      ruSentence: "Я остаюсь дома.",
    },
    back: {
      fr: "quitter",
      ru: "покидать / уходить",
      frSentence: 'Je <span class="verb-red">quitte</span> la maison.',
      ruSentence: "Я покидаю дом.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "manger",
      ru: "есть",
      frSentence: 'Je <span class="verb-red">mange</span> une pomme.',
      ruSentence: "Я ем яблоко.",
    },
    back: {
      fr: "jeûner",
      ru: "голодать / поститься",
      frSentence: 'Il <span class="verb-red">jeûne</span> aujourd\'hui.',
      ruSentence: "Он сегодня голодает.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "boire",
      ru: "пить",
      frSentence: 'Je <span class="verb-red">bois</span> de l\'eau.',
      ruSentence: "Я пью воду.",
    },
    back: {
      fr: "cracher",
      ru: "выплёвывать",
      frSentence: 'Il <span class="verb-red">crache</span> l\'eau.',
      ruSentence: "Он выплёвывает воду.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "travailler",
      ru: "работать",
      frSentence: 'Je <span class="verb-red">travaille</span> le matin.',
      ruSentence: "Я работаю утром.",
    },
    back: {
      fr: "se reposer",
      ru: "отдыхать",
      frSentence: 'Je me <span class="verb-red">repose</span> le soir.',
      ruSentence: "Я отдыхаю вечером.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "courir",
      ru: "бежать",
      frSentence: 'L\'enfant <span class="verb-red">court</span> vite.',
      ruSentence: "Ребёнок быстро бежит.",
    },
    back: {
      fr: "marcher",
      ru: "идти шагом",
      frSentence: 'L\'enfant <span class="verb-red">marche</span> lentement.',
      ruSentence: "Ребёнок идёт медленно.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "naître",
      ru: "рождаться",
      frSentence: 'Le bébé <span class="verb-red">naît</span> en mai.',
      ruSentence: "Малыш рождается в мае.",
    },
    back: {
      fr: "décéder",
      ru: "умирать / скончаться",
      frSentence: 'Le vieil homme <span class="verb-red">décède</span>.',
      ruSentence: "Старик умирает.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "apprendre",
      ru: "учить / изучать",
      frSentence: 'J\'<span class="verb-red">apprends</span> le français.',
      ruSentence: "Я учу французский.",
    },
    back: {
      fr: "enseigner",
      ru: "преподавать / обучать",
      frSentence: 'Elle <span class="verb-red">enseigne</span> le français.',
      ruSentence: "Она преподаёт французский.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "prêter",
      ru: "одалживать (давать)",
      frSentence: 'Je te <span class="verb-red">prête</span> mon stylo.',
      ruSentence: "Я одалживаю тебе ручку.",
    },
    back: {
      fr: "emprunter",
      ru: "брать взаймы",
      frSentence: 'J\'<span class="verb-red">emprunte</span> un livre.',
      ruSentence: "Я беру книгу в библиотеке.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "aider",
      ru: "помогать",
      frSentence: 'Ce médicament m\'<span class="verb-red">aide</span>.',
      ruSentence: "Это лекарство помогает мне.",
    },
    back: {
      fr: "nuire",
      ru: "вредить",
      frSentence: 'Ce médicament me <span class="verb-red">nuit</span>.',
      ruSentence: "Это лекарство вредит мне.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "montrer",
      ru: "показывать",
      frSentence: 'Je te <span class="verb-red">montre</span> le cadeau.',
      ruSentence: "Я показываю тебе подарок.",
    },
    back: {
      fr: "cacher",
      ru: "прятать",
      frSentence: 'Je <span class="verb-red">cache</span> le cadeau.',
      ruSentence: "Я прячу подарок.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "garder",
      ru: "оставлять себе / хранить",
      frSentence: 'Je <span class="verb-red">garde</span> ce billet.',
      ruSentence: "Я оставляю этот билет себе.",
    },
    back: {
      fr: "jeter",
      ru: "выбрасывать",
      frSentence: 'Je <span class="verb-red">jette</span> ce papier.',
      ruSentence: "Я выбрасываю эту бумагу.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "tenir",
      ru: "держать",
      frSentence: 'Je <span class="verb-red">tiens</span> la corde.',
      ruSentence: "Я держу верёвку.",
    },
    back: {
      fr: "lâcher",
      ru: "отпускать",
      frSentence: 'Je <span class="verb-red">lâche</span> la corde.',
      ruSentence: "Я отпускаю верёвку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "verser",
      ru: "наливать",
      frSentence: 'Je <span class="verb-red">verse</span> de l\'eau.',
      ruSentence: "Я наливаю воду.",
    },
    back: {
      fr: "renverser",
      ru: "выливать / проливать",
      frSentence: 'Je <span class="verb-red">renverse</span> l\'eau.',
      ruSentence: "Я выливаю воду.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "grossir",
      ru: "набирать вес / полнеть",
      frSentence: 'Je <span class="verb-red">grossis</span> en hiver.',
      ruSentence: "Я набираю вес зимой.",
    },
    back: {
      fr: "maigrir",
      ru: "худеть",
      frSentence: 'Je <span class="verb-red">maigris</span> en été.',
      ruSentence: "Я худею летом.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "lever",
      ru: "поднимать",
      frSentence: 'Je <span class="verb-red">lève</span> le bras.',
      ruSentence: "Я поднимаю руку.",
    },
    back: {
      fr: "baisser",
      ru: "опускать",
      frSentence: 'Je <span class="verb-red">baisse</span> le bras.',
      ruSentence: "Я опускаю руку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "allumer (le feu)",
      ru: "зажигать",
      frSentence: 'J\'<span class="verb-red">allume</span> la bougie.',
      ruSentence: "Я зажигаю свечу.",
    },
    back: {
      fr: "souffler",
      ru: "задувать / тушить",
      frSentence: 'Je <span class="verb-red">souffle</span> la bougie.',
      ruSentence: "Я задуваю свечу.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "permettre",
      ru: "разрешать",
      frSentence:
        'Les parents <span class="verb-red">permettent</span> la sortie.',
      ruSentence: "Родители разрешают прогулку.",
    },
    back: {
      fr: "interdire",
      ru: "запрещать",
      frSentence:
        'Les parents <span class="verb-red">interdisent</span> la sortie.',
      ruSentence: "Родители запрещают прогулку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "approuver",
      ru: "соглашаться",
      frSentence: 'J\'<span class="verb-red">approuve</span> ton idée.',
      ruSentence: "Я согласен с твоей идеей.",
    },
    back: {
      fr: "contredire",
      ru: "возражать / противоречить",
      frSentence: 'Je te <span class="verb-red">contredis</span>.',
      ruSentence: "Я тебе возражаю.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "réussir",
      ru: "сдавать (экзамен)",
      frSentence: 'Elle <span class="verb-red">réussit</span> l\'examen.',
      ruSentence: "Она сдаёт экзамен.",
    },
    back: {
      fr: "échouer",
      ru: "проваливать (экзамен)",
      frSentence: 'Elle <span class="verb-red">échoue</span> à l\'examen.',
      ruSentence: "Она проваливает экзамен.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se réjouir",
      ru: "радоваться",
      frSentence: 'Je me <span class="verb-red">réjouis</span> de la nouvelle.',
      ruSentence: "Я радуюсь новости.",
    },
    back: {
      fr: "se fâcher",
      ru: "злиться / огорчаться",
      frSentence: 'Je me <span class="verb-red">fâche</span> contre lui.',
      ruSentence: "Я злюсь на него.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "verrouiller",
      ru: "блокировать / запирать",
      frSentence: 'Je <span class="verb-red">verrouille</span> mon téléphone.',
      ruSentence: "Я блокирую телефон.",
    },
    back: {
      fr: "déverrouiller",
      ru: "разблокировать",
      frSentence:
        'Je <span class="verb-red">déverrouille</span> mon téléphone.',
      ruSentence: "Я разблокирую телефон.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "s'inscrire",
      ru: "записываться",
      frSentence: 'Je m\'<span class="verb-red">inscris</span> au cours.',
      ruSentence: "Я записываюсь на курс.",
    },
    back: {
      fr: "se désinscrire",
      ru: "отменять запись",
      frSentence: 'Je me <span class="verb-red">désinscris</span> du cours.',
      ruSentence: "Я отменяю запись на курс.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "enregistrer",
      ru: "сохранять (файл)",
      frSentence: 'J\'<span class="verb-red">enregistre</span> le fichier.',
      ruSentence: "Я сохраняю файл.",
    },
    back: {
      fr: "supprimer",
      ru: "удалять",
      frSentence: 'Je <span class="verb-red">supprime</span> le fichier.',
      ruSentence: "Я удаляю файл.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "commander",
      ru: "заказывать",
      frSentence: 'Je <span class="verb-red">commande</span> un taxi.',
      ruSentence: "Я заказываю такси.",
    },
    back: {
      fr: "annuler",
      ru: "отменять (заказ)",
      frSentence: 'J\'<span class="verb-red">annule</span> le taxi.',
      ruSentence: "Я отменяю такси.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "monter (dans)",
      ru: "садиться в транспорт",
      frSentence: 'Je <span class="verb-red">monte</span> dans le bus.',
      ruSentence: "Я сажусь в автобус.",
    },
    back: {
      fr: "descendre (de)",
      ru: "выходить из транспорта",
      frSentence: 'Je <span class="verb-red">descends</span> du bus.',
      ruSentence: "Я выхожу из автобуса.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "avancer",
      ru: "двигаться вперёд",
      frSentence: 'La voiture <span class="verb-red">avance</span>.',
      ruSentence: "Машина едет вперёд.",
    },
    back: {
      fr: "reculer",
      ru: "двигаться назад",
      frSentence: 'La voiture <span class="verb-red">recule</span>.',
      ruSentence: "Машина едет назад.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "démarrer",
      ru: "трогаться / заводить",
      frSentence: 'Le bus <span class="verb-red">démarre</span>.',
      ruSentence: "Автобус трогается.",
    },
    back: {
      fr: "s'arrêter",
      ru: "останавливаться",
      frSentence: 'Le bus <span class="verb-red">s\'arrête</span>.',
      ruSentence: "Автобус останавливается.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "continuer",
      ru: "продолжать",
      frSentence: 'Nous <span class="verb-red">continuons</span> la route.',
      ruSentence: "Мы продолжаем путь.",
    },
    back: {
      fr: "interrompre",
      ru: "прерывать",
      frSentence: 'Nous <span class="verb-red">interrompons</span> le voyage.',
      ruSentence: "Мы прерываем поездку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "attacher",
      ru: "пристёгивать",
      frSentence: 'J\'<span class="verb-red">attache</span> ma ceinture.',
      ruSentence: "Я пристёгиваю ремень.",
    },
    back: {
      fr: "détacher",
      ru: "отстёгивать",
      frSentence: 'Je <span class="verb-red">détache</span> ma ceinture.',
      ruSentence: "Я отстёгиваю ремень.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "déplier",
      ru: "раскладывать / открывать",
      frSentence: 'Je <span class="verb-red">déplie</span> la carte.',
      ruSentence: "Я разворачиваю карту.",
    },
    back: {
      fr: "plier",
      ru: "складывать",
      frSentence: 'Je <span class="verb-red">plie</span> la carte.',
      ruSentence: "Я складываю карту.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "ouvrir (le robinet)",
      ru: "открывать кран",
      frSentence: 'J\'<span class="verb-red">ouvre</span> le robinet.',
      ruSentence: "Я открываю кран.",
    },
    back: {
      fr: "fermer (le robinet)",
      ru: "закрывать кран",
      frSentence: 'Je <span class="verb-red">ferme</span> le robinet.',
      ruSentence: "Я закрываю кран.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "déboutonner",
      ru: "расстёгивать пуговицы",
      frSentence: 'Je <span class="verb-red">déboutonne</span> ma chemise.',
      ruSentence: "Я расстёгиваю рубашку.",
    },
    back: {
      fr: "boutonner",
      ru: "застёгивать пуговицы",
      frSentence: 'Je <span class="verb-red">boutonne</span> ma chemise.',
      ruSentence: "Я застёгиваю рубашку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "tirer (les rideaux)",
      ru: "задёргивать шторы",
      frSentence: 'Je <span class="verb-red">tire</span> les rideaux.',
      ruSentence: "Я задёргиваю шторы.",
    },
    back: {
      fr: "ouvrir (les rideaux)",
      ru: "раздвигать шторы",
      frSentence: 'J\'<span class="verb-red">ouvre</span> les rideaux.',
      ruSentence: "Я раздвигаю шторы.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "emballer",
      ru: "упаковывать",
      frSentence: 'J\'<span class="verb-red">emballe</span> le cadeau.',
      ruSentence: "Я упаковываю подарок.",
    },
    back: {
      fr: "déballer",
      ru: "распаковывать",
      frSentence: 'Je <span class="verb-red">déballe</span> le cadeau.',
      ruSentence: "Я распаковываю подарок.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "brancher",
      ru: "включать в розетку",
      frSentence: 'Je <span class="verb-red">branche</span> la prise.',
      ruSentence: "Я вставляю вилку в розетку.",
    },
    back: {
      fr: "débrancher",
      ru: "выключать из розетки",
      frSentence: 'Je <span class="verb-red">débranche</span> la prise.',
      ruSentence: "Я вытаскиваю вилку из розетки.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "insérer",
      ru: "вставлять",
      frSentence: 'J\'<span class="verb-red">insère</span> la pile.',
      ruSentence: "Я вставляю батарейку.",
    },
    back: {
      fr: "retirer",
      ru: "вынимать",
      frSentence: 'Je <span class="verb-red">retire</span> la pile.',
      ruSentence: "Я вынимаю батарейку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "congeler",
      ru: "замораживать",
      frSentence: 'Je <span class="verb-red">congèle</span> le pain.',
      ruSentence: "Я замораживаю хлеб.",
    },
    back: {
      fr: "décongeler",
      ru: "размораживать",
      frSentence: 'Je <span class="verb-red">décongèle</span> le pain.',
      ruSentence: "Я размораживаю хлеб.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "fondre",
      ru: "таять / плавиться",
      frSentence: 'La neige <span class="verb-red">fond</span>.',
      ruSentence: "Снег тает.",
    },
    back: {
      fr: "geler",
      ru: "замерзать",
      frSentence: 'L\'eau <span class="verb-red">gèle</span> en hiver.',
      ruSentence: "Вода замерзает зимой.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "avaler",
      ru: "глотать",
      frSentence: 'J\'<span class="verb-red">avale</span> le comprimé.',
      ruSentence: "Я проглатываю таблетку.",
    },
    back: {
      fr: "recracher",
      ru: "выплёвывать",
      frSentence: 'Il <span class="verb-red">recrache</span> le médicament.',
      ruSentence: "Он выплёвывает лекарство.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "inspirer",
      ru: "вдыхать",
      frSentence: 'J\'<span class="verb-red">inspire</span> profondément.',
      ruSentence: "Я глубоко вдыхаю.",
    },
    back: {
      fr: "expirer",
      ru: "выдыхать",
      frSentence: 'J\'<span class="verb-red">expire</span> lentement.',
      ruSentence: "Я медленно выдыхаю.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "mettre (un chapeau)",
      ru: "надевать шапку",
      frSentence: 'Je <span class="verb-red">mets</span> mon bonnet.',
      ruSentence: "Я надеваю шапку.",
    },
    back: {
      fr: "enlever",
      ru: "снимать",
      frSentence: 'J\'<span class="verb-red">enlève</span> mon bonnet.',
      ruSentence: "Я снимаю шапку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "accrocher",
      ru: "вешать",
      frSentence: 'J\'<span class="verb-red">accroche</span> le tableau.',
      ruSentence: "Я вешаю картину.",
    },
    back: {
      fr: "décrocher",
      ru: "снимать со стены",
      frSentence: 'Je <span class="verb-red">décroche</span> le tableau.',
      ruSentence: "Я снимаю картину.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "ajouter",
      ru: "добавлять",
      frSentence: 'J\'<span class="verb-red">ajoute</span> du sucre.',
      ruSentence: "Я добавляю сахар.",
    },
    back: {
      fr: "enlever (du)",
      ru: "убирать / убавлять",
      frSentence: 'J\'<span class="verb-red">enlève</span> un mot.',
      ruSentence: "Я убираю слово.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "nettoyer",
      ru: "чистить / мыть",
      frSentence: 'Je <span class="verb-red">nettoie</span> mes chaussures.',
      ruSentence: "Я чищу обувь.",
    },
    back: {
      fr: "salir",
      ru: "пачкать",
      frSentence: 'La boue <span class="verb-red">salit</span> mes chaussures.',
      ruSentence: "Грязь пачкает мою обувь.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "sécher",
      ru: "сушить",
      frSentence: 'Je <span class="verb-red">sèche</span> le linge.',
      ruSentence: "Я сушу бельё.",
    },
    back: {
      fr: "mouiller",
      ru: "мочить / смачивать",
      frSentence: 'La pluie <span class="verb-red">mouille</span> le linge.',
      ruSentence: "Дождь мочит бельё.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "chauffer",
      ru: "нагревать / разогревать",
      frSentence: 'Je <span class="verb-red">chauffe</span> la soupe.',
      ruSentence: "Я разогреваю суп.",
    },
    back: {
      fr: "refroidir",
      ru: "охлаждать / остужать",
      frSentence: 'Je <span class="verb-red">refroidis</span> la soupe.',
      ruSentence: "Я остужаю суп.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "grandir",
      ru: "расти / увеличиваться",
      frSentence: 'L\'entreprise <span class="verb-red">grandit</span>.',
      ruSentence: "Компания растёт.",
    },
    back: {
      fr: "rapetisser",
      ru: "уменьшаться",
      frSentence: 'Le pull <span class="verb-red">rapetisse</span> au lavage.',
      ruSentence: "Свитер садится при стирке.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "agrandir",
      ru: "увеличивать",
      frSentence: 'J\'<span class="verb-red">agrandis</span> la photo.',
      ruSentence: "Я увеличиваю фото.",
    },
    back: {
      fr: "réduire",
      ru: "уменьшать",
      frSentence: 'Je <span class="verb-red">réduis</span> la photo.',
      ruSentence: "Я уменьшаю фото.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "allonger",
      ru: "удлинять / продлевать",
      frSentence: 'Nous <span class="verb-red">allongeons</span> la pause.',
      ruSentence: "Мы продлеваем перерыв.",
    },
    back: {
      fr: "raccourcir",
      ru: "укорачивать / сокращать",
      frSentence: 'Nous <span class="verb-red">raccourcissons</span> la pause.',
      ruSentence: "Мы сокращаем перерыв.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "renforcer",
      ru: "укреплять",
      frSentence:
        'Le sport <span class="verb-red">renforce</span> les muscles.',
      ruSentence: "Спорт укрепляет мышцы.",
    },
    back: {
      fr: "affaiblir",
      ru: "ослаблять",
      frSentence:
        'La maladie <span class="verb-red">affaiblit</span> le corps.',
      ruSentence: "Болезнь ослабляет тело.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "tendre",
      ru: "вытягивать / разгибать",
      frSentence: 'Je <span class="verb-red">tends</span> le bras.',
      ruSentence: "Я вытягиваю руку.",
    },
    back: {
      fr: "plier (le bras)",
      ru: "сгибать",
      frSentence: 'Je <span class="verb-red">plie</span> le bras.',
      ruSentence: "Я сгибаю руку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "relier",
      ru: "соединять",
      frSentence: 'Je <span class="verb-red">relie</span> les câbles.',
      ruSentence: "Я соединяю кабели.",
    },
    back: {
      fr: "séparer",
      ru: "разъединять / разделять",
      frSentence: 'Je <span class="verb-red">sépare</span> les câbles.',
      ruSentence: "Я разъединяю кабели.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "ramasser",
      ru: "собирать",
      frSentence:
        'Le professeur <span class="verb-red">ramasse</span> les copies.',
      ruSentence: "Учитель собирает работы.",
    },
    back: {
      fr: "distribuer",
      ru: "раздавать",
      frSentence:
        'Le professeur <span class="verb-red">distribue</span> les feuilles.',
      ruSentence: "Учитель раздаёт листы.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "déposer",
      ru: "вносить деньги на счёт",
      frSentence: 'Je <span class="verb-red">dépose</span> cent euros.',
      ruSentence: "Я вношу сто евро.",
    },
    back: {
      fr: "retirer (de l'argent)",
      ru: "снимать деньги со счёта",
      frSentence: 'Je <span class="verb-red">retire</span> cent euros.',
      ruSentence: "Я снимаю сто евро.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "récompenser",
      ru: "награждать / поощрять",
      frSentence:
        'Les parents <span class="verb-red">récompensent</span> l\'enfant.',
      ruSentence: "Родители поощряют ребёнка.",
    },
    back: {
      fr: "punir",
      ru: "наказывать",
      frSentence:
        'Les parents <span class="verb-red">punissent</span> l\'enfant.',
      ruSentence: "Родители наказывают ребёнка.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "protéger",
      ru: "защищать",
      frSentence: 'Le casque me <span class="verb-red">protège</span>.',
      ruSentence: "Шлем защищает меня.",
    },
    back: {
      fr: "exposer",
      ru: "подвергать опасности",
      frSentence:
        'Sans casque, il s\'<span class="verb-red">expose</span> au danger.',
      ruSentence: "Без шлема он подвергает себя опасности.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "doubler",
      ru: "удваивать",
      frSentence: 'Je <span class="verb-red">double</span> la quantité.',
      ruSentence: "Я удваиваю количество.",
    },
    back: {
      fr: "diviser par deux",
      ru: "делить пополам",
      frSentence:
        'Je <span class="verb-red">divise</span> la quantité par deux.',
      ruSentence: "Я делю количество пополам.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "additionner",
      ru: "складывать",
      frSentence: 'J\'<span class="verb-red">additionne</span> ces nombres.',
      ruSentence: "Я складываю эти числа.",
    },
    back: {
      fr: "soustraire",
      ru: "вычитать",
      frSentence: 'Je <span class="verb-red">soustrais</span> cinq de dix.',
      ruSentence: "Я вычитаю пять из десяти.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "multiplier",
      ru: "умножать",
      frSentence: 'Je <span class="verb-red">multiplie</span> par deux.',
      ruSentence: "Я умножаю на два.",
    },
    back: {
      fr: "diviser",
      ru: "делить",
      frSentence: 'Je <span class="verb-red">divise</span> par deux.',
      ruSentence: "Я делю на два.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se connecter",
      ru: "входить в систему",
      frSentence: 'Je me <span class="verb-red">connecte</span>.',
      ruSentence: "Я вхожу в систему.",
    },
    back: {
      fr: "se déconnecter",
      ru: "выходить из системы",
      frSentence: 'Je me <span class="verb-red">déconnecte</span>.',
      ruSentence: "Я выхожу из системы.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "activer",
      ru: "активировать",
      frSentence: 'J\'<span class="verb-red">active</span> la fonction.',
      ruSentence: "Я активирую функцию.",
    },
    back: {
      fr: "désactiver",
      ru: "деактивировать",
      frSentence: 'Je <span class="verb-red">désactive</span> la fonction.',
      ruSentence: "Я отключаю функцию.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "téléverser",
      ru: "загружать в сеть",
      frSentence: 'Je <span class="verb-red">téléverse</span> la vidéo.',
      ruSentence: "Я загружаю видео.",
    },
    back: {
      fr: "télécharger",
      ru: "скачивать",
      frSentence: 'Je <span class="verb-red">télécharge</span> la vidéo.',
      ruSentence: "Я скачиваю видео.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se pencher",
      ru: "наклоняться",
      frSentence: 'Je me <span class="verb-red">penche</span> en avant.',
      ruSentence: "Я наклоняюсь вперёд.",
    },
    back: {
      fr: "se redresser",
      ru: "выпрямляться",
      frSentence: 'Je me <span class="verb-red">redresse</span>.',
      ruSentence: "Я выпрямляюсь.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "emménager",
      ru: "въезжать в жильё",
      frSentence: 'Nous <span class="verb-red">emménageons</span> demain.',
      ruSentence: "Мы въезжаем завтра.",
    },
    back: {
      fr: "déménager",
      ru: "съезжать / переезжать",
      frSentence: 'Nous <span class="verb-red">déménageons</span> demain.',
      ruSentence: "Мы съезжаем завтра.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se garer",
      ru: "парковаться",
      frSentence: 'Je me <span class="verb-red">gare</span> ici.',
      ruSentence: "Я паркуюсь здесь.",
    },
    back: {
      fr: "sortir de place",
      ru: "выезжать с парковки",
      frSentence: 'Je <span class="verb-red">sors</span> du parking.',
      ruSentence: "Я выезжаю с парковки.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "décoller",
      ru: "взлетать",
      frSentence: 'L\'avion <span class="verb-red">décolle</span>.',
      ruSentence: "Самолёт взлетает.",
    },
    back: {
      fr: "atterrir",
      ru: "приземляться",
      frSentence: 'L\'avion <span class="verb-red">atterrit</span>.',
      ruSentence: "Самолёт приземляется.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "plonger",
      ru: "нырять / погружаться",
      frSentence: 'Le plongeur <span class="verb-red">plonge</span>.',
      ruSentence: "Водолаз погружается.",
    },
    back: {
      fr: "refaire surface",
      ru: "всплывать",
      frSentence:
        'Le plongeur <span class="verb-red">remonte</span> à la surface.',
      ruSentence: "Водолаз всплывает.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "visser",
      ru: "закручивать",
      frSentence: 'Je <span class="verb-red">visse</span> le bouchon.',
      ruSentence: "Я закручиваю крышку.",
    },
    back: {
      fr: "dévisser",
      ru: "откручивать",
      frSentence: 'Je <span class="verb-red">dévisse</span> le bouchon.',
      ruSentence: "Я откручиваю крышку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "enrouler",
      ru: "сворачивать / наматывать",
      frSentence: 'J\'<span class="verb-red">enroule</span> le tapis.',
      ruSentence: "Я сворачиваю ковёр.",
    },
    back: {
      fr: "dérouler",
      ru: "разворачивать / разматывать",
      frSentence: 'Je <span class="verb-red">déroule</span> le tapis.',
      ruSentence: "Я раскатываю ковёр.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "serrer",
      ru: "затягивать туже",
      frSentence: 'Je <span class="verb-red">serre</span> la vis.',
      ruSentence: "Я затягиваю винт.",
    },
    back: {
      fr: "desserrer",
      ru: "ослаблять",
      frSentence: 'Je <span class="verb-red">desserre</span> la vis.',
      ruSentence: "Я ослабляю винт.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "coller",
      ru: "приклеивать",
      frSentence: 'Je <span class="verb-red">colle</span> l\'étiquette.',
      ruSentence: "Я приклеиваю этикетку.",
    },
    back: {
      fr: "décoller (une étiquette)",
      ru: "отклеивать",
      frSentence: 'Je <span class="verb-red">décolle</span> l\'étiquette.',
      ruSentence: "Я отклеиваю этикетку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "faciliter",
      ru: "облегчать",
      frSentence:
        'Cet outil <span class="verb-red">facilite</span> le travail.',
      ruSentence: "Этот инструмент облегчает работу.",
    },
    back: {
      fr: "compliquer",
      ru: "усложнять",
      frSentence:
        'Le bruit <span class="verb-red">complique</span> le travail.',
      ruSentence: "Шум усложняет работу.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se crisper",
      ru: "напрягаться",
      frSentence: 'Mes muscles se <span class="verb-red">crispen</span>t.',
      ruSentence: "Мои мышцы напрягаются.",
    },
    back: {
      fr: "se détendre",
      ru: "расслабляться",
      frSentence: 'Je me <span class="verb-red">détends</span>.',
      ruSentence: "Я расслабляюсь.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "monter (une tente)",
      ru: "собирать / ставить палатку",
      frSentence: 'Nous <span class="verb-red">montons</span> la tente.',
      ruSentence: "Мы ставим палатку.",
    },
    back: {
      fr: "démonter",
      ru: "разбирать",
      frSentence: 'Nous <span class="verb-red">démontons</span> la tente.',
      ruSentence: "Мы разбираем палатку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "déchirer",
      ru: "разрывать",
      frSentence: 'Je <span class="verb-red">déchire</span> le papier.',
      ruSentence: "Я разрываю бумагу.",
    },
    back: {
      fr: "recoller",
      ru: "склеивать обратно",
      frSentence: 'Je <span class="verb-red">recolle</span> le papier.',
      ruSentence: "Я склеиваю бумагу.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "ranger",
      ru: "убирать / расставлять",
      frSentence: 'Je <span class="verb-red">range</span> l\'armoire.',
      ruSentence: "Я убираю в шкафу.",
    },
    back: {
      fr: "vider (l'armoire)",
      ru: "освобождать шкаф",
      frSentence: 'Je <span class="verb-red">vide</span> l\'armoire.',
      ruSentence: "Я освобождаю шкаф.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "charger",
      ru: "грузить",
      frSentence: 'Nous <span class="verb-red">chargeons</span> le camion.',
      ruSentence: "Мы грузим грузовик.",
    },
    back: {
      fr: "décharger",
      ru: "разгружать",
      frSentence: 'Nous <span class="verb-red">déchargeons</span> le camion.',
      ruSentence: "Мы разгружаем грузовик.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "nouer",
      ru: "завязывать узлом",
      frSentence: 'Je <span class="verb-red">noue</span> mes lacets.',
      ruSentence: "Я завязываю шнурки.",
    },
    back: {
      fr: "dénouer",
      ru: "развязывать узел",
      frSentence: 'Je <span class="verb-red">dénoue</span> mes lacets.',
      ruSentence: "Я развязываю шнурки.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "lisser",
      ru: "разглаживать",
      frSentence: 'Je <span class="verb-red">lisse</span> la feuille.',
      ruSentence: "Я разглаживаю лист.",
    },
    back: {
      fr: "froisser",
      ru: "сминать / мять",
      frSentence: 'Je <span class="verb-red">froisse</span> la feuille.',
      ruSentence: "Я мну лист.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "plier (du fil)",
      ru: "гнуть",
      frSentence: 'Je <span class="verb-red">plie</span> le fil.',
      ruSentence: "Я гну проволоку.",
    },
    back: {
      fr: "redresser",
      ru: "выпрямлять",
      frSentence: 'Je <span class="verb-red">redresse</span> le fil.',
      ruSentence: "Я выпрямляю проволоку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "gonfler",
      ru: "накачивать воздухом",
      frSentence: 'Je <span class="verb-red">gonfle</span> le pneu.',
      ruSentence: "Я накачиваю шину.",
    },
    back: {
      fr: "dégonfler",
      ru: "спускать воздух",
      frSentence: 'Je <span class="verb-red">dégonfle</span> le pneu.',
      ruSentence: "Я спускаю шину.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "enterrer",
      ru: "закапывать",
      frSentence: 'J\'<span class="verb-red">enterre</span> la boîte.',
      ruSentence: "Я закапываю ящик.",
    },
    back: {
      fr: "déterrer",
      ru: "выкапывать",
      frSentence: 'Je <span class="verb-red">déterre</span> la boîte.',
      ruSentence: "Я выкапываю ящик.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "embaucher",
      ru: "принимать на работу",
      frSentence: "L'entreprise l'<span class=\"verb-red\">embauche</span>.",
      ruSentence: "Фирма принимает его на работу.",
    },
    back: {
      fr: "licencier",
      ru: "увольнять",
      frSentence: 'L\'entreprise le <span class="verb-red">licencie</span>.',
      ruSentence: "Фирма увольняет его.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "admettre",
      ru: "принимать в клуб",
      frSentence: 'Le club l\'<span class="verb-red">admet</span>.',
      ruSentence: "Клуб принимает его.",
    },
    back: {
      fr: "exclure",
      ru: "исключать",
      frSentence: 'Le club l\'<span class="verb-red">exclut</span>.',
      ruSentence: "Клуб исключает его.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "adhérer",
      ru: "вступать в организацию",
      frSentence: 'J\'<span class="verb-red">adhère</span> au club.',
      ruSentence: "Я вступаю в клуб.",
    },
    back: {
      fr: "démissionner",
      ru: "выходить / увольняться",
      frSentence: 'Je <span class="verb-red">démissionne</span>.',
      ruSentence: "Я увольняюсь.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "faire confiance",
      ru: "доверять",
      frSentence: 'Je lui <span class="verb-red">fais</span> confiance.',
      ruSentence: "Я ему доверяю.",
    },
    back: {
      fr: "se méfier",
      ru: "не доверять / остерегаться",
      frSentence: 'Je me <span class="verb-red">méfie</span> de lui.',
      ruSentence: "Я ему не доверяю.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "respecter",
      ru: "соблюдать / уважать",
      frSentence: 'Il <span class="verb-red">respecte</span> les règles.',
      ruSentence: "Он соблюдает правила.",
    },
    back: {
      fr: "enfreindre",
      ru: "нарушать",
      frSentence: 'Il <span class="verb-red">enfreint</span> les règles.',
      ruSentence: "Он нарушает правила.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "avouer",
      ru: "признавать (вину)",
      frSentence: 'Il <span class="verb-red">avoue</span> sa faute.',
      ruSentence: "Он признаёт свою вину.",
    },
    back: {
      fr: "nier",
      ru: "отрицать",
      frSentence: 'Il <span class="verb-red">nie</span> sa faute.',
      ruSentence: "Он отрицает свою вину.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "confirmer",
      ru: "подтверждать",
      frSentence: 'La police <span class="verb-red">confirme</span> l\'info.',
      ruSentence: "Полиция подтверждает новость.",
    },
    back: {
      fr: "démentir",
      ru: "опровергать",
      frSentence: 'La police <span class="verb-red">dément</span> l\'info.',
      ruSentence: "Полиция опровергает новость.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "motiver",
      ru: "мотивировать",
      frSentence:
        "L'entraîneur <span class=\"verb-red\">motive</span> l'équipe.",
      ruSentence: "Тренер мотивирует команду.",
    },
    back: {
      fr: "démotiver",
      ru: "демотивировать",
      frSentence:
        'La critique <span class="verb-red">démotive</span> l\'équipe.',
      ruSentence: "Критика демотивирует команду.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "encourager",
      ru: "ободрять",
      frSentence: 'Ce succès l\'<span class="verb-red">encourage</span>.',
      ruSentence: "Этот успех ободряет его.",
    },
    back: {
      fr: "décourager",
      ru: "обескураживать",
      frSentence: 'Cet échec le <span class="verb-red">décourage</span>.',
      ruSentence: "Эта неудача обескураживает его.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "calmer",
      ru: "успокаивать",
      frSentence: 'La musique me <span class="verb-red">calme</span>.',
      ruSentence: "Музыка успокаивает меня.",
    },
    back: {
      fr: "énerver",
      ru: "раздражать",
      frSentence: 'Le bruit m\'<span class="verb-red">énerve</span>.',
      ruSentence: "Шум раздражает меня.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se réconcilier",
      ru: "мириться",
      frSentence: 'Les amis se <span class="verb-red">réconcilient</span>.',
      ruSentence: "Друзья мирятся.",
    },
    back: {
      fr: "se disputer",
      ru: "ссориться",
      frSentence: 'Les amis se <span class="verb-red">disputent</span>.',
      ruSentence: "Друзья ссорятся.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "attaquer",
      ru: "атаковать",
      frSentence: 'L\'équipe <span class="verb-red">attaque</span>.',
      ruSentence: "Команда атакует.",
    },
    back: {
      fr: "défendre",
      ru: "защищаться",
      frSentence: 'L\'équipe <span class="verb-red">défend</span>.',
      ruSentence: "Команда защищается.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "exagérer",
      ru: "преувеличивать",
      frSentence: 'Il <span class="verb-red">exagère</span> le danger.',
      ruSentence: "Он преувеличивает опасность.",
    },
    back: {
      fr: "minimiser",
      ru: "преуменьшать",
      frSentence: 'Il <span class="verb-red">minimise</span> le danger.',
      ruSentence: "Он преуменьшает опасность.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "surestimer",
      ru: "переоценивать",
      frSentence: 'Je <span class="verb-red">surestime</span> les coûts.',
      ruSentence: "Я переоцениваю расходы.",
    },
    back: {
      fr: "sous-estimer",
      ru: "недооценивать",
      frSentence: 'Je <span class="verb-red">sous-estime</span> les coûts.',
      ruSentence: "Я недооцениваю расходы.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "arrêter (quelqu'un)",
      ru: "задерживать",
      frSentence: 'La police l\'<span class="verb-red">arrête</span>.',
      ruSentence: "Полиция задерживает его.",
    },
    back: {
      fr: "libérer",
      ru: "освобождать",
      frSentence: 'La police le <span class="verb-red">libère</span>.',
      ruSentence: "Полиция освобождает его.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "installer",
      ru: "устанавливать (ПО)",
      frSentence: "J'<span class=\"verb-red\">installe</span> l'application.",
      ruSentence: "Я устанавливаю приложение.",
    },
    back: {
      fr: "désinstaller",
      ru: "удалять (ПО)",
      frSentence:
        'Je <span class="verb-red">désinstalle</span> l\'application.',
      ruSentence: "Я удаляю приложение.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "avancer (la vidéo)",
      ru: "перематывать вперёд",
      frSentence: 'J\'<span class="verb-red">avance</span> la vidéo.',
      ruSentence: "Я перематываю видео вперёд.",
    },
    back: {
      fr: "rembobiner",
      ru: "перематывать назад",
      frSentence: 'Je <span class="verb-red">rembobine</span> la vidéo.',
      ruSentence: "Я перематываю видео назад.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "allumer (le PC)",
      ru: "включать компьютер",
      frSentence: "J'<span class=\"verb-red\">allume</span> l'ordinateur.",
      ruSentence: "Я включаю компьютер.",
    },
    back: {
      fr: "éteindre (le PC)",
      ru: "выключать компьютер",
      frSentence: "J'<span class=\"verb-red\">éteins</span> l'ordinateur.",
      ruSentence: "Я выключаю компьютер.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "afficher",
      ru: "показывать на экране",
      frSentence: 'J\'<span class="verb-red">affiche</span> les sous-titres.',
      ruSentence: "Я включаю субтитры.",
    },
    back: {
      fr: "masquer",
      ru: "скрывать с экрана",
      frSentence: 'Je <span class="verb-red">masque</span> les sous-titres.',
      ruSentence: "Я скрываю субтитры.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "coudre",
      ru: "зашивать",
      frSentence: 'Je <span class="verb-red">couds</span> le trou.',
      ruSentence: "Я зашиваю дырку.",
    },
    back: {
      fr: "découdre",
      ru: "распарывать",
      frSentence: 'Je <span class="verb-red">découds</span> l\'ourlet.',
      ruSentence: "Я распарываю шов.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "s'approcher",
      ru: "приближаться",
      frSentence: 'Je m\'<span class="verb-red">approche</span> de la maison.',
      ruSentence: "Я приближаюсь к дому.",
    },
    back: {
      fr: "s'éloigner",
      ru: "удаляться",
      frSentence: 'Je m\'<span class="verb-red">éloigne</span> de la maison.',
      ruSentence: "Я удаляюсь от дома.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "se réunir",
      ru: "собираться вместе",
      frSentence: 'Le groupe se <span class="verb-red">réunit</span>.',
      ruSentence: "Группа собирается.",
    },
    back: {
      fr: "se disperser",
      ru: "расходиться",
      frSentence: 'Les gens se <span class="verb-red">dispersent</span>.',
      ruSentence: "Люди расходятся.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "précéder",
      ru: "идти впереди",
      frSentence: 'Je te <span class="verb-red">précède</span>.',
      ruSentence: "Я иду впереди тебя.",
    },
    back: {
      fr: "suivre",
      ru: "следовать позади",
      frSentence: 'Je te <span class="verb-red">suis</span>.',
      ruSentence: "Я иду следом за тобой.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "atteler",
      ru: "прицеплять",
      frSentence: 'J\'<span class="verb-red">attelle</span> la remorque.',
      ruSentence: "Я прицепляю прицеп.",
    },
    back: {
      fr: "dételer",
      ru: "отцеплять",
      frSentence: 'Je <span class="verb-red">dételle</span> la remorque.',
      ruSentence: "Я отцепляю прицеп.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "aiguiser",
      ru: "затачивать",
      frSentence: 'J\'<span class="verb-red">aiguise</span> le couteau.',
      ruSentence: "Я затачиваю нож.",
    },
    back: {
      fr: "émousser",
      ru: "тупить",
      frSentence: 'Ce travail <span class="verb-red">émousse</span> la lame.',
      ruSentence: "Эта работа тупит лезвие.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "obéir",
      ru: "подчиняться / слушаться",
      frSentence: 'Il <span class="verb-red">obéit</span> à l\'ordre.',
      ruSentence: "Он подчиняется приказу.",
    },
    back: {
      fr: "désobéir",
      ru: "не слушаться",
      frSentence: 'Il <span class="verb-red">désobéit</span> à l\'ordre.',
      ruSentence: "Он не подчиняется приказу.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "hisser",
      ru: "поднимать флаг",
      frSentence:
        'Les soldats <span class="verb-red">hissent</span> le drapeau.',
      ruSentence: "Солдаты поднимают флаг.",
    },
    back: {
      fr: "amener (le drapeau)",
      ru: "спускать флаг",
      frSentence:
        'Les soldats <span class="verb-red">amènent</span> le drapeau.',
      ruSentence: "Солдаты спускают флаг.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "rendre",
      ru: "возвращать",
      frSentence: 'Je <span class="verb-red">rends</span> le livre.',
      ruSentence: "Я возвращаю книгу.",
    },
    back: {
      fr: "conserver",
      ru: "сохранять у себя",
      frSentence: 'Je <span class="verb-red">conserve</span> ce livre.',
      ruSentence: "Я оставляю эту книгу у себя.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "louer (complimenter)",
      ru: "хвалить",
      frSentence: 'La cheffe <span class="verb-red">loue</span> l\'équipe.',
      ruSentence: "Руководительница хвалит команду.",
    },
    back: {
      fr: "critiquer",
      ru: "критиковать",
      frSentence: 'La cheffe <span class="verb-red">critique</span> l\'erreur.',
      ruSentence: "Руководительница критикует ошибку.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "promettre",
      ru: "обещать",
      frSentence:
        "Je <span class=\"verb-red\">promets</span> d'être à l'heure.",
      ruSentence: "Я обещаю быть вовремя.",
    },
    back: {
      fr: "rompre (une promesse)",
      ru: "нарушать обещание",
      frSentence: 'Il <span class="verb-red">rompt</span> sa promesse.',
      ruSentence: "Он нарушает обещание.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "éclaircir",
      ru: "осветлять",
      frSentence: 'J\'<span class="verb-red">éclaircis</span> la photo.',
      ruSentence: "Я осветляю фото.",
    },
    back: {
      fr: "assombrir",
      ru: "затемнять",
      frSentence: 'J\'<span class="verb-red">assombris</span> la photo.',
      ruSentence: "Я затемняю фото.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "enfler",
      ru: "опухать",
      frSentence: 'La main <span class="verb-red">enfle</span>.',
      ruSentence: "Рука опухает.",
    },
    back: {
      fr: "désenfler",
      ru: "спадать (об отёке)",
      frSentence: 'La main <span class="verb-red">désenfle</span>.',
      ruSentence: "Отёк на руке спадает.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "assembler",
      ru: "собирать конструкцию",
      frSentence: "J'<span class=\"verb-red\">assemble</span> l'étagère.",
      ruSentence: "Я собираю стеллаж.",
    },
    back: {
      fr: "désassembler",
      ru: "разбирать на части",
      frSentence: 'Je <span class="verb-red">désassemble</span> l\'étagère.',
      ruSentence: "Я разбираю стеллаж.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "stocker",
      ru: "помещать на склад",
      frSentence:
        'L\'employé <span class="verb-red">stocke</span> la marchandise.',
      ruSentence: "Сотрудник складирует товар.",
    },
    back: {
      fr: "déstocker",
      ru: "вывозить со склада",
      frSentence:
        'L\'employé <span class="verb-red">déstocke</span> la marchandise.',
      ruSentence: "Сотрудник вывозит товар со склада.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "débiter",
      ru: "списывать со счёта",
      frSentence: 'La banque <span class="verb-red">débite</span> 50 euros.',
      ruSentence: "Банк списывает 50 евро.",
    },
    back: {
      fr: "créditer",
      ru: "зачислять на счёт",
      frSentence: 'La banque <span class="verb-red">crédite</span> 50 euros.',
      ruSentence: "Банк зачисляет 50 евро.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "retenir (une caution)",
      ru: "удерживать залог",
      frSentence:
        'Le propriétaire <span class="verb-red">retient</span> la caution.',
      ruSentence: "Арендодатель удерживает залог.",
    },
    back: {
      fr: "rembourser",
      ru: "возвращать средства",
      frSentence:
        'Le propriétaire <span class="verb-red">rembourse</span> la caution.',
      ruSentence: "Арендодатель возвращает залог.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "autoriser",
      ru: "одобрять / разрешать",
      frSentence: 'La mairie <span class="verb-red">autorise</span> la fête.',
      ruSentence: "Мэрия разрешает праздник.",
    },
    back: {
      fr: "prohiber",
      ru: "запрещать",
      frSentence: 'La loi <span class="verb-red">prohibe</span> cet acte.',
      ruSentence: "Закон запрещает это действие.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "instaurer",
      ru: "вводить правило",
      frSentence: 'Nous <span class="verb-red">instaurons</span> une règle.',
      ruSentence: "Мы вводим правило.",
    },
    back: {
      fr: "abolir",
      ru: "отменять / упразднять",
      frSentence: 'Nous <span class="verb-red">abolissons</span> cette règle.',
      ruSentence: "Мы отменяем это правило.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "fonder",
      ru: "основывать",
      frSentence: 'Ils <span class="verb-red">fondent</span> une association.',
      ruSentence: "Они основывают объединение.",
    },
    back: {
      fr: "dissoudre",
      ru: "распускать",
      frSentence:
        'Ils <span class="verb-red">dissolvent</span> l\'association.',
      ruSentence: "Они распускают объединение.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "affirmer",
      ru: "отвечать утвердительно",
      frSentence: 'Elle <span class="verb-red">affirme</span> que c\'est vrai.',
      ruSentence: "Она подтверждает, что это правда.",
    },
    back: {
      fr: "infirmer",
      ru: "опровергать",
      frSentence:
        'Les faits <span class="verb-red">infirment</span> cette thèse.',
      ruSentence: "Факты опровергают этот тезис.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "prouver",
      ru: "доказывать",
      frSentence: 'Ce calcul <span class="verb-red">prouve</span> la règle.',
      ruSentence: "Этот расчёт доказывает правило.",
    },
    back: {
      fr: "réfuter",
      ru: "опровергать",
      frSentence: 'Un exemple <span class="verb-red">réfute</span> cette idée.',
      ruSentence: "Пример опровергает эту идею.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "dévoiler",
      ru: "раскрывать / разоблачать",
      frSentence: 'Il <span class="verb-red">dévoile</span> la fraude.',
      ruSentence: "Он раскрывает обман.",
    },
    back: {
      fr: "dissimuler",
      ru: "скрывать / утаивать",
      frSentence: 'Il <span class="verb-red">dissimule</span> la vérité.',
      ruSentence: "Он скрывает правду.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "promouvoir",
      ru: "повышать в должности",
      frSentence: 'L\'entreprise la <span class="verb-red">promeut</span>.',
      ruSentence: "Фирма повышает её в должности.",
    },
    back: {
      fr: "rétrograder",
      ru: "понижать в должности",
      frSentence: 'L\'entreprise le <span class="verb-red">rétrograde</span>.',
      ruSentence: "Фирма понижает его в должности.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "se marier",
      ru: "жениться / выходить замуж",
      frSentence: 'Ils se <span class="verb-red">marient</span> en juin.',
      ruSentence: "Они женятся в июне.",
    },
    back: {
      fr: "divorcer",
      ru: "разводиться",
      frSentence: 'Ils <span class="verb-red">divorcent</span> cette année.',
      ruSentence: "Они разводятся в этом году.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "unir",
      ru: "объединять",
      frSentence: 'Le succès <span class="verb-red">unit</span> l\'équipe.',
      ruSentence: "Успех объединяет команду.",
    },
    back: {
      fr: "diviser (l'équipe)",
      ru: "раскалывать / разделять",
      frSentence: 'La dispute <span class="verb-red">divise</span> l\'équipe.',
      ruSentence: "Спор раскалывает команду.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "favoriser",
      ru: "способствовать",
      frSentence: 'Le calme <span class="verb-red">favorise</span> l\'étude.',
      ruSentence: "Тишина способствует учёбе.",
    },
    back: {
      fr: "entraver",
      ru: "мешать / препятствовать",
      frSentence: 'Le bruit <span class="verb-red">entrave</span> le travail.',
      ruSentence: "Шум мешает работе.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "accoster",
      ru: "причаливать",
      frSentence: 'Le navire <span class="verb-red">accoste</span> au quai.',
      ruSentence: "Судно причаливает к причалу.",
    },
    back: {
      fr: "appareiller",
      ru: "отчаливать",
      frSentence: 'Le navire <span class="verb-red">appareille</span> à midi.',
      ruSentence: "Судно отходит в полдень.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "simplifier",
      ru: "упрощать",
      frSentence: 'Je <span class="verb-red">simplifie</span> l\'explication.',
      ruSentence: "Я упрощаю объяснение.",
    },
    back: {
      fr: "complexifier",
      ru: "усложнять",
      frSentence: 'Il <span class="verb-red">complexifie</span> le problème.',
      ruSentence: "Он усложняет проблему.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "accorder",
      ru: "предоставлять доступ",
      frSentence: "La firme m'<span class=\"verb-red\">accorde</span> l'accès.",
      ruSentence: "Фирма предоставляет мне доступ.",
    },
    back: {
      fr: "retirer (un droit)",
      ru: "лишать права",
      frSentence: 'La firme lui <span class="verb-red">retire</span> ce droit.',
      ruSentence: "Фирма лишает его этого права.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "intégrer",
      ru: "интегрировать",
      frSentence: 'La classe <span class="verb-red">intègre</span> l\'élève.',
      ruSentence: "Класс интегрирует ученика.",
    },
    back: {
      fr: "marginaliser",
      ru: "отчуждать / исключать",
      frSentence:
        'Il ne faut <span class="verb-red">marginaliser</span> personne.',
      ruSentence: "Нельзя никого исключать.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "se dilater",
      ru: "расширяться (от тепла)",
      frSentence:
        'Le métal se <span class="verb-red">dilate</span> à la chaleur.',
      ruSentence: "Металл при нагревании расширяется.",
    },
    back: {
      fr: "se contracter",
      ru: "сжиматься",
      frSentence:
        'Le métal se <span class="verb-red">contracte</span> au froid.',
      ruSentence: "Металл на холоде сжимается.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "chiffrer",
      ru: "шифровать",
      frSentence: 'Je <span class="verb-red">chiffre</span> le message.',
      ruSentence: "Я шифрую сообщение.",
    },
    back: {
      fr: "déchiffrer",
      ru: "расшифровывать",
      frSentence: 'Je <span class="verb-red">déchiffre</span> le message.',
      ruSentence: "Я расшифровываю сообщение.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "compresser",
      ru: "сжимать файл",
      frSentence: 'Je <span class="verb-red">compresse</span> le fichier.',
      ruSentence: "Я сжимаю файл.",
    },
    back: {
      fr: "décompresser",
      ru: "распаковывать файл",
      frSentence: 'Je <span class="verb-red">décompresse</span> le fichier.',
      ruSentence: "Я распаковываю файл.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "immigrer",
      ru: "иммигрировать",
      frSentence: 'Il <span class="verb-red">immigre</span> au Canada.',
      ruSentence: "Он иммигрирует в Канаду.",
    },
    back: {
      fr: "émigrer",
      ru: "эмигрировать",
      frSentence: 'Il <span class="verb-red">émigre</span> de son pays.',
      ruSentence: "Он эмигрирует из своей страны.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "progresser",
      ru: "продвигаться вперёд",
      frSentence: 'Les troupes <span class="verb-red">progressent</span>.',
      ruSentence: "Войска продвигаются вперёд.",
    },
    back: {
      fr: "battre en retraite",
      ru: "отступать",
      frSentence:
        'Les troupes <span class="verb-red">battent</span> en retraite.',
      ruSentence: "Войска отступают.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "hésiter",
      ru: "колебаться / медлить",
      frSentence: 'Elle <span class="verb-red">hésite</span> avant de choisir.',
      ruSentence: "Она колеблется перед выбором.",
    },
    back: {
      fr: "se décider",
      ru: "решаться",
      frSentence: 'Elle se <span class="verb-red">décide</span> rapidement.',
      ruSentence: "Она быстро решается.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "éviter",
      ru: "избегать",
      frSentence:
        'Nous <span class="verb-red">évitons</span> les embouteillages.',
      ruSentence: "Мы избегаем пробок.",
    },
    back: {
      fr: "risquer",
      ru: "рисковать",
      frSentence: 'Nous <span class="verb-red">risquons</span> un retard.',
      ruSentence: "Мы рискуем опоздать.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "justifier",
      ru: "обосновывать",
      frSentence: 'Il <span class="verb-red">justifie</span> sa décision.',
      ruSentence: "Он обосновывает своё решение.",
    },
    back: {
      fr: "prétendre",
      ru: "утверждать без доказательств",
      frSentence: 'Il <span class="verb-red">prétend</span> le contraire.',
      ruSentence: "Он утверждает обратное.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "développer",
      ru: "разворачивать / развивать",
      frSentence: 'Je <span class="verb-red">développe</span> mon idée.',
      ruSentence: "Я подробно излагаю свою мысль.",
    },
    back: {
      fr: "résumer",
      ru: "обобщать / резюмировать",
      frSentence: 'Je <span class="verb-red">résume</span> les résultats.',
      ruSentence: "Я обобщаю результаты.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "enrichir",
      ru: "обогащать",
      frSentence:
        'La lecture <span class="verb-red">enrichit</span> le vocabulaire.',
      ruSentence: "Чтение обогащает словарный запас.",
    },
    back: {
      fr: "appauvrir",
      ru: "обеднять",
      frSentence:
        'Le manque de pratique <span class="verb-red">appauvrit</span> la langue.',
      ruSentence: "Недостаток практики обедняет язык.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "centraliser",
      ru: "централизовать",
      frSentence:
        'L\'État <span class="verb-red">centralise</span> les données.',
      ruSentence: "Государство централизует данные.",
    },
    back: {
      fr: "décentraliser",
      ru: "децентрализовать",
      frSentence:
        'Le pays <span class="verb-red">décentralise</span> la gestion.',
      ruSentence: "Страна децентрализует управление.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "importer",
      ru: "импортировать",
      frSentence: 'La France <span class="verb-red">importe</span> du café.',
      ruSentence: "Франция импортирует кофе.",
    },
    back: {
      fr: "exporter",
      ru: "экспортировать",
      frSentence: 'La France <span class="verb-red">exporte</span> du fromage.',
      ruSentence: "Франция экспортирует сыр.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "produire",
      ru: "производить",
      frSentence:
        'L\'usine <span class="verb-red">produit</span> des voitures.',
      ruSentence: "Завод производит автомобили.",
    },
    back: {
      fr: "consommer",
      ru: "потреблять",
      frSentence:
        'Les ménages <span class="verb-red">consomment</span> de l\'énergie.',
      ruSentence: "Домохозяйства потребляют энергию.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "inspirer confiance",
      ru: "внушать доверие",
      frSentence: 'Son calme <span class="verb-red">inspire</span> confiance.',
      ruSentence: "Его спокойствие внушает доверие.",
    },
    back: {
      fr: "inquiéter",
      ru: "тревожить / беспокоить",
      frSentence: 'Cette nouvelle m\'<span class="verb-red">inquiète</span>.',
      ruSentence: "Эта новость меня тревожит.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "éclairer",
      ru: "освещать",
      frSentence: 'La lampe <span class="verb-red">éclaire</span> la pièce.',
      ruSentence: "Лампа освещает комнату.",
    },
    back: {
      fr: "obscurcir",
      ru: "затемнять / заслонять свет",
      frSentence:
        'Les nuages <span class="verb-red">obscurcissent</span> le ciel.',
      ruSentence: "Тучи затягивают небо.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "civiliser",
      ru: "окультуривать / цивилизовать",
      frSentence:
        'L\'éducation <span class="verb-red">civilise</span> la société.',
      ruSentence: "Образование цивилизует общество.",
    },
    back: {
      fr: "brutaliser",
      ru: "ожесточать / грубо обращаться",
      frSentence:
        'La guerre <span class="verb-red">brutalise</span> les esprits.',
      ruSentence: "Война ожесточает людей.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "régulariser",
      ru: "урегулировать",
      frSentence: 'Il <span class="verb-red">régularise</span> sa situation.',
      ruSentence: "Он урегулирует своё положение.",
    },
    back: {
      fr: "dérégler",
      ru: "расстраивать / сбивать",
      frSentence: 'Le choc <span class="verb-red">dérègle</span> l\'horloge.',
      ruSentence: "Удар сбивает часы.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "stabiliser",
      ru: "стабилизировать",
      frSentence:
        'Ce traitement <span class="verb-red">stabilise</span> son état.',
      ruSentence: "Это лечение стабилизирует его состояние.",
    },
    back: {
      fr: "déstabiliser",
      ru: "дестабилизировать",
      frSentence:
        'La crise <span class="verb-red">déstabilise</span> le marché.',
      ruSentence: "Кризис дестабилизирует рынок.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "mobiliser",
      ru: "мобилизовать",
      frSentence:
        'Le maire <span class="verb-red">mobilise</span> les secours.',
      ruSentence: "Мэр мобилизует спасателей.",
    },
    back: {
      fr: "démobiliser",
      ru: "демобилизовать",
      frSentence:
        'L\'armée <span class="verb-red">démobilise</span> les soldats.',
      ruSentence: "Армия демобилизует солдат.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "humaniser",
      ru: "очеловечивать / смягчать",
      frSentence: 'Il faut <span class="verb-red">humaniser</span> les règles.',
      ruSentence: "Нужно смягчить правила.",
    },
    back: {
      fr: "déshumaniser",
      ru: "обезличивать",
      frSentence:
        'La routine <span class="verb-red">déshumanise</span> le travail.',
      ruSentence: "Рутина обезличивает труд.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "valoriser",
      ru: "повышать ценность",
      frSentence: 'Ce diplôme <span class="verb-red">valorise</span> son CV.',
      ruSentence: "Этот диплом повышает ценность резюме.",
    },
    back: {
      fr: "dévaloriser",
      ru: "обесценивать",
      frSentence:
        'L\'inflation <span class="verb-red">dévalorise</span> la monnaie.',
      ruSentence: "Инфляция обесценивает валюту.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "fertiliser",
      ru: "удобрять (почву)",
      frSentence:
        'Le fermier <span class="verb-red">fertilise</span> la terre.',
      ruSentence: "Фермер удобряет землю.",
    },
    back: {
      fr: "épuiser (le sol)",
      ru: "истощать почву",
      frSentence: 'Cette culture <span class="verb-red">épuise</span> le sol.',
      ruSentence: "Эта культура истощает почву.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "peupler",
      ru: "заселять",
      frSentence:
        'Les colons <span class="verb-red">peuplent</span> la vallée.',
      ruSentence: "Поселенцы заселяют долину.",
    },
    back: {
      fr: "dépeupler",
      ru: "обезлюдить / опустошать",
      frSentence:
        'L\'exode <span class="verb-red">dépeuple</span> les villages.',
      ruSentence: "Отток населения опустошает деревни.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "boiser",
      ru: "засаживать лесом",
      frSentence: 'On <span class="verb-red">boise</span> cette colline.',
      ruSentence: "Этот холм засаживают лесом.",
    },
    back: {
      fr: "déboiser",
      ru: "вырубать лес",
      frSentence: 'Ils <span class="verb-red">déboisent</span> la forêt.',
      ruSentence: "Они вырубают лес.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "hydrater",
      ru: "увлажнять",
      frSentence: 'Cette crème <span class="verb-red">hydrate</span> la peau.',
      ruSentence: "Этот крем увлажняет кожу.",
    },
    back: {
      fr: "déshydrater",
      ru: "обезвоживать",
      frSentence:
        'La chaleur <span class="verb-red">déshydrate</span> le corps.',
      ruSentence: "Жара обезвоживает организм.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "oxygéner",
      ru: "насыщать кислородом",
      frSentence: 'Les arbres <span class="verb-red">oxygènent</span> l\'air.',
      ruSentence: "Деревья насыщают воздух кислородом.",
    },
    back: {
      fr: "asphyxier",
      ru: "душить / лишать кислорода",
      frSentence: 'La fumée <span class="verb-red">asphyxie</span> la pièce.',
      ruSentence: "Дым наполняет комнату удушьем.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "magnétiser",
      ru: "намагничивать",
      frSentence: 'On <span class="verb-red">magnétise</span> cette aiguille.',
      ruSentence: "Эту иглу намагничивают.",
    },
    back: {
      fr: "démagnétiser",
      ru: "размагничивать",
      frSentence:
        'L\'appareil <span class="verb-red">démagnétise</span> la carte.',
      ruSentence: "Прибор размагничивает карту.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "polariser",
      ru: "поляризовать",
      frSentence: 'Ce débat <span class="verb-red">polarise</span> l\'opinion.',
      ruSentence: "Эти дебаты поляризуют мнения.",
    },
    back: {
      fr: "dépolariser",
      ru: "деполяризовать",
      frSentence:
        'Le filtre <span class="verb-red">dépolarise</span> la lumière.',
      ruSentence: "Фильтр деполяризует свет.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "synchroniser",
      ru: "синхронизировать",
      frSentence: 'Je <span class="verb-red">synchronise</span> mes fichiers.',
      ruSentence: "Я синхронизирую свои файлы.",
    },
    back: {
      fr: "désynchroniser",
      ru: "рассинхронизировать",
      frSentence: 'Le bug <span class="verb-red">désynchronise</span> le son.',
      ruSentence: "Ошибка рассинхронизирует звук.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "coordonner",
      ru: "координировать",
      frSentence: 'Elle <span class="verb-red">coordonne</span> le projet.',
      ruSentence: "Она координирует проект.",
    },
    back: {
      fr: "désorganiser",
      ru: "дезорганизовать",
      frSentence:
        'La panne <span class="verb-red">désorganise</span> le service.',
      ruSentence: "Поломка дезорганизует работу.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "surmener",
      ru: "перегружать работой",
      frSentence:
        'Ce rythme <span class="verb-red">surmène</span> les employés.',
      ruSentence: "Этот ритм перегружает сотрудников.",
    },
    back: {
      fr: "ménager",
      ru: "беречь / щадить",
      frSentence: 'Il faut <span class="verb-red">ménager</span> ses forces.',
      ruSentence: "Нужно беречь свои силы.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "dépasser",
      ru: "превышать",
      frSentence: 'La valeur <span class="verb-red">dépasse</span> le seuil.',
      ruSentence: "Показатель превышает порог.",
    },
    back: {
      fr: "rester en deçà",
      ru: "быть ниже нормы",
      frSentence:
        'Le taux <span class="verb-red">reste</span> en deçà du seuil.',
      ruSentence: "Уровень остаётся ниже порога.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "durcir",
      ru: "ужесточать",
      frSentence: 'L\'État <span class="verb-red">durcit</span> les règles.',
      ruSentence: "Государство ужесточает правила.",
    },
    back: {
      fr: "assouplir",
      ru: "смягчать",
      frSentence: 'L\'État <span class="verb-red">assouplit</span> les règles.',
      ruSentence: "Государство смягчает правила.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "publier",
      ru: "публиковать",
      frSentence: 'La firme <span class="verb-red">publie</span> le rapport.',
      ruSentence: "Фирма публикует отчёт.",
    },
    back: {
      fr: "retenir (un rapport)",
      ru: "удерживать от публикации",
      frSentence: 'La firme <span class="verb-red">retient</span> le rapport.',
      ruSentence: "Фирма удерживает отчёт.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "solliciter",
      ru: "запрашивать / подавать заявку",
      frSentence: 'Je <span class="verb-red">sollicite</span> un visa.',
      ruSentence: "Я запрашиваю визу.",
    },
    back: {
      fr: "retirer (sa demande)",
      ru: "отзывать заявление",
      frSentence: 'Je <span class="verb-red">retire</span> ma demande.',
      ruSentence: "Я отзываю заявление.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "imposer",
      ru: "накладывать запрет",
      frSentence:
        'La ville <span class="verb-red">impose</span> une interdiction.',
      ruSentence: "Город вводит запрет.",
    },
    back: {
      fr: "lever (une interdiction)",
      ru: "снимать запрет",
      frSentence:
        'La ville <span class="verb-red">lève</span> l\'interdiction.',
      ruSentence: "Город снимает запрет.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "octroyer",
      ru: "предоставлять кредит",
      frSentence: 'La banque <span class="verb-red">octroie</span> le crédit.',
      ruSentence: "Банк одобряет кредит.",
    },
    back: {
      fr: "refuser (un crédit)",
      ru: "отказывать в кредите",
      frSentence: 'La banque <span class="verb-red">refuse</span> le crédit.',
      ruSentence: "Банк отказывает в кредите.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "inclure",
      ru: "включать в состав",
      frSentence: 'J\'<span class="verb-red">inclus</span> les frais.',
      ruSentence: "Я включаю расходы.",
    },
    back: {
      fr: "écarter",
      ru: "исключать из рассмотрения",
      frSentence: 'J\'<span class="verb-red">écarte</span> cette option.',
      ruSentence: "Я исключаю этот вариант.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "divulguer",
      ru: "разглашать / раскрывать",
      frSentence: 'Elle <span class="verb-red">divulgue</span> ses revenus.',
      ruSentence: "Она раскрывает свой доход.",
    },
    back: {
      fr: "taire",
      ru: "умалчивать",
      frSentence:
        'Il <span class="verb-red">tait</span> ses véritables raisons.',
      ruSentence: "Он умалчивает об истинных причинах.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "armer",
      ru: "вооружать",
      frSentence: 'Le pays s\'<span class="verb-red">arme</span>.',
      ruSentence: "Страна вооружается.",
    },
    back: {
      fr: "désarmer",
      ru: "разоружаться",
      frSentence: 'Le pays <span class="verb-red">désarme</span>.',
      ruSentence: "Страна разоружается.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "réévaluer",
      ru: "повышать курс / переоценивать",
      frSentence: 'La banque <span class="verb-red">réévalue</span> la devise.',
      ruSentence: "Банк повышает курс валюты.",
    },
    back: {
      fr: "dévaluer",
      ru: "девальвировать",
      frSentence: 'La banque <span class="verb-red">dévalue</span> la devise.',
      ruSentence: "Банк девальвирует валюту.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "condamner",
      ru: "осуждать (судом)",
      frSentence: 'Le tribunal le <span class="verb-red">condamne</span>.',
      ruSentence: "Суд осуждает его.",
    },
    back: {
      fr: "acquitter",
      ru: "оправдывать",
      frSentence: 'Le tribunal l\'<span class="verb-red">acquitte</span>.',
      ruSentence: "Суд оправдывает его.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "soutenir",
      ru: "поддерживать / выступать за",
      frSentence: 'Beaucoup <span class="verb-red">soutiennent</span> ce plan.',
      ruSentence: "Многие поддерживают этот план.",
    },
    back: {
      fr: "rejeter",
      ru: "отвергать",
      frSentence: 'Certains <span class="verb-red">rejettent</span> ce plan.',
      ruSentence: "Некоторые отвергают этот план.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "accumuler",
      ru: "накапливать",
      frSentence: 'Ils <span class="verb-red">accumulent</span> des dettes.',
      ruSentence: "Они накапливают долги.",
    },
    back: {
      fr: "éponger",
      ru: "погашать долги",
      frSentence: 'Ils <span class="verb-red">épongent</span> leurs dettes.',
      ruSentence: "Они погашают долги.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "ratifier",
      ru: "ратифицировать",
      frSentence:
        'Le parlement <span class="verb-red">ratifie</span> le traité.',
      ruSentence: "Парламент ратифицирует договор.",
    },
    back: {
      fr: "dénoncer (un traité)",
      ru: "денонсировать договор",
      frSentence: 'Le pays <span class="verb-red">dénonce</span> le traité.',
      ruSentence: "Страна разрывает договор.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "légaliser",
      ru: "легализовать",
      frSentence:
        'La loi <span class="verb-red">légalise</span> cette pratique.',
      ruSentence: "Закон легализует эту практику.",
    },
    back: {
      fr: "pénaliser",
      ru: "криминализировать / наказывать",
      frSentence: 'La loi <span class="verb-red">pénalise</span> cette fraude.',
      ruSentence: "Закон наказывает за это мошенничество.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "nationaliser",
      ru: "национализировать",
      frSentence:
        'L\'État <span class="verb-red">nationalise</span> la banque.',
      ruSentence: "Государство национализирует банк.",
    },
    back: {
      fr: "privatiser",
      ru: "приватизировать",
      frSentence:
        "L'État <span class=\"verb-red\">privatise</span> l'entreprise.",
      ruSentence: "Государство приватизирует предприятие.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "monopoliser",
      ru: "монополизировать",
      frSentence:
        'Cette firme <span class="verb-red">monopolise</span> le secteur.',
      ruSentence: "Эта фирма монополизирует сектор.",
    },
    back: {
      fr: "libéraliser",
      ru: "либерализовать",
      frSentence: 'L\'État <span class="verb-red">libéralise</span> le marché.',
      ruSentence: "Государство либерализует рынок.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "amplifer",
      ru: "усиливать (сигнал/звук)",
      frSentence:
        'L\'appareil <span class="verb-red">amplifie</span> le signal.',
      ruSentence: "Прибор усиливает сигнал.",
    },
    back: {
      fr: "atténuer",
      ru: "ослаблять / смягчать",
      frSentence: 'Ce mur <span class="verb-red">atténue</span> le bruit.',
      ruSentence: "Эта стена ослабляет шум.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "condenser",
      ru: "сгущать / конденсировать",
      frSentence: 'Le froid <span class="verb-red">condense</span> la vapeur.',
      ruSentence: "Холод конденсирует пар.",
    },
    back: {
      fr: "évaporer",
      ru: "испарять",
      frSentence: 'La chaleur <span class="verb-red">évapore</span> l\'eau.',
      ruSentence: "Тепло испаряет воду.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "solidifier",
      ru: "делать твёрдым",
      frSentence: 'Le froid <span class="verb-red">solidifie</span> la cire.',
      ruSentence: "Холод делает воск твёрдым.",
    },
    back: {
      fr: "liquéfier",
      ru: "разжижать",
      frSentence: 'La chaleur <span class="verb-red">liquéfie</span> le métal.',
      ruSentence: "Жар расплавляет металл.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "cristalliser",
      ru: "кристаллизовать",
      frSentence: 'La solution <span class="verb-red">cristallise</span>.',
      ruSentence: "Раствор кристаллизуется.",
    },
    back: {
      fr: "dissoudre (un solide)",
      ru: "растворять",
      frSentence: 'L\'eau <span class="verb-red">dissout</span> le sel.',
      ruSentence: "Вода растворяет соль.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "concilier",
      ru: "примирять / согласовывать",
      frSentence:
        'Il <span class="verb-red">concilie</span> travail et famille.',
      ruSentence: "Он совмещает работу и семью.",
    },
    back: {
      fr: "opposer",
      ru: "противопоставлять",
      frSentence: 'Ce débat <span class="verb-red">oppose</span> deux camps.',
      ruSentence: "Этот спор противопоставляет два лагеря.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "légitimer",
      ru: "узаконивать / оправдывать",
      frSentence: 'Le vote <span class="verb-red">légitime</span> son pouvoir.',
      ruSentence: "Голосование узаконивает его власть.",
    },
    back: {
      fr: "discréditer",
      ru: "дискредитировать",
      frSentence:
        'Ce scandale <span class="verb-red">discrédite</span> le ministre.',
      ruSentence: "Этот скандал дискредитирует министра.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "glorifier",
      ru: "прославлять",
      frSentence: 'Ce livre <span class="verb-red">glorifie</span> les héros.',
      ruSentence: "Эта книга прославляет героев.",
    },
    back: {
      fr: "vilipender",
      ru: "поносить / очернять",
      frSentence:
        'La presse <span class="verb-red">vilipende</span> cette décision.',
      ruSentence: "Пресса резко осуждает это решение.",
    },
  },

  // ==========================================================================
  // ДОБАВЛЕННЫЕ КАРТОЧКИ АНТОНИМОВ (прилагательные, наречия и базовые пары A1–B2)
  // ==========================================================================
  {
    level: "A1",
    front: {
      fr: "grand",
      ru: "большой / высокий",
      frSentence: "C'est un <span class=\"verb-red\">grand</span> jardin.",
      ruSentence: "Это большой сад.",
    },
    back: {
      fr: "petit",
      ru: "маленький",
      frSentence: "C'est un <span class=\"verb-red\">petit</span> jardin.",
      ruSentence: "Это маленький сад.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "vieux",
      ru: "старый",
      frSentence: "Ce livre est très <span class=\"verb-red\">vieux</span>.",
      ruSentence: "Эта книга очень старая.",
    },
    back: {
      fr: "jeune",
      ru: "молодой",
      frSentence: "Mon frère est encore <span class=\"verb-red\">jeune</span>.",
      ruSentence: "Мой брат ещё молодой.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "nouveau",
      ru: "новый",
      frSentence: "J'ai un <span class=\"verb-red\">nouveau</span> téléphone.",
      ruSentence: "У меня новый телефон.",
    },
    back: {
      fr: "ancien",
      ru: "старый / прежний",
      frSentence: "C'est mon <span class=\"verb-red\">ancien</span> téléphone.",
      ruSentence: "Это мой старый телефон.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "rapide",
      ru: "быстрый",
      frSentence: "Ce train est très <span class=\"verb-red\">rapide</span>.",
      ruSentence: "Этот поезд очень быстрый.",
    },
    back: {
      fr: "lent",
      ru: "медленный",
      frSentence: "La tortue est très <span class=\"verb-red\">lente</span>.",
      ruSentence: "Черепаха очень медленная.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "bon",
      ru: "хороший",
      frSentence: "Ce gâteau est très <span class=\"verb-red\">bon</span>.",
      ruSentence: "Этот торт очень хороший.",
    },
    back: {
      fr: "mauvais",
      ru: "плохой",
      frSentence: "Le temps est <span class=\"verb-red\">mauvais</span> aujourd'hui.",
      ruSentence: "Сегодня плохая погода.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "cher",
      ru: "дорогой",
      frSentence: "Ce restaurant est trop <span class=\"verb-red\">cher</span>.",
      ruSentence: "Этот ресторан слишком дорогой.",
    },
    back: {
      fr: "bon marché",
      ru: "дешёвый",
      frSentence: "Ce billet est <span class=\"verb-red\">bon marché</span>.",
      ruSentence: "Этот билет дешёвый.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "beau",
      ru: "красивый",
      frSentence: "Quel <span class=\"verb-red\">beau</span> paysage !",
      ruSentence: "Какой красивый пейзаж!",
    },
    back: {
      fr: "laid",
      ru: "некрасивый / уродливый",
      frSentence: "Ce bâtiment est <span class=\"verb-red\">laid</span>.",
      ruSentence: "Это здание некрасивое.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "chaud",
      ru: "горячий / тёплый",
      frSentence: "Le café est très <span class=\"verb-red\">chaud</span>.",
      ruSentence: "Кофе очень горячий.",
    },
    back: {
      fr: "froid",
      ru: "холодный",
      frSentence: "L'eau est trop <span class=\"verb-red\">froide</span>.",
      ruSentence: "Вода слишком холодная.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "facile",
      ru: "лёгкий / простой",
      frSentence: "Cet exercice est <span class=\"verb-red\">facile</span>.",
      ruSentence: "Это упражнение лёгкое.",
    },
    back: {
      fr: "difficile",
      ru: "трудный / сложный",
      frSentence: "Cet examen est <span class=\"verb-red\">difficile</span>.",
      ruSentence: "Этот экзамен трудный.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "heureux",
      ru: "счастливый",
      frSentence: "Elle est très <span class=\"verb-red\">heureuse</span>.",
      ruSentence: "Она очень счастлива.",
    },
    back: {
      fr: "triste",
      ru: "грустный",
      frSentence: "Pourquoi es-tu <span class=\"verb-red\">triste</span> ?",
      ruSentence: "Почему ты грустный?",
    },
  },
  {
    level: "A1",
    front: {
      fr: "fort",
      ru: "сильный",
      frSentence: "Il est très <span class=\"verb-red\">fort</span>.",
      ruSentence: "Он очень сильный.",
    },
    back: {
      fr: "faible",
      ru: "слабый",
      frSentence: "Je me sens un peu <span class=\"verb-red\">faible</span>.",
      ruSentence: "Я чувствую себя немного слабым.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "long",
      ru: "длинный",
      frSentence: "Le film est trop <span class=\"verb-red\">long</span>.",
      ruSentence: "Фильм слишком длинный.",
    },
    back: {
      fr: "court",
      ru: "короткий",
      frSentence: "Le trajet est très <span class=\"verb-red\">court</span>.",
      ruSentence: "Путь очень короткий.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "clair",
      ru: "светлый / ясный",
      frSentence: "La chambre est très <span class=\"verb-red\">claire</span>.",
      ruSentence: "Комната очень светлая.",
    },
    back: {
      fr: "sombre",
      ru: "тёмный",
      frSentence: "La rue est <span class=\"verb-red\">sombre</span> la nuit.",
      ruSentence: "Улица тёмная ночью.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "plein",
      ru: "полный",
      frSentence: "Le verre est <span class=\"verb-red\">plein</span>.",
      ruSentence: "Стакан полон.",
    },
    back: {
      fr: "vide",
      ru: "пустой",
      frSentence: "La boîte est <span class=\"verb-red\">vide</span>.",
      ruSentence: "Коробка пустая.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "propre",
      ru: "чистый",
      frSentence: "Ta chemise est <span class=\"verb-red\">propre</span>.",
      ruSentence: "Твоя рубашка чистая.",
    },
    back: {
      fr: "sale",
      ru: "грязный",
      frSentence: "Mes mains sont <span class=\"verb-red\">sales</span>.",
      ruSentence: "Мои руки грязные.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "haut",
      ru: "высокий",
      frSentence: "Cette montagne est <span class=\"verb-red\">haute</span>.",
      ruSentence: "Эта гора высокая.",
    },
    back: {
      fr: "bas",
      ru: "низкий",
      frSentence: "Le plafond est très <span class=\"verb-red\">bas</span>.",
      ruSentence: "Потолок очень низкий.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "riche",
      ru: "богатый",
      frSentence: "C'est un homme <span class=\"verb-red\">riche</span>.",
      ruSentence: "Это богатый человек.",
    },
    back: {
      fr: "pauvre",
      ru: "бедный",
      frSentence: "Il aide les gens <span class=\"verb-red\">pauvres</span>.",
      ruSentence: "Он помогает бедным людям.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "lourd",
      ru: "тяжёлый",
      frSentence: "Cette valise est <span class=\"verb-red\">lourde</span>.",
      ruSentence: "Этот чемодан тяжёлый.",
    },
    back: {
      fr: "léger",
      ru: "лёгкий (по весу)",
      frSentence: "Ce sac est très <span class=\"verb-red\">léger</span>.",
      ruSentence: "Эта сумка очень лёгкая.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "ouvert",
      ru: "открытый",
      frSentence: "Le magasin est <span class=\"verb-red\">ouvert</span>.",
      ruSentence: "Магазин открыт.",
    },
    back: {
      fr: "fermé",
      ru: "закрытый",
      frSentence: "La porte est <span class=\"verb-red\">fermée</span>.",
      ruSentence: "Дверь закрыта.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "vrai",
      ru: "правдивый / верный",
      frSentence: "Cette histoire est <span class=\"verb-red\">vraie</span>.",
      ruSentence: "Эта история правдивая.",
    },
    back: {
      fr: "faux",
      ru: "ложный / неверный",
      frSentence: "Cette réponse est <span class=\"verb-red\">fausse</span>.",
      ruSentence: "Этот ответ неверный.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "malade",
      ru: "больной",
      frSentence: "Mon fils est <span class=\"verb-red\">malade</span> aujourd'hui.",
      ruSentence: "Мой сын сегодня болен.",
    },
    back: {
      fr: "en bonne santé",
      ru: "здоровый",
      frSentence: "Elle est <span class=\"verb-red\">en bonne santé</span>.",
      ruSentence: "Она здорова.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "fatigué",
      ru: "уставший",
      frSentence: "Je suis très <span class=\"verb-red\">fatigué</span> ce soir.",
      ruSentence: "Я очень устал сегодня вечером.",
    },
    back: {
      fr: "reposé",
      ru: "отдохнувший",
      frSentence: "Je me sens bien <span class=\"verb-red\">reposé</span>.",
      ruSentence: "Я чувствую себя хорошо отдохнувшим.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "content",
      ru: "довольный",
      frSentence: "Je suis <span class=\"verb-red\">content</span> du résultat.",
      ruSentence: "Я доволен результатом.",
    },
    back: {
      fr: "mécontent",
      ru: "недовольный",
      frSentence: "Le client est <span class=\"verb-red\">mécontent</span>.",
      ruSentence: "Клиент недоволен.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "gentil",
      ru: "добрый / милый",
      frSentence: "Ton voisin est très <span class=\"verb-red\">gentil</span>.",
      ruSentence: "Твой сосед очень добрый.",
    },
    back: {
      fr: "méchant",
      ru: "злой / вредный",
      frSentence: "Ce chien n'est pas <span class=\"verb-red\">méchant</span>.",
      ruSentence: "Эта собака не злая.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "intelligent",
      ru: "умный",
      frSentence: "C'est une élève <span class=\"verb-red\">intelligente</span>.",
      ruSentence: "Это умная ученица.",
    },
    back: {
      fr: "stupide",
      ru: "глупый",
      frSentence: "C'est une erreur <span class=\"verb-red\">stupide</span>.",
      ruSentence: "Это глупая ошибка.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "tôt",
      ru: "рано",
      frSentence: "Je me réveille <span class=\"verb-red\">tôt</span>.",
      ruSentence: "Я просыпаюсь рано.",
    },
    back: {
      fr: "tard",
      ru: "поздно",
      frSentence: "Il rentre souvent <span class=\"verb-red\">tard</span>.",
      ruSentence: "Он часто возвращается поздно.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "près",
      ru: "близко",
      frSentence: "La gare est tout <span class=\"verb-red\">près</span>.",
      ruSentence: "Вокзал совсем близко.",
    },
    back: {
      fr: "loin",
      ru: "далеко",
      frSentence: "L'aéroport est très <span class=\"verb-red\">loin</span>.",
      ruSentence: "Аэропорт очень далеко.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "toujours",
      ru: "всегда",
      frSentence: "Il arrive <span class=\"verb-red\">toujours</span> à l'heure.",
      ruSentence: "Он всегда приходит вовремя.",
    },
    back: {
      fr: "jamais",
      ru: "никогда",
      frSentence: "Je ne fume <span class=\"verb-red\">jamais</span>.",
      ruSentence: "Я никогда не курю.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "souvent",
      ru: "часто",
      frSentence: "Nous allons <span class=\"verb-red\">souvent</span> au parc.",
      ruSentence: "Мы часто ходим в парк.",
    },
    back: {
      fr: "rarement",
      ru: "редко",
      frSentence: "Il regarde <span class=\"verb-red\">rarement</span> la télé.",
      ruSentence: "Он редко смотрит телевизор.",
    },
  },
  {
    level: "A1",
    front: {
      fr: "beaucoup",
      ru: "много",
      frSentence: "Il lit <span class=\"verb-red\">beaucoup</span> de livres.",
      ruSentence: "Он читает много книг.",
    },
    back: {
      fr: "peu",
      ru: "мало",
      frSentence: "Elle boit <span class=\"verb-red\">peu</span> de café.",
      ruSentence: "Она пьёт мало кофе.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "bruyant",
      ru: "шумный",
      frSentence: "Cette rue est trop <span class=\"verb-red\">bruyante</span>.",
      ruSentence: "Эта улица слишком шумная.",
    },
    back: {
      fr: "calme",
      ru: "тихий / спокойный",
      frSentence: "Le quartier est très <span class=\"verb-red\">calme</span>.",
      ruSentence: "Район очень тихий.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "épais",
      ru: "толстый / густой",
      frSentence: "Ce manteau est bien <span class=\"verb-red\">épais</span>.",
      ruSentence: "Это пальто очень толстое.",
    },
    back: {
      fr: "mince",
      ru: "тонкий / стройный",
      frSentence: "Le papier est trop <span class=\"verb-red\">mince</span>.",
      ruSentence: "Бумага слишком тонкая.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "large",
      ru: "широкий",
      frSentence: "Cette avenue est très <span class=\"verb-red\">large</span>.",
      ruSentence: "Этот проспект очень широкий.",
    },
    back: {
      fr: "étroit",
      ru: "узкий",
      frSentence: "La ruelle est trop <span class=\"verb-red\">étroite</span>.",
      ruSentence: "Переулок слишком узкий.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "profond",
      ru: "глубокий",
      frSentence: "Le lac est très <span class=\"verb-red\">profond</span>.",
      ruSentence: "Озеро очень глубокое.",
    },
    back: {
      fr: "peu profond",
      ru: "мелкий",
      frSentence: "La rivière est <span class=\"verb-red\">peu profonde</span> ici.",
      ruSentence: "Река здесь мелкая.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "dur",
      ru: "твёрдый",
      frSentence: "Ce matelas est trop <span class=\"verb-red\">dur</span>.",
      ruSentence: "Этот матрас слишком твёрдый.",
    },
    back: {
      fr: "mou",
      ru: "мягкий",
      frSentence: "L'oreiller est très <span class=\"verb-red\">mou</span>.",
      ruSentence: "Подушка очень мягкая.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "doux",
      ru: "нежный / сладкий / мягкий",
      frSentence: "Sa voix est très <span class=\"verb-red\">douce</span>.",
      ruSentence: "Её голос очень нежный.",
    },
    back: {
      fr: "amer",
      ru: "горький",
      frSentence: "Ce médicament est <span class=\"verb-red\">amer</span>.",
      ruSentence: "Это лекарство горькое.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "sucré",
      ru: "сладкий",
      frSentence: "Ce thé est trop <span class=\"verb-red\">sucré</span>.",
      ruSentence: "Этот чай слишком сладкий.",
    },
    back: {
      fr: "salé",
      ru: "солёный",
      frSentence: "La soupe est un peu <span class=\"verb-red\">salée</span>.",
      ruSentence: "Суп немного пересолен.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "sec",
      ru: "сухой",
      frSentence: "Le linge est déjà <span class=\"verb-red\">sec</span>.",
      ruSentence: "Бельё уже сухое.",
    },
    back: {
      fr: "mouillé",
      ru: "мокрый",
      frSentence: "Mes chaussures sont <span class=\"verb-red\">mouillées</span>.",
      ruSentence: "Мои ботинки мокрые.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "lisse",
      ru: "гладкий",
      frSentence: "La glace est bien <span class=\"verb-red\">lisse</span>.",
      ruSentence: "Лёд совсем гладкий.",
    },
    back: {
      fr: "rugueux",
      ru: "шершавый",
      frSentence: "Ce bois est <span class=\"verb-red\">rugueux</span>.",
      ruSentence: "Это дерево шершавое.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "pointu",
      ru: "острый",
      frSentence: "Ce crayon est bien <span class=\"verb-red\">pointu</span>.",
      ruSentence: "Этот карандаш хорошо заточен.",
    },
    back: {
      fr: "émoussé",
      ru: "тупой",
      frSentence: "Ce couteau est <span class=\"verb-red\">émoussé</span>.",
      ruSentence: "Этот нож тупой.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "droit",
      ru: "прямой",
      frSentence: "Tracez une ligne <span class=\"verb-red\">droite</span>.",
      ruSentence: "Проведите прямую линию.",
    },
    back: {
      fr: "courbe",
      ru: "кривой / изогнутый",
      frSentence: "La route est très <span class=\"verb-red\">courbe</span>.",
      ruSentence: "Дорога очень извилистая.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "courageux",
      ru: "смелый",
      frSentence: "Le pompier est très <span class=\"verb-red\">courageux</span>.",
      ruSentence: "Пожарный очень смелый.",
    },
    back: {
      fr: "peureux",
      ru: "пугливый / трусливый",
      frSentence: "Ce chat est assez <span class=\"verb-red\">peureux</span>.",
      ruSentence: "Этот кот довольно пугливый.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "généreux",
      ru: "щедрый",
      frSentence: "Elle est toujours <span class=\"verb-red\">généreuse</span>.",
      ruSentence: "Она всегда щедра.",
    },
    back: {
      fr: "avare",
      ru: "скупой / жадный",
      frSentence: "Cet homme est très <span class=\"verb-red\">avare</span>.",
      ruSentence: "Этот человек очень скупой.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "travailleur",
      ru: "трудолюбивый",
      frSentence: "C'est un étudiant <span class=\"verb-red\">travailleur</span>.",
      ruSentence: "Это трудолюбивый студент.",
    },
    back: {
      fr: "paresseux",
      ru: "ленивый",
      frSentence: "Le dimanche, je suis <span class=\"verb-red\">paresseux</span>.",
      ruSentence: "В воскресенье я ленивый.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "poli",
      ru: "вежливый",
      frSentence: "Ce garçon est très <span class=\"verb-red\">poli</span>.",
      ruSentence: "Этот мальчик очень вежливый.",
    },
    back: {
      fr: "impoli",
      ru: "невежливый / грубый",
      frSentence: "Il est <span class=\"verb-red\">impoli</span> de couper la parole.",
      ruSentence: "Невежливо перебивать.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "patient",
      ru: "терпеливый",
      frSentence: "Le professeur est très <span class=\"verb-red\">patient</span>.",
      ruSentence: "Учитель очень терпеливый.",
    },
    back: {
      fr: "impatient",
      ru: "нетерпеливый",
      frSentence: "Les enfants sont <span class=\"verb-red\">impatients</span>.",
      ruSentence: "Дети нетерпеливы.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "ponctuel",
      ru: "пунктуальный",
      frSentence: "Elle est toujours <span class=\"verb-red\">ponctuelle</span>.",
      ruSentence: "Она всегда пунктуальна.",
    },
    back: {
      fr: "en retard",
      ru: "опаздывающий",
      frSentence: "Le train est <span class=\"verb-red\">en retard</span>.",
      ruSentence: "Поезд опаздывает.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "libre",
      ru: "свободный",
      frSentence: "Cette place est <span class=\"verb-red\">libre</span>.",
      ruSentence: "Это место свободно.",
    },
    back: {
      fr: "occupé",
      ru: "занятый",
      frSentence: "La ligne est <span class=\"verb-red\">occupée</span>.",
      ruSentence: "Линия занята.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "utile",
      ru: "полезный",
      frSentence: "Ce dictionnaire est très <span class=\"verb-red\">utile</span>.",
      ruSentence: "Этот словарь очень полезный.",
    },
    back: {
      fr: "inutile",
      ru: "бесполезный",
      frSentence: "Cet objet est <span class=\"verb-red\">inutile</span>.",
      ruSentence: "Этот предмет бесполезен.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "possible",
      ru: "возможный",
      frSentence: "Tout est <span class=\"verb-red\">possible</span>.",
      ruSentence: "Всё возможно.",
    },
    back: {
      fr: "impossible",
      ru: "невозможный",
      frSentence: "C'est <span class=\"verb-red\">impossible</span> aujourd'hui.",
      ruSentence: "Сегодня это невозможно.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "nécessaire",
      ru: "необходимый",
      frSentence: "Ce document est <span class=\"verb-red\">nécessaire</span>.",
      ruSentence: "Этот документ необходим.",
    },
    back: {
      fr: "superflu",
      ru: "лишний / ненужный",
      frSentence: "Ce détail est <span class=\"verb-red\">superflu</span>.",
      ruSentence: "Эта деталь лишняя.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "intéressant",
      ru: "интересный",
      frSentence: "Ce livre est <span class=\"verb-red\">intéressant</span>.",
      ruSentence: "Эта книга интересная.",
    },
    back: {
      fr: "ennuyeux",
      ru: "скучный",
      frSentence: "Le discours était <span class=\"verb-red\">ennuyeux</span>.",
      ruSentence: "Речь была скучной.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "amusant",
      ru: "забавный / весёлый",
      frSentence: "Ce jeu est très <span class=\"verb-red\">amusant</span>.",
      ruSentence: "Эта игра очень весёлая.",
    },
    back: {
      fr: "sérieux",
      ru: "серьёзный",
      frSentence: "Il a un air <span class=\"verb-red\">sérieux</span>.",
      ruSentence: "У него серьёзный вид.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "curieux",
      ru: "любопытный",
      frSentence: "Les enfants sont <span class=\"verb-red\">curieux</span>.",
      ruSentence: "Дети любопытны.",
    },
    back: {
      fr: "indifférent",
      ru: "равнодушный",
      frSentence: "Il reste <span class=\"verb-red\">indifférent</span>.",
      ruSentence: "Он остаётся равнодушным.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "moderne",
      ru: "современный",
      frSentence: "C'est un immeuble <span class=\"verb-red\">moderne</span>.",
      ruSentence: "Это современное здание.",
    },
    back: {
      fr: "traditionnel",
      ru: "традиционный",
      frSentence: "C'est un plat <span class=\"verb-red\">traditionnel</span>.",
      ruSentence: "Это традиционное блюдо.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "public",
      ru: "общественный / публичный",
      frSentence: "C'est un parc <span class=\"verb-red\">public</span>.",
      ruSentence: "Это общественный парк.",
    },
    back: {
      fr: "privé",
      ru: "частный",
      frSentence: "C'est une propriété <span class=\"verb-red\">privée</span>.",
      ruSentence: "Это частная собственность.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "gratuit",
      ru: "бесплатный",
      frSentence: "L'entrée est <span class=\"verb-red\">gratuite</span>.",
      ruSentence: "Вход бесплатный.",
    },
    back: {
      fr: "payant",
      ru: "платный",
      frSentence: "Le parking est <span class=\"verb-red\">payant</span>.",
      ruSentence: "Парковка платная.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "frais",
      ru: "свежий / прохладный",
      frSentence: "Ce pain est tout <span class=\"verb-red\">frais</span>.",
      ruSentence: "Этот хлеб совсем свежий.",
    },
    back: {
      fr: "rassis",
      ru: "чёрствый / несвежий",
      frSentence: "Le pain est déjà <span class=\"verb-red\">rassis</span>.",
      ruSentence: "Хлеб уже чёрствый.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "mûr",
      ru: "спелый",
      frSentence: "Ces pommes sont bien <span class=\"verb-red\">mûres</span>.",
      ruSentence: "Эти яблоки совсем спелые.",
    },
    back: {
      fr: "vert",
      ru: "незрелый / зелёный",
      frSentence: "Cette banane est encore <span class=\"verb-red\">verte</span>.",
      ruSentence: "Этот банан ещё зелёный.",
    },
  },
  {
    level: "A2",
    front: {
      fr: "vivant",
      ru: "живой",
      frSentence: "Les poissons sont <span class=\"verb-red\">vivants</span>.",
      ruSentence: "Рыбы живые.",
    },
    back: {
      fr: "mort",
      ru: "мёртвый",
      frSentence: "L'arbre est <span class=\"verb-red\">mort</span>.",
      ruSentence: "Дерево мёртвое.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "optimiste",
      ru: "оптимистичный",
      frSentence: "Elle reste toujours <span class=\"verb-red\">optimiste</span>.",
      ruSentence: "Она всегда остаётся оптимисткой.",
    },
    back: {
      fr: "pessimiste",
      ru: "пессимистичный",
      frSentence: "Ne sois pas si <span class=\"verb-red\">pessimiste</span>.",
      ruSentence: "Не будь таким пессимистом.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "actif",
      ru: "активный",
      frSentence: "Il mène une vie <span class=\"verb-red\">active</span>.",
      ruSentence: "Он ведёт активную жизнь.",
    },
    back: {
      fr: "passif",
      ru: "пассивный",
      frSentence: "Il reste trop <span class=\"verb-red\">passif</span>.",
      ruSentence: "Он остаётся слишком пассивным.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "flexible",
      ru: "гибкий",
      frSentence: "Nos horaires sont <span class=\"verb-red\">flexibles</span>.",
      ruSentence: "Наш график гибкий.",
    },
    back: {
      fr: "rigide",
      ru: "жёсткий / негибкий",
      frSentence: "Ce règlement est trop <span class=\"verb-red\">rigide</span>.",
      ruSentence: "Этот регламент слишком жёсткий.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "efficace",
      ru: "эффективный",
      frSentence: "Cette méthode est <span class=\"verb-red\">efficace</span>.",
      ruSentence: "Этот метод эффективен.",
    },
    back: {
      fr: "inefficace",
      ru: "неэффективный",
      frSentence: "Ce remède est <span class=\"verb-red\">inefficace</span>.",
      ruSentence: "Это средство неэффективно.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "légal",
      ru: "законный / легальный",
      frSentence: "Cette activité est <span class=\"verb-red\">légale</span>.",
      ruSentence: "Эта деятельность законна.",
    },
    back: {
      fr: "illégal",
      ru: "незаконный / нелегальный",
      frSentence: "Le stationnement ici est <span class=\"verb-red\">illégal</span>.",
      ruSentence: "Парковка здесь незаконна.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "logique",
      ru: "логичный",
      frSentence: "Ton raisonnement est <span class=\"verb-red\">logique</span>.",
      ruSentence: "Твоё рассуждение логично.",
    },
    back: {
      fr: "illogique",
      ru: "нелогичный",
      frSentence: "Sa réaction semble <span class=\"verb-red\">illogique</span>.",
      ruSentence: "Его реакция кажется нелогичной.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "régulier",
      ru: "регулярный",
      frSentence: "Un entraînement <span class=\"verb-red\">régulier</span> aide.",
      ruSentence: "Регулярные тренировки помогают.",
    },
    back: {
      fr: "irrégulier",
      ru: "нерегулярный",
      frSentence: "Son rythme est <span class=\"verb-red\">irrégulier</span>.",
      ruSentence: "Его ритм нерегулярный.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "responsable",
      ru: "ответственный",
      frSentence: "C'est une personne <span class=\"verb-red\">responsable</span>.",
      ruSentence: "Это ответственный человек.",
    },
    back: {
      fr: "irresponsable",
      ru: "безответственный",
      frSentence: "Ce comportement est <span class=\"verb-red\">irresponsable</span>.",
      ruSentence: "Это поведение безответственно.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "capable",
      ru: "способный",
      frSentence: "Elle est <span class=\"verb-red\">capable</span> de réussir.",
      ruSentence: "Она способна добиться успеха.",
    },
    back: {
      fr: "incapable",
      ru: "неспособный",
      frSentence: "Il est <span class=\"verb-red\">incapable</span> de mentir.",
      ruSentence: "Он неспособен лгать.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "visible",
      ru: "видимый",
      frSentence: "L'étoile est <span class=\"verb-red\">visible</span> ce soir.",
      ruSentence: "Звезда видна сегодня вечером.",
    },
    back: {
      fr: "invisible",
      ru: "невидимый",
      frSentence: "Ce gaz est <span class=\"verb-red\">invisible</span>.",
      ruSentence: "Этот газ невидим.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "certain",
      ru: "уверенный / определённый",
      frSentence: "J'en suis <span class=\"verb-red\">certain</span>.",
      ruSentence: "Я в этом уверен.",
    },
    back: {
      fr: "incertain",
      ru: "неуверенный / неопределённый",
      frSentence: "L'avenir reste <span class=\"verb-red\">incertain</span>.",
      ruSentence: "Будущее остаётся неопределённым.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "précis",
      ru: "точный",
      frSentence: "Donne-moi une heure <span class=\"verb-red\">précise</span>.",
      ruSentence: "Назови мне точное время.",
    },
    back: {
      fr: "vague",
      ru: "расплывчатый / неточный",
      frSentence: "Sa réponse était très <span class=\"verb-red\">vague</span>.",
      ruSentence: "Его ответ был очень расплывчатым.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "complet",
      ru: "полный / завершённый",
      frSentence: "La liste est <span class=\"verb-red\">complète</span>.",
      ruSentence: "Список полный.",
    },
    back: {
      fr: "incomplet",
      ru: "неполный",
      frSentence: "Ce dossier est <span class=\"verb-red\">incomplet</span>.",
      ruSentence: "Это досье неполное.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "fréquent",
      ru: "частый",
      frSentence: "Les retards sont <span class=\"verb-red\">fréquents</span>.",
      ruSentence: "Опоздания часты.",
    },
    back: {
      fr: "rare",
      ru: "редкий",
      frSentence: "C'est un oiseau très <span class=\"verb-red\">rare</span>.",
      ruSentence: "Это очень редкая птица.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "stable",
      ru: "стабильный",
      frSentence: "La situation est <span class=\"verb-red\">stable</span>.",
      ruSentence: "Ситуация стабильная.",
    },
    back: {
      fr: "instable",
      ru: "нестабильный",
      frSentence: "Le temps est <span class=\"verb-red\">instable</span>.",
      ruSentence: "Погода нестабильная.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "direct",
      ru: "прямой / непосредственный",
      frSentence: "C'est un vol <span class=\"verb-red\">direct</span>.",
      ruSentence: "Это прямой рейс.",
    },
    back: {
      fr: "indirect",
      ru: "косвенный / непрямой",
      frSentence: "C'est une preuve <span class=\"verb-red\">indirecte</span>.",
      ruSentence: "Это косвенное доказательство.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "constant",
      ru: "постоянный",
      frSentence: "La vitesse reste <span class=\"verb-red\">constante</span>.",
      ruSentence: "Скорость остаётся постоянной.",
    },
    back: {
      fr: "variable",
      ru: "переменный / изменчивый",
      frSentence: "Les prix sont <span class=\"verb-red\">variables</span>.",
      ruSentence: "Цены изменчивы.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "naturel",
      ru: "естественный / натуральный",
      frSentence: "Ce jus est 100 % <span class=\"verb-red\">naturel</span>.",
      ruSentence: "Этот сок на 100 % натуральный.",
    },
    back: {
      fr: "artificiel",
      ru: "искусственный",
      frSentence: "Cette lumière est <span class=\"verb-red\">artificielle</span>.",
      ruSentence: "Этот свет искусственный.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "honnête",
      ru: "честный",
      frSentence: "C'est un commerçant <span class=\"verb-red\">honnête</span>.",
      ruSentence: "Это честный торговец.",
    },
    back: {
      fr: "malhonnête",
      ru: "нечестный",
      frSentence: "Cette offre est <span class=\"verb-red\">malhonnête</span>.",
      ruSentence: "Это предложение нечестное.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "modeste",
      ru: "скромный",
      frSentence: "Il reste très <span class=\"verb-red\">modeste</span>.",
      ruSentence: "Он остаётся очень скромным.",
    },
    back: {
      fr: "arrogant",
      ru: "высокомерный",
      frSentence: "Son ton est <span class=\"verb-red\">arrogant</span>.",
      ruSentence: "Его тон высокомерный.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "adroit",
      ru: "ловкий / умелый",
      frSentence: "Il est très <span class=\"verb-red\">adroit</span> de ses mains.",
      ruSentence: "Он очень ловкий.",
    },
    back: {
      fr: "maladroit",
      ru: "неловкий / неуклюжий",
      frSentence: "Je suis parfois <span class=\"verb-red\">maladroit</span>.",
      ruSentence: "Иногда я бываю неуклюжим.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "discret",
      ru: "незаметный / тактичный",
      frSentence: "Soyez <span class=\"verb-red\">discret</span>, s'il vous plaît.",
      ruSentence: "Будьте тактичны, пожалуйста.",
    },
    back: {
      fr: "indiscret",
      ru: "нескромный / бестактный",
      frSentence: "C'est une question <span class=\"verb-red\">indiscrète</span>.",
      ruSentence: "Это нескромный вопрос.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "satisfait",
      ru: "удовлетворённый",
      frSentence: "Nous sommes <span class=\"verb-red\">satisfaits</span> du service.",
      ruSentence: "Мы довольны сервисом.",
    },
    back: {
      fr: "insatisfait",
      ru: "неудовлетворённый",
      frSentence: "Il reste <span class=\"verb-red\">insatisfait</span>.",
      ruSentence: "Он остаётся неудовлетворённым.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "concret",
      ru: "конкретный",
      frSentence: "Donnez un exemple <span class=\"verb-red\">concret</span>.",
      ruSentence: "Приведите конкретный пример.",
    },
    back: {
      fr: "abstrait",
      ru: "абстрактный",
      frSentence: "C'est un concept <span class=\"verb-red\">abstrait</span>.",
      ruSentence: "Это абстрактное понятие.",
    },
  },
  {
    level: "B1",
    front: {
      fr: "temporaire",
      ru: "временный",
      frSentence: "C'est un emploi <span class=\"verb-red\">temporaire</span>.",
      ruSentence: "Это временная работа.",
    },
    back: {
      fr: "permanent",
      ru: "постоянный",
      frSentence: "Il a un contrat <span class=\"verb-red\">permanent</span>.",
      ruSentence: "У него постоянный контракт.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "constructif",
      ru: "конструктивный",
      frSentence: "Votre critique est <span class=\"verb-red\">constructive</span>.",
      ruSentence: "Ваша критика конструктивна.",
    },
    back: {
      fr: "destructif",
      ru: "разрушительный / деструктивный",
      frSentence: "La colère est <span class=\"verb-red\">destructive</span>.",
      ruSentence: "Гнев разрушителен.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "superficiel",
      ru: "поверхностный",
      frSentence: "Cette analyse est <span class=\"verb-red\">superficielle</span>.",
      ruSentence: "Этот анализ поверхностный.",
    },
    back: {
      fr: "approfondi",
      ru: "глубокий / основательный",
      frSentence: "Il faut une étude <span class=\"verb-red\">approfondie</span>.",
      ruSentence: "Нужно глубокое исследование.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "pertinent",
      ru: "уместный / релевантный",
      frSentence: "Votre remarque est <span class=\"verb-red\">pertinente</span>.",
      ruSentence: "Ваше замечание уместно.",
    },
    back: {
      fr: "non pertinent",
      ru: "неуместный / нерелевантный",
      frSentence: "Ce détail est <span class=\"verb-red\">non pertinent</span>.",
      ruSentence: "Эта деталь не относится к делу.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "explicite",
      ru: "явный / недвусмысленный",
      frSentence: "La règle est <span class=\"verb-red\">explicite</span>.",
      ruSentence: "Правило сформулировано явно.",
    },
    back: {
      fr: "implicite",
      ru: "неявный / подразумеваемый",
      frSentence: "C'est un accord <span class=\"verb-red\">implicite</span>.",
      ruSentence: "Это негласное соглашение.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "indispensable",
      ru: "незаменимый / крайне необходимый",
      frSentence: "L'eau est <span class=\"verb-red\">indispensable</span> à la vie.",
      ruSentence: "Вода необходима для жизни.",
    },
    back: {
      fr: "dispensable",
      ru: "необязательный",
      frSentence: "Cet accessoire est <span class=\"verb-red\">dispensable</span>.",
      ruSentence: "Этот аксессуар необязателен.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "durable",
      ru: "долговечный / устойчивый",
      frSentence: "Nous cherchons une paix <span class=\"verb-red\">durable</span>.",
      ruSentence: "Мы стремимся к прочному миру.",
    },
    back: {
      fr: "éphémère",
      ru: "мимолётный / недолговечный",
      frSentence: "La gloire est souvent <span class=\"verb-red\">éphémère</span>.",
      ruSentence: "Слава часто мимолётна.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "objectif",
      ru: "объективный",
      frSentence: "Un juge doit être <span class=\"verb-red\">objectif</span>.",
      ruSentence: "Судья должен быть объективным.",
    },
    back: {
      fr: "subjectif",
      ru: "субъективный",
      frSentence: "Ce jugement est <span class=\"verb-red\">subjectif</span>.",
      ruSentence: "Это суждение субъективно.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "authentique",
      ru: "подлинный / настоящий",
      frSentence: "Ce tableau est <span class=\"verb-red\">authentique</span>.",
      ruSentence: "Эта картина подлинная.",
    },
    back: {
      fr: "factice",
      ru: "поддельный / фальшивый",
      frSentence: "Ces fleurs sont <span class=\"verb-red\">factices</span>.",
      ruSentence: "Эти цветы искусственные.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "cohérent",
      ru: "последовательный / связный",
      frSentence: "Son récit est tout à fait <span class=\"verb-red\">cohérent</span>.",
      ruSentence: "Его рассказ вполне последователен.",
    },
    back: {
      fr: "incohérent",
      ru: "непоследовательный / противоречивый",
      frSentence: "Ses propos sont <span class=\"verb-red\">incohérents</span>.",
      ruSentence: "Его слова противоречивы.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "accessible",
      ru: "доступный",
      frSentence: "Ce livre est <span class=\"verb-red\">accessible</span> à tous.",
      ruSentence: "Эта книга доступна всем.",
    },
    back: {
      fr: "inaccessible",
      ru: "недоступный",
      frSentence: "Le sommet reste <span class=\"verb-red\">inaccessible</span>.",
      ruSentence: "Вершина остаётся недоступной.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "prévisible",
      ru: "предсказуемый",
      frSentence: "La fin du film est <span class=\"verb-red\">prévisible</span>.",
      ruSentence: "Финал фильма предсказуем.",
    },
    back: {
      fr: "imprévisible",
      ru: "непредсказуемый",
      frSentence: "La météo est <span class=\"verb-red\">imprévisible</span>.",
      ruSentence: "Погода непредсказуема.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "soluble",
      ru: "растворимый",
      frSentence: "Le sel est <span class=\"verb-red\">soluble</span> dans l'eau.",
      ruSentence: "Соль растворима в воде.",
    },
    back: {
      fr: "insoluble",
      ru: "нерастворимый",
      frSentence: "L'huile est <span class=\"verb-red\">insoluble</span> dans l'eau.",
      ruSentence: "Масло нерастворимо в воде.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "tangible",
      ru: "осязаемый / реальный",
      frSentence: "Nous avons des preuves <span class=\"verb-red\">tangibles</span>.",
      ruSentence: "У нас есть осязаемые доказательства.",
    },
    back: {
      fr: "intangible",
      ru: "неосязаемый",
      frSentence: "La confiance est un bien <span class=\"verb-red\">intangible</span>.",
      ruSentence: "Доверие — неосязаемое благо.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "vertical",
      ru: "вертикальный",
      frSentence: "Tracez un trait <span class=\"verb-red\">vertical</span>.",
      ruSentence: "Проведите вертикальную черту.",
    },
    back: {
      fr: "horizontal",
      ru: "горизонтальный",
      frSentence: "L'horizon est une ligne <span class=\"verb-red\">horizontale</span>.",
      ruSentence: "Горизонт — это горизонтальная линия.",
    },
  },
  {
    level: "B2",
    front: {
      fr: "abondant",
      ru: "обильный / богатый",
      frSentence: "La récolte est <span class=\"verb-red\">abondante</span>.",
      ruSentence: "Урожай обильный.",
    },
    back: {
      fr: "limité",
      ru: "скудный / ограниченный",
      frSentence: "Les ressources sont <span class=\"verb-red\">limitées</span>.",
      ruSentence: "Ресурсы ограничены.",
    },
  },
];