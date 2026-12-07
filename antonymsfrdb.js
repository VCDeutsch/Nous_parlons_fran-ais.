// База противоположных французских глаголов (Verbes opposés)
// Формат: level (A1, A2, B1, B2), front (первый глагол) <-> back (противоположный глагол)
// В frSentence глаголы выделены тегом <span class="verb-red">...</span>

const antonymsFrDatabase = [
  {
    level: "A1",
    front: {
      fr: "venir",
      ru: "приходить",
      frSentence: "Je <span class=\"verb-red\">viens</span> à la maison.",
      ruSentence: "Я прихожу домой."
    },
    back: {
      fr: "partir",
      ru: "уходить / уезжать",
      frSentence: "Je <span class=\"verb-red\">pars</span> de la maison.",
      ruSentence: "Я ухожу из дома."
    }
  },
  {
    level: "A1",
    front: {
      fr: "donner",
      ru: "давать",
      frSentence: "Je te <span class=\"verb-red\">donne</span> le livre.",
      ruSentence: "Я даю тебе книгу."
    },
    back: {
      fr: "prendre",
      ru: "брать",
      frSentence: "Je <span class=\"verb-red\">prends</span> le livre.",
      ruSentence: "Я беру книгу."
    }
  },
  {
    level: "A1",
    front: {
      fr: "ouvrir",
      ru: "открывать",
      frSentence: "J'<span class=\"verb-red\">ouvre</span> la porte.",
      ruSentence: "Я открываю дверь."
    },
    back: {
      fr: "fermer",
      ru: "закрывать",
      frSentence: "Je <span class=\"verb-red\">ferme</span> la porte.",
      ruSentence: "Я закрываю дверь."
    }
  },
  {
    level: "A1",
    front: {
      fr: "commencer",
      ru: "начинать",
      frSentence: "Nous <span class=\"verb-red\">commençons</span> le cours.",
      ruSentence: "Мы начинаем урок."
    },
    back: {
      fr: "finir",
      ru: "заканчивать",
      frSentence: "Nous <span class=\"verb-red\">finissons</span> le cours.",
      ruSentence: "Мы заканчиваем урок."
    }
  },
  {
    level: "A1",
    front: {
      fr: "acheter",
      ru: "покупать",
      frSentence: "J'<span class=\"verb-red\">achète</span> un vélo.",
      ruSentence: "Я покупаю велосипед."
    },
    back: {
      fr: "vendre",
      ru: "продавать",
      frSentence: "Je <span class=\"verb-red\">vends</span> mon vélo.",
      ruSentence: "Я продаю свой велосипед."
    }
  },
  {
    level: "A1",
    front: {
      fr: "aimer",
      ru: "любить / нравиться",
      frSentence: "J'<span class=\"verb-red\">aime</span> ce film.",
      ruSentence: "Мне нравится этот фильм."
    },
    back: {
      fr: "détester",
      ru: "ненавидеть",
      frSentence: "Je <span class=\"verb-red\">déteste</span> ce film.",
      ruSentence: "Я ненавижу этот фильм."
    }
  },
  {
    level: "A1",
    front: {
      fr: "arriver",
      ru: "прибывать / приезжать",
      frSentence: "Le train <span class=\"verb-red\">arrive</span> à l'heure.",
      ruSentence: "Поезд прибывает вовремя."
    },
    back: {
      fr: "partir",
      ru: "отправляться / уезжать",
      frSentence: "Le train <span class=\"verb-red\">part</span> maintenant.",
      ruSentence: "Поезд отправляется сейчас."
    }
  },
  {
    level: "A1",
    front: {
      fr: "monter",
      ru: "подниматься",
      frSentence: "Je <span class=\"verb-red\">monte</span> l'escalier.",
      ruSentence: "Я поднимаюсь по лестнице."
    },
    back: {
      fr: "descendre",
      ru: "спускаться",
      frSentence: "Je <span class=\"verb-red\">descends</span> l'escalier.",
      ruSentence: "Я спускаюсь по лестнице."
    }
  },
  {
    level: "A1",
    front: {
      fr: "entrer",
      ru: "входить",
      frSentence: "J'<span class=\"verb-red\">entre</span> dans la pièce.",
      ruSentence: "Я вхожу в комнату."
    },
    back: {
      fr: "sortir",
      ru: "выходить",
      frSentence: "Je <span class=\"verb-red\">sors</span> de la pièce.",
      ruSentence: "Я выхожу из комнаты."
    }
  },
  {
    level: "A1",
    front: {
      fr: "gagner",
      ru: "выигрывать",
      frSentence: "Nous <span class=\"verb-red\">gagnons</span> le match.",
      ruSentence: "Мы выигрываем матч."
    },
    back: {
      fr: "perdre",
      ru: "проигрывать / терять",
      frSentence: "Nous <span class=\"verb-red\">perdons</span> le match.",
      ruSentence: "Мы проигрываем матч."
    }
  },
  {
    level: "A2",
    front: {
      fr: "allumer",
      ru: "включать (свет/прибор)",
      frSentence: "J'<span class=\"verb-red\">allume</span> la lumière.",
      ruSentence: "Я включаю свет."
    },
    back: {
      fr: "éteindre",
      ru: "выключать",
      frSentence: "J'<span class=\"verb-red\">éteins</span> la lumière.",
      ruSentence: "Я выключаю свет."
    }
  },
  {
    level: "A2",
    front: {
      fr: "s'asseoir",
      ru: "садиться",
      frSentence: "Je m'<span class=\"verb-red\">assieds</span> sur la chaise.",
      ruSentence: "Я сажусь на стул."
    },
    back: {
      fr: "se lever",
      ru: "вставать",
      frSentence: "Je me <span class=\"verb-red\">lève</span> tôt.",
      ruSentence: "Я встаю рано."
    }
  },
  {
    level: "A2",
    front: {
      fr: "s'endormir",
      ru: "засыпать",
      frSentence: "Le bébé <span class=\"verb-red\">s'endort</span> vite.",
      ruSentence: "Малыш быстро засыпает."
    },
    back: {
      fr: "se réveiller",
      ru: "просыпаться",
      frSentence: "Le bébé se <span class=\"verb-red\">réveille</span>.",
      ruSentence: "Малыш просыпается."
    }
  },
  {
    level: "A2",
    front: {
      fr: "s'habiller",
      ru: "одеваться",
      frSentence: "Je m'<span class=\"verb-red\">habille</span> chaudement.",
      ruSentence: "Я одеваюсь тепло."
    },
    back: {
      fr: "se déshabiller",
      ru: "раздеваться",
      frSentence: "Je me <span class=\"verb-red\">déshabille</span> avant de dormir.",
      ruSentence: "Я раздеваюсь перед сном."
    }
  },
  {
    level: "A2",
    front: {
      fr: "remplir",
      ru: "наполнять",
      frSentence: "Je <span class=\"verb-red\">remplis</span> la bouteille.",
      ruSentence: "Я наполняю бутылку."
    },
    back: {
      fr: "vider",
      ru: "опустошать / выливать",
      frSentence: "Je <span class=\"verb-red\">vide</span> la bouteille.",
      ruSentence: "Я опустошаю бутылку."
    }
  },
  {
    level: "A2",
    front: {
      fr: "économiser",
      ru: "копить / экономить",
      frSentence: "J'<span class=\"verb-red\">économise</span> de l'argent.",
      ruSentence: "Я коплю деньги."
    },
    back: {
      fr: "dépenser",
      ru: "тратить",
      frSentence: "Je <span class=\"verb-red\">dépense</span> de l'argent.",
      ruSentence: "Я трачу деньги."
    }
  },
  {
    level: "A2",
    front: {
      fr: "oublier",
      ru: "забывать",
      frSentence: "J'<span class=\"verb-red\">oublie</span> souvent les clés.",
      ruSentence: "Я часто забываю ключи."
    },
    back: {
      fr: "se souvenir",
      ru: "вспоминать / помнить",
      frSentence: "Je me <span class=\"verb-red\">souviens</span> de son nom.",
      ruSentence: "Я помню его имя."
    }
  },
  {
    level: "A2",
    front: {
      fr: "accepter",
      ru: "принимать / соглашаться",
      frSentence: "J'<span class=\"verb-red\">accepte</span> ton invitation.",
      ruSentence: "Я принимаю твоё приглашение."
    },
    back: {
      fr: "refuser",
      ru: "отказываться / отклонять",
      frSentence: "Je <span class=\"verb-red\">refuse</span> cette offre.",
      ruSentence: "Я отклоняю это предложение."
    }
  },
  {
    level: "A2",
    front: {
      fr: "pousser",
      ru: "толкать",
      frSentence: "Je <span class=\"verb-red\">pousse</span> la porte.",
      ruSentence: "Я толкаю дверь."
    },
    back: {
      fr: "tirer",
      ru: "тянуть",
      frSentence: "Je <span class=\"verb-red\">tire</span> la porte.",
      ruSentence: "Я тяну дверь."
    }
  },
  {
    level: "B1",
    front: {
      fr: "construire",
      ru: "строить",
      frSentence: "Ils <span class=\"verb-red\">construisent</span> une maison.",
      ruSentence: "Они строят дом."
    },
    back: {
      fr: "détruire",
      ru: "разрушать",
      frSentence: "La tempête a <span class=\"verb-red\">détruit</span> le toit.",
      ruSentence: "Буря разрушила крышу."
    }
  },
  {
    level: "B1",
    front: {
      fr: "augmenter",
      ru: "увеличивать / повышать",
      frSentence: "Les prix <span class=\"verb-red\">augmentent</span>.",
      ruSentence: "Цены растут."
    },
    back: {
      fr: "diminuer",
      ru: "уменьшать / снижать",
      frSentence: "Les prix <span class=\"verb-red\">diminuent</span>.",
      ruSentence: "Цены снижаются."
    }
  },
  {
    level: "B1",
    front: {
      fr: "améliorer",
      ru: "улучшать",
      frSentence: "La pratique <span class=\"verb-red\">améliore</span> le français.",
      ruSentence: "Практика улучшает французский."
    },
    back: {
      fr: "aggraver",
      ru: "ухудшать / усугублять",
      frSentence: "Le retard <span class=\"verb-red\">aggrave</span> la situation.",
      ruSentence: "Опоздание ухудшает ситуацию."
    }
  },
  {
    level: "B1",
    front: {
      fr: "accélérer",
      ru: "ускорять",
      frSentence: "Le conducteur <span class=\"verb-red\">accélère</span>.",
      ruSentence: "Водитель ускоряется."
    },
    back: {
      fr: "ralentir",
      ru: "замедлять",
      frSentence: "Le conducteur <span class=\"verb-red\">ralentit</span>.",
      ruSentence: "Водитель замедляется."
    }
  },
  {
    level: "B2",
    front: {
      fr: "approuver",
      ru: "одобрять",
      frSentence: "Le comité <span class=\"verb-red\">approuve</span> le projet.",
      ruSentence: "Комитет одобряет проект."
    },
    back: {
      fr: "désapprouver",
      ru: "не одобрять / осуждать",
      frSentence: "Le public <span class=\"verb-red\">désapprouve</span> cette décision.",
      ruSentence: "Публика не одобряет это решение."
    }
  },
  {
    level: "B2",
    front: {
      fr: "élargir",
      ru: "расширять",
      frSentence: "La ville va <span class=\"verb-red\">élargir</span> la rue.",
      ruSentence: "Город расширит улицу."
    },
    back: {
      fr: "rétrécir",
      ru: "сужать",
      frSentence: "Le passage <span class=\"verb-red\">rétrécit</span> ici.",
      ruSentence: "Проход здесь сужается."
    }
  }
];