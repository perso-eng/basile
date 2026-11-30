/* Données du site de Basile · mises à jour chaque jour à 15h par Claude.
   Une entrée par jour de cours (date AAAA-MM-JJ).
   etat : "ok" (cours lus) ou "attente" (pas encore lus ou lecture impossible). */
const EMPLOI_DU_TEMPS = {
  1: ["Espagnol", "Français", "Anglais", "SVT"],
  2: ["Français", "Physique-chimie", "Espagnol", "Maths"],
  3: [],
  4: ["Histoire-géo-EMC", "Maths", "Français"],
  5: ["SVT", "Maths", "Français", "Histoire-géo-EMC", "Physique-chimie"]
};

const JOURS = {
 "2026-11-23": {
  "etat": "ok",
  "matieres": {
   "Espagnol": {
    "sujet": "Unidad 2 · le menu et la paella (livre p. 56)"
   },
   "Français": {
    "sujet": "Grammaire · le groupe verbal",
    "video": {
     "titre": "Les compléments du verbe",
     "url": "https://www.schoolmouv.fr/cours/les-complements-du-verbe/cours-video"
    }
   },
   "Anglais": {
    "sujet": "Chapitre 2 · On the road! (décrire une ville) + correction du DM n° 1"
   },
   "SVT": {
    "sujet": "Chapitre 4 · La nutrition des organes",
    "video": {
     "titre": "Les besoins nutritifs des cellules et l'organisation des organes",
     "url": "https://www.schoolmouv.fr/cours/les-besoins-nutritifs-des-cellules-et-l-oganisation-des-organes-chez-les-etres-vivants/cours-video"
    }
   }
  }
 },
 "2026-11-24": {
  "etat": "ok",
  "matieres": {
   "Français": {
    "sujet": "Chapitre 3 · Des valeurs en confrontation ?"
   },
   "Physique-chimie": {
    "sujet": "Chapitre 5 · Calculer une masse volumique",
    "video": {
     "titre": "La masse volumique",
     "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"
    },
    "seance": 5
   },
   "Espagnol": {
    "sujet": "Unidad 2 · conjuguer ser et estar",
    "video": {"titre": "Ser et estar (leçon écrite)", "url": "https://www.schoolmouv.fr/grammaire-espagnol/ser-et-estar/lecon"}
   },
   "Maths": {
    "sujet": "Chapitre 10 · Proportionnalité + correction du DS n° 1",
    "video": {
     "titre": "La proportionnalité",
     "url": "https://www.schoolmouv.fr/cours/resoudre-des-problemes-de-proportionnalite/cours-video"
    }
   }
  }
 },
 "2026-11-26": {
  "etat": "ok",
  "matieres": {
   "Histoire-géo-EMC": {
    "sujet": "La Révolution française et l'Empire",
    "video": {
     "titre": "La Révolution française, de 1789 à 1799",
     "url": "https://www.schoolmouv.fr/cours/les-temps-forts-de-la-revolution-de-1789-a-1799/cours-video"
    }
   },
   "Maths": {
    "sujet": "Chapitre 10 · Agrandissement et réduction",
    "video": {
     "titre": "Agrandissement et réduction d'une figure",
     "url": "https://www.schoolmouv.fr/cours/etudier-l-effet-d-un-agrandissement-et-d-une-reduction/cours-video"
    }
   },
   "Français": {
    "sujet": "Chapitre 3 · Des valeurs en confrontation ?"
   }
  }
 },
 "2026-11-27": {
  "etat": "ok",
  "matieres": {
   "SVT": {
    "sujet": "Chapitre 4 · La nutrition des organes",
    "video": {
     "titre": "Les besoins nutritifs des cellules et l'organisation des organes",
     "url": "https://www.schoolmouv.fr/cours/les-besoins-nutritifs-des-cellules-et-l-oganisation-des-organes-chez-les-etres-vivants/cours-video"
    }
   },
   "Maths": {
    "sujet": "Chapitre 10 · Agrandissement et réduction, puis chapitre 3 · Multiplier deux fractions",
    "videos": [
     {"titre": "Agrandissement et réduction d'une figure géométrique", "url": "https://www.schoolmouv.fr/cours/etudier-l-effet-d-un-agrandissement-et-d-une-reduction/cours-video"},
     {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"}
    ],
    "exos": [{
     "id": "m76",
     "video": {"titre": "Agrandissement et réduction d'une figure géométrique", "url": "https://www.schoolmouv.fr/cours/etudier-l-effet-d-un-agrandissement-et-d-une-reduction/cours-video"},
     "titre": "Exercice 76 · chapitre 10",
     "enonce": "On considère les trois figures suivantes.<ul><li>Figure 1 : un carré de côté 5 cm.</li><li>Figure 2 : un rectangle de longueur 8 cm et de largeur 4 cm.</li><li>Figure 3 : un disque de rayon 6 cm.</li></ul>",
     "aide": "Au tableau, la prof a écrit :<br>Aire (carré) = côté × côté<br>Aire (rectangle) = longueur × largeur<br>Aire (disque) = π × rayon²",
     "questions": [
      {"q": "1. Pour chacune de ces figures, calculer les nouvelles dimensions après un agrandissement de rapport 1,3.",
       "cases": ["Figure 1 · nouveau côté", "Figure 2 · nouvelle longueur", "Figure 2 · nouvelle largeur", "Figure 3 · nouveau rayon"]},
      {"q": "2. Calculer de deux façons différentes l'aire de la nouvelle figure après un agrandissement de rapport 1,3 (arrondir au dixième près si nécessaire).",
       "cases": ["Figure 1 · 1re façon", "Figure 1 · 2e façon", "Figure 2 · 1re façon", "Figure 2 · 2e façon", "Figure 3 · 1re façon", "Figure 3 · 2e façon"]}
     ]
    }]
   },
   "Français": {
    "sujet": "Grammaire · la voix passive et le complément d'agent",
    "video": {
     "titre": "Voix active et passive (le cours)",
     "url": "https://www.schoolmouv.fr/cours/voix-active-et-passive/"
    }
   },
   "Histoire-géo-EMC": {
    "sujet": "La Révolution française et l'Empire",
    "video": {
     "titre": "La Révolution française, de 1789 à 1799",
     "url": "https://www.schoolmouv.fr/cours/les-temps-forts-de-la-revolution-de-1789-a-1799/cours-video"
    }
   },
   "Physique-chimie": {
    "sujet": "Chapitre 5 · La masse volumique (m = ρ × V) + révision du chapitre 4",
    "video": {
     "titre": "La masse volumique",
     "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"
    },
    "seance": 5
   }
  }
 },
 "2026-11-30": {
 "etat": "ok",
 "matieres": {
  "Français": {
   "sujet": "Conjugaison · les temps, les modes et les voix (livre p. 304-305)",
   "video": {
    "titre": "Distinguer temps et modes",
    "url": "https://www.schoolmouv.fr/cours/les-modes-verbaux/"
   },
   "exos": [
    {
     "id": "f3p305",
     "video": {
      "titre": "Distinguer temps et modes",
      "url": "https://www.schoolmouv.fr/cours/les-modes-verbaux/"
     },
     "titre": "Exercice 3 p. 305 · Les temps, les modes et les voix",
     "enonce": "Complétez les phrases suivantes à l'aide de la leçon.",
     "aide": "Pour m'aider : la leçon p. 304.<br><b>Modes personnels</b> (le verbe varie selon la personne) : indicatif, subjonctif, impératif.<br><b>Modes impersonnels</b> (le verbe ne varie pas selon la personne) : infinitif, participe.<br><b>Indicatif</b> · simples : présent, imparfait, passé simple, futur simple, cond. présent · composés : passé composé, plus-que-parfait, passé antérieur, futur antérieur, cond. passé.<br><b>Subjonctif</b> · présent, imparfait, passé, plus-que-parfait.<br><b>Impératif, infinitif, participe</b> · présent, passé.<br><b>Mode indicatif</b> (manger) : je mange → j'ai mangé · je mangerai → j'aurai mangé · je mangeais → j'avais mangé · je mangeai → j'eus mangé.<br><b>Voix</b> · active : le sujet fait l'action · passive : le sujet subit l'action · pronominale : le sujet fait et subit l'action.",
     "questions": [
      {
       "q": "1. Quand on analyse un verbe, on précise son ……, son …… et sa ……",
       "cases": [
        "Mot n° 1",
        "Mot n° 2",
        "Mot n° 3"
       ]
      },
      {
       "q": "2. Aux modes ……, la forme du verbe est la même quelle que soit la personne.",
       "cases": [
        "Ma réponse"
       ]
      },
      {
       "q": "3. Parmi les formes verbales suivantes, celles qui sont conjuguées à un mode personnel sont : ……. a) Elle a dessiné. b) Que nous dessinions. c) Dessinant. d) Dessine. e) Avoir dessiné.",
       "cases": [
        "Ma réponse"
       ]
      },
      {
       "q": "4. Le mode …… comporte dix temps et le mode …… comporte quatre temps.",
       "cases": [
        "Mot n° 1",
        "Mot n° 2"
       ]
      },
      {
       "q": "5. Les modes impératif, …… et …… ont deux temps : le …… (temps simple) et le passé (temps ……).",
       "cases": [
        "Mot n° 1",
        "Mot n° 2",
        "Mot n° 3",
        "Mot n° 4"
       ]
      },
      {
       "q": "6. Les cinq temps simples de l'indicatif sont ……",
       "cases": [
        "Ma réponse"
       ]
      },
      {
       "q": "7. Un temps composé (ex. : a pris) comporte deux éléments : l' …… et le ……",
       "cases": [
        "Mot n° 1",
        "Mot n° 2"
       ]
      },
      {
       "q": "8. Pour conjuguer au passé composé, je mets l'auxiliaire au …… ; pour conjuguer au passé antérieur, je mets l'auxiliaire au ……",
       "cases": [
        "Mot n° 1",
        "Mot n° 2"
       ]
      },
      {
       "q": "9. Pour conjuguer à l'infinitif passé, je mets l'auxiliaire à ……",
       "cases": [
        "Ma réponse"
       ]
      },
      {
       "q": "10. La souris est mangée par le chat. Dans cette phrase, le verbe est conjugué à la voix …… et au …… (temps).",
       "cases": [
        "Mot n° 1",
        "Mot n° 2"
       ]
      }
     ]
    }
   ]
  }
 }
}
};
