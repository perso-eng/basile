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
  "Espagnol": {
   "sujet": "Unidad 3 · A lo cubano · Paso 1 « Rutinas » : le courriel de Luis (livre p. 66 à 68)"
  },
  "Anglais": {
   "sujet": "Chapitre 3 · The Food Truck Project : décrire la « Manhattan and Brooklyn Food Map » (goûts et textures) + past simple ou present perfect (for, since, how long)",
   "videos": [
    {"titre": "Le present perfect", "url": "https://www.schoolmouv.fr/cours/present-perfect-anglais/cours-video"}
   ]
  },
  "SVT": {
   "sujet": "Chapitre 4 · Comment sont approvisionnés les organes des végétaux ? (activité 3)",
   "videos": [
    {"titre": "Nutrition et organisation des plantes", "url": "https://www.schoolmouv.fr/cours/nutrition-et-organisation-des-plantes/cours-video"}
   ]
  },
  "Français": {
   "sujet": "Conjugaison · les temps, les modes et les voix (livre p. 304-305)",
   "video": {
    "titre": "La valeur des temps",
    "url": "https://www.schoolmouv.fr/cours/la-valeur-des-temps-/cours-video"
   },
   "exos": [
    {
     "id": "f3p305",
     "video": {
      "titre": "La valeur des temps",
      "url": "https://www.schoolmouv.fr/cours/la-valeur-des-temps-/cours-video"
     },
     "titre": "Exercice 3 p. 305 · Les temps, les modes et les voix",
     "enonce": "Complétez les phrases suivantes à l'aide de la leçon.",
     "aide": "<p style=\"margin:0 0 6px\"><b>Pour m'aider :</b> la leçon p. 304.</p><p style=\"margin:10px 0 4px;font-size:18px\"><b>1️⃣ Les modes</b></p><table style=\"width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:16px\"><tr><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Modes personnels<br><small>le verbe change avec la personne</small></th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Modes impersonnels<br><small>le verbe ne change pas</small></th></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">• indicatif<br>• subjonctif<br>• impératif</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">• infinitif<br>• participe</td></tr></table><p style=\"margin:10px 0 4px;font-size:18px\"><b>2️⃣ Les temps de l'indicatif (manger)</b></p><table style=\"width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:16px\"><tr><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Temps simples<br><small>1 mot</small></th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Temps composés<br><small>2 mots</small></th></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">présent · je mange</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé composé · j'ai mangé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">imparfait · je mangeais</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">plus-que-parfait · j'avais mangé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé simple · je mangeai</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé antérieur · j'eus mangé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">futur simple · je mangerai</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">futur antérieur · j'aurai mangé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">conditionnel présent</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">conditionnel passé</td></tr></table><p style=\"margin:10px 0 4px;font-size:18px\"><b>3️⃣ Les temps des autres modes</b></p><table style=\"width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:16px\"><tr><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Mode</th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Temps simples</th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">Temps composés</th></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">subjonctif</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">présent · imparfait</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé · plus-que-parfait</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">impératif</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">présent</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">infinitif</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">présent</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé</td></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">participe</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">présent</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">passé</td></tr></table><p style=\"margin:10px 0 4px;font-size:18px\"><b>4️⃣ Les voix</b></p><table style=\"width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:16px\"><tr><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">active</th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">passive</th><th style=\"border:1px solid #9bb;padding:6px 8px;background:#cfe3ff;text-align:left\">pronominale</th></tr><tr><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">le sujet fait l'action</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">le sujet subit l'action</td><td style=\"border:1px solid #9bb;padding:6px 8px;vertical-align:top\">le sujet fait et subit l'action</td></tr></table>",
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
 },
 "2026-12-01": {
  "etat": "ok",
  "matieres": {
   "Français": {
    "sujet": "Chapitre 4 · Le Cid entre amour, honneur et devoir ? (Corneille) : découvrir une pièce de théâtre du XVIIe siècle + conjugaison (les temps, les modes et les voix)",
    "videos": [
     {
      "titre": "La tragi-comédie au XVIIe siècle : Le Cid, Corneille",
      "url": "https://www.schoolmouv.fr/cours/la-tragi-comedie-au-xviie-siecle-le-cid-corneille/cours-video"
     }
    ]
   },
   "Physique-chimie": {
    "sujet": "Chapitre 5 · La masse volumique : convertir (1 L = 1 dm³) et calculer une masse (m = ρ × V) · correction des exercices 13 et 17",
    "videos": [
     {
      "titre": "La masse volumique",
      "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"
     }
    ],
    "seance": 5,
    "exos": [
     {
      "id": "pc21",
      "video": {
       "titre": "La masse volumique",
       "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"
      },
      "titre": "Exercice 21 · Un anneau en or (pour le vendredi 4 décembre)",
      "enonce": "Déterminer la masse d'un objet.<br>Une bague est constituée d'un anneau d'or d'un volume de 0,24 cm³ et d'une pierre précieuse de 0,20 g. L'or utilisé en bijouterie possède une masse volumique de 16 500 g/L. Sarah veut trouver la masse totale de sa bague et de l'anneau seul.",
      "aide": "Au tableau, la prof a écrit :<br>m = ρ × V<br>1 L = 1 dm³<br>1 L = 10 dL",
      "questions": [
       {
        "q": "1. Convertis le volume de l'anneau en mL.",
        "cases": [
         "Ma réponse"
        ]
       },
       {
        "q": "2. Convertis la masse volumique de l'or en g/mL.",
        "cases": [
         "Ma réponse"
        ]
       },
       {
        "q": "3. Calcule la masse de l'anneau seul.",
        "cases": [
         "Mon calcul",
         "Ma réponse"
        ]
       },
       {
        "q": "4. Calcule la masse totale de la bague.",
        "cases": [
         "Mon calcul",
         "Ma réponse"
        ]
       },
       {
        "q": "5. Calcule le pourcentage de la masse totale que représente l'anneau vis-à-vis de la bague.",
        "cases": [
         "Mon calcul",
         "Ma réponse"
        ]
       }
      ]
     }
    ]
   },
   "Espagnol": {
    "sujet": "Unidad 3 · A lo cubano · Paso 1 « Rutinas » : le courriel de Luis (livre p. 68) · obligation personnelle (tener que + infinitif), verbes réfléchis, futur immédiat (ir a + infinitif)",
    "videos": [
     {
      "titre": "L'obligation (leçon écrite)",
      "url": "https://www.schoolmouv.fr/grammaire-espagnol/l-obligation-en-espagnol/lecon"
     },
     {
      "titre": "Les verbes pronominaux (leçon écrite)",
      "url": "https://www.schoolmouv.fr/grammaire-espagnol/les-verbes-pronominaux-en-espagnol/lecon"
     }
    ]
   },
   "Maths": {
    "sujet": "Chapitre 3 · Multiplication et division de nombres rationnels · § 1 Multiplier deux fractions (correction des exercices 27 et 28)",
    "videos": [
     {
      "titre": "Multiplier et diviser les nombres rationnels",
      "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"
     }
    ],
    "exos": [
     {
      "id": "m28",
      "video": {
       "titre": "Multiplier et diviser les nombres rationnels",
       "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"
      },
      "titre": "Exercice 28 p. 66 · n° 2 et 6",
      "enonce": "Calculer, en simplifiant au maximum.",
      "aide": "Au tableau, la prof a écrit :<br>E = 9/4 × 7/18 = (9 × 7)/(4 × 18) = (9 × 7)/(4 × 2 × 9) = 7/8<br>H = −4/3 × 6/−8 = (−4 × 6)/(3 × (−8)) = −24/−24 = 1",
      "questions": [
       {
        "q": "2. F = 2/9 × 5/8",
        "cases": [
         "F ="
        ]
       },
       {
        "q": "6. K = −9/2 × (−6)",
        "cases": [
         "K ="
        ]
       }
      ]
     },
     {
      "id": "m3c",
      "video": {
       "titre": "Multiplier et diviser les nombres rationnels",
       "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"
      },
      "titre": "Exercice 3 (Cal.1 – Cal.4) · n° 1 et 2",
      "enonce": "Compléter les égalités suivantes.",
      "questions": [
       {
        "q": "1. 26/77 × 55/39 = (…… × 2 × 11 × ……) / (7 × …… × 13 × ……) = ……",
        "cases": [
         "En haut : 1er nombre qui manque",
         "En haut : 2e nombre qui manque",
         "En bas : 1er nombre qui manque",
         "En bas : 2e nombre qui manque",
         "Résultat"
        ]
       },
       {
        "q": "2. −20/15 × 25/28 = (4 × …… × 5 × ……) / (3 × …… × 7 × ……) = ……",
        "cases": [
         "En haut : 1er nombre qui manque",
         "En haut : 2e nombre qui manque",
         "En bas : 1er nombre qui manque",
         "En bas : 2e nombre qui manque",
         "Résultat"
        ]
       }
      ]
     }
    ]
   }
  }
 },
 "2026-12-03": {
  "etat": "ok",
  "matieres": {
   "Histoire-géo-EMC": {
    "sujet": "Chapitre 3 · La Révolution française et l'Empire : schéma de révision, puis le Consulat et l'Empire (Napoléon) et la France qui domine l'Europe",
    "videos": [
     {"titre": "Napoléon, de la Révolution à l'Empire : 1799-1815", "url": "https://www.schoolmouv.fr/cours/napoleon-de-la-revolution-a-l-empire-1799-1815/cours-video"}
    ]
   },
   "Maths": {
    "sujet": "Chapitre 3 · Multiplier deux fractions en simplifiant au maximum (correction des exercices 28 et 3) · prendre une fraction d'une quantité (une fraction d'une fraction)",
    "videos": [
     {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
     {"titre": "Prendre une fraction d'un nombre", "url": "https://www.schoolmouv.fr/cours/prendre-une-fraction-d-un-nombre/cours-video"}
    ],
    "exos": [
     {
      "id": "m4c",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 4 (Cal.1 – Cal.4) · n° 2, 3 et 4",
      "enonce": "Calculer en simplifiant au maximum.",
      "aide": "Au tableau, la prof a fait le n° 1 :<br>I = 40/12 × 18/45<br>I = (4 × 10 × 9 × 2)/(3 × 4 × 9 × 5)<br>I = (2 × 5 × 2)/(3 × 5)<br>I = 4/3",
      "questions": [
       {"q": "2. J = −28/15 × 25/63", "cases": ["J ="]},
       {"q": "3. K = −81/56 × 49/−36", "cases": ["K ="]},
       {"q": "4. L = −24 × −15/18", "cases": ["L ="]}
      ]
     }
    ]
   },
   "Français": {
    "sujet": "Chapitre 4 · Le Cid entre amour, honneur et devoir ? · Texte 2 « Le dilemme cornélien » (acte I, scène 5 : Don Diègue, Don Rodrigue)",
    "videos": [
     {"titre": "La tragi-comédie au XVIIe siècle : Le Cid, Corneille", "url": "https://www.schoolmouv.fr/cours/la-tragi-comedie-au-xviie-siecle-le-cid-corneille/cours-video"}
    ]
   }
  }
 },
 "2026-12-04": {
  "etat": "ok",
  "matieres": {
   "SVT": {
    "sujet": "Chapitre 4 · La nutrition des organes (suite) + correction du DM n° 1 de SVT",
    "videos": [
     {"titre": "Les besoins nutritifs des cellules et l'organisation des organes", "url": "https://www.schoolmouv.fr/cours/les-besoins-nutritifs-des-cellules-et-l-oganisation-des-organes-chez-les-etres-vivants/cours-video"}
    ]
   },
   "Maths": {
    "sujet": "Chapitre 3 · Multiplier deux fractions en simplifiant (correction de l'exercice 4) · prendre une fraction d'une quantité (correction de l'exercice 5 et du n° 1 de l'exercice 31)",
    "videos": [{"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"}, {"titre": "Prendre une fraction d'un nombre", "url": "https://www.schoolmouv.fr/cours/prendre-une-fraction-d-un-nombre/cours-video"}],
    "exos": [
     {
      "id": "m4d",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 4 (Cal.1 – Cal.4) · n° 5 et 6",
      "enonce": "Calculer en simplifiant au maximum.",
      "aide": "Au tableau, la prof a corrigé le n° 4 :<br>L = −24 × −15/18<br>L = (−24 × (−15))/(1 × 18) = (24 × 15)/18<br>L = (6 × 4 × 3 × 5)/(6 × 3)<br>L = 20",
      "questions": [
       {"q": "5. M = 36/99 × 22", "cases": ["M ="]},
       {"q": "6. N = −52/10 × 50/−78", "cases": ["N ="]}
      ]
     },
     {
      "id": "m31",
      "video": {"titre": "Prendre une fraction d'un nombre", "url": "https://www.schoolmouv.fr/cours/prendre-une-fraction-d-un-nombre/cours-video"},
      "titre": "Exercice 31 · n° 2, 3 et 4",
      "enonce": "Calculer les proportions suivantes.",
      "aide": "Au tableau, la prof a fait le n° 1 (le tiers de 270 g) :<br>1/3 × 270 = 270/3 = (27 × 10)/3 = (3 × 9 × 10)/3 = 9 × 10 = 90<br>Le tiers de 270 g est 90 g.",
      "questions": [
       {"q": "2. Le quart de 2/5.", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "3. Les cinq sixièmes de 9/8.", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "4. Les 3/7 du double d'un tiers.", "cases": ["Mon calcul", "Ma réponse"]}
      ]
     }
    ]
   },
   "Français": {
    "sujet": "Conjugaison + dictée"
   },
   "Histoire-géo-EMC": {
    "sujet": "Correction du DM n° 1 d'histoire-géo, puis chapitre 3 · La Révolution française et l'Empire (suite)",
    "videos": [
     {"titre": "Napoléon, de la Révolution à l'Empire : 1799-1815", "url": "https://www.schoolmouv.fr/cours/napoleon-de-la-revolution-a-l-empire-1799-1815/cours-video"}
    ]
   },
   "Physique-chimie": {
    "sujet": "Chapitre 5 · Introduction à la masse volumique · correction des exercices 21, 23 (la couronne du roi Hiéron) et 24 (un sirop bien sucré)",
    "videos": [{"titre": "La masse volumique", "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"}],
    "exos": [
     {
      "id": "pc29",
      "video": {"titre": "La masse volumique", "url": "https://www.schoolmouv.fr/cours/la-masse-volumique/cours-video"},
      "titre": "Exercice 29 · Dorure à la feuille (pour le mardi 8 décembre)",
      "enonce": "La technique de dorure « à la feuille » permet de décorer de nombreux objets (cadres, statues, toitures, etc.).<br>On utilise pour cela des feuilles d'or carrées d'une très faible épaisseur. Considérons une feuille d'or carrée de côté a = 85 mm et d'épaisseur e = 0,2 µm (1 µm = 0,001 mm).<br>La masse volumique de l'or est ρ<sub>or</sub> = 19,3 g/cm³.",
      "aide": "Au tableau, la prof a dessiné la feuille d'or comme un pavé (côté a, côté a, épaisseur e) et a calculé V = côté × côté × épaisseur, en mm³.<br>Formule du cours : m = ρ × V",
      "questions": [
       {"q": "1. Calcule le volume de cette feuille d'or en mm³.", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "2. Pour dorer le dôme de l'église des Invalides à Paris, il a fallu 800 cm³ d'or. Quelle masse cela représente-t-il ?", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "3. Combien de feuilles d'or cela représente-t-il ?", "cases": ["Mon calcul", "Ma réponse"]}
      ]
     }
    ]
   }
  }
 },
 "2026-12-18": {
  "etat": "attente",
  "matieres": {}
 },
 "2026-12-17": {
  "etat": "ok",
  "matieres": {
   "Histoire-géo-EMC": {
    "sujet": "Géographie · Chapitre 11 · Un monde de migrants (suite) : des migrants connectés, les transferts d'argent des migrants vers leur pays d'origine",
    "videos": [{"titre": "Un monde de migrants", "url": "https://www.schoolmouv.fr/cours/un-monde-de-migrants/cours-video"}]
   },
   "Maths": {
    "sujet": "10h · Chapitre 3 · Correction des exercices 45, 55 (l'addition au restaurant) et 78 (la forêt) · 12h · Nouveau chapitre 11 · Théorème de Thalès : rappels de proportionnalité (tableaux de proportionnalité, quatrième proportionnelle, exercice 5 : déterminer la valeur de x)",
    "videos": [
     {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
     {"titre": "Le théorème de Thalès", "url": "https://www.schoolmouv.fr/cours/le-theoreme-de-thales/cours-video"}
    ]
   },
   "Français": {
    "sujet": "Grammaire · La concordance des temps · La cohérence du texte : reprises nominales et pronominales"
   }
  }
 },
 "2026-12-15": {
  "etat": "ok",
  "matieres": {
   "Français": {
    "sujet": "Chapitre 4 · Le Cid · Texte et image 5 « Le dénouement » (Rodrigue devant Chimène et le roi, vers 1781 à 1808)",
    "videos": [{"titre": "La tragi-comédie au XVIIe siècle : Le Cid (Corneille)", "url": "https://www.schoolmouv.fr/cours/la-tragi-comedie-au-xviie-siecle-le-cid-corneille/cours-video"}]
   },
   "Physique-chimie": {
    "sujet": "Chapitre 6 · Calcul d'une vitesse moyenne v = d / t : correction de l'activité 4 (m/s et km/h, × 3,6 et ÷ 3,6) + bilan du chapitre + exercices corrigés en classe (porte-avion, dans un train, abysses, escargot)",
    "videos": [{"titre": "Les mouvements", "url": "https://www.schoolmouv.fr/cours/les-mouvements/cours-video"}]
   },
   "Espagnol": {
    "sujet": "Vocabulario de la Navidad (Nochebuena, Navidad, Nochevieja, Año Nuevo, día de Reyes…) + fiche de révisions grammaticales + livre p. 83 « Hinchas de toda la vida » : répondre à la question b"
   },
   "Maths": {
    "sujet": "Cours de 12h pas encore en ligne à 15h : à compléter"
   }
  }
 },
 "2026-12-14": {
  "etat": "ok",
  "matieres": {
   "Espagnol": {
    "sujet": "Unidad 3 · A lo cubano · Paso 2 « ¡Auténtica Cuba! » : le lecteur de tabaquería et les pregoneros habaneros (livre p. 70)"
   },
   "Français": {
    "sujet": "Grammaire · les fonctions liées au nom : épithète, complément du nom, apposition",
    "videos": [
     {"titre": "Les fonctions grammaticales autour du nom", "url": "https://www.schoolmouv.fr/cours/les-fonctions-grammaticales-autour-du-nom/cours-video"}
    ]
   },
   "Anglais": {
    "sujet": "English Grammar Challenge (révision des temps : présent simple, présent en be + -ing, prétérit, present perfect) + Chapitre 3 · The Food Truck Project : « Let's get down to business! »",
    "videos": [
     {"titre": "Le present perfect", "url": "https://www.schoolmouv.fr/cours/present-perfect-anglais/cours-video"}
    ]
   },
   "SVT": {
    "sujet": "Cours de 14h pas encore en ligne à 15h : à compléter"
   }
  }
 },
 "2026-12-11": {
  "etat": "ok",
  "matieres": {
   "SVT": {
    "sujet": "Chapitre 5 · Cellules reproductrices et fécondation : chaque cellule reproductrice a un seul exemplaire de chaque chromosome ; la fécondation rétablit les paires dans la cellule œuf · comment se forment les cellules reproductrices (activité C) · pas de cours de SVT le lundi 14 décembre",
    "videos": [{"titre": "La transmission du patrimoine génétique", "url": "https://www.schoolmouv.fr/cours/la-transmission-du-patrimoine-genetique/cours-video"}]
   },
   "Maths": {
    "sujet": "Chapitre 3 · Correction des exercices 39 (n° 3-4) et 41 · C. Enchaîner des opérations (priorités : parenthèses, puis multiplications et divisions de gauche à droite, puis additions et soustractions) · exercice 45",
    "videos": [{"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"}],
    "exos": [
     {
      "id": "m45",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 45 (n° 2 et 4)",
      "enonce": "Calculer en simplifiant si possible.<br>2. R = 4/7 − 3/7 ÷ 8/3<br>4. T = 3/5 × 3/8 − 1/4 ÷ 5/7",
      "aide": "Au tableau, la prof a écrit (n° 1) :<br>P = (14/3 − 3/9) × (−3)/4 = (14/3 − 1/3) × (−3)/4 = 13/3 × (−3)/4 = (13 × (−3))/(3 × 4) = − 13/4",
      "questions": [
       {"q": "2. R = 4/7 − 3/7 ÷ 8/3", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "4. T = 3/5 × 3/8 − 1/4 ÷ 5/7", "cases": ["Mon calcul", "Ma réponse"]}
      ]
     }
    ]
   },
   "Français": {
    "sujet": "Chapitre 4 · Le Cid (Corneille) + grammaire : rappel des classes grammaticales"
   },
   "Histoire-géo-EMC": {
    "sujet": "Géographie · Chapitre 11 · Un monde de migrants (suite)",
    "videos": [{"titre": "Un monde de migrants", "url": "https://www.schoolmouv.fr/cours/un-monde-de-migrants/cours-video"}]
   },
   "Physique-chimie": {
    "sujet": "Chapitre 6 · Activité 2 : calculer une vitesse (v = d / t) et passer des m/s aux km/h (× 3,6) et des km/h aux m/s (÷ 3,6) · pour mardi 15 décembre : 2 verres, eau, huile, 1 cuillère, 2-3 colorants (colorant alimentaire ou cartouches d'encre)",
    "videos": [{"titre": "Les mouvements", "url": "https://www.schoolmouv.fr/cours/les-mouvements/cours-video"}]
   }
  }
 },
 "2026-12-10": {
  "etat": "ok",
  "matieres": {
   "Histoire-géo-EMC": {
    "sujet": "Géographie · Chapitre 11 · Un monde de migrants (ouverture du chapitre)",
    "videos": [{"titre": "Un monde de migrants", "url": "https://www.schoolmouv.fr/cours/un-monde-de-migrants/cours-video"}]
   },
   "Maths": {
    "sujet": "Chapitre 3 · B. Diviser deux nombres en écriture fractionnaire (diviser, c'est multiplier par l'inverse) · exercices 38, 39 et 41 · puis TP n° 1 Scratch : la notion d'algorithme",
    "videos": [
     {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
     {"titre": "Initiation à la pensée informatique", "url": "https://www.schoolmouv.fr/cours/pensee-informatique-sequences-instructions/cours-video"}
    ],
    "exos": [
     {
      "id": "m39",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 39 (n° 3 et 4)",
      "enonce": "Calculer en simplifiant si possible.<br>3. C = −11/6 ÷ 4/3<br>4. D = −1/4 ÷ 2/−7",
      "aide": "Au tableau, la prof a écrit :<br>A = 7/5 ÷ 9/2 = 7/5 × 2/9 = (7×2)/(5×9) = 14/45<br>B = 4/7 ÷ (−5)/3 = 4/7 × 3/(−5) = (4×3)/(7×(−5)) = 12/(−35) = − 12/35",
      "questions": [
       {"q": "3. C = −11/6 ÷ 4/3", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "4. D = −1/4 ÷ 2/−7", "cases": ["Mon calcul", "Ma réponse"]}
      ]
     }
    ]
   },
   "Français": {
    "sujet": "Grammaire · Rappel : les classes grammaticales (verbe, nom, adjectif, adverbe, déterminant, pronom, conjonction, préposition) · exercices 3 et 4 p. 273"
   }
  }
 },
 "2026-12-08": {
  "etat": "ok",
  "matieres": {
   "Français": {
    "sujet": "Chapitre 4 · Le Cid entre amour, honneur et devoir ? (Pierre Corneille, 1637)"
   },
   "Physique-chimie": {
    "sujet": "Correction de l'exercice 29 (dorure à la feuille) · nouveau chapitre 6 · Repérage de mouvement et mesure de vitesse : activité 1, la relativité du mouvement (Cécile et Julien dans l'ascenseur)",
    "videos": [{"titre": "Les mouvements", "url": "https://www.schoolmouv.fr/cours/les-mouvements/cours-video"}]
   },
   "Espagnol": {
    "sujet": "Unidad 3 · A lo cubano : correction (Luis suele levantarse temprano…) + « Buscando a Carla » (livre p. 71)"
   },
   "Maths": {
    "sujet": "Chapitre 3 · Division de nombres rationnels : A. l'inverse d'un nombre (opposé ≠ inverse) + correction de l'exercice 31",
    "videos": [{"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"}],
    "exos": [
     {
      "id": "m7d",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 7 (Mod.1 – Cal.4)",
      "enonce": "Dans une classe de troisième, les deux tiers des élèves font de l'allemand. Parmi eux, les 3/5 vont participer à un voyage à Berlin.",
      "aide": "Formule du cours : calculer une fraction d'une autre fraction revient à multiplier ces deux fractions entre elles.<br>Le mot « de » indique une multiplication.",
      "questions": [
       {"q": "1. Calculer la proportion des élèves qui font allemand et qui vont aller à Berlin.", "cases": ["Mon calcul", "Ma réponse"]},
       {"q": "2. Sachant qu'il y a 30 élèves dans cette classe, calculer combien d'élèves germaniques vont aller à Berlin.", "cases": ["Mon calcul", "Ma réponse"]}
      ]
     },
     {
      "id": "m60",
      "video": {"titre": "Multiplier et diviser les nombres rationnels", "url": "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video"},
      "titre": "Exercice 60 (Com.1 – Cal.3)",
      "enonce": "Recopier et compléter le tableau suivant.<br>Nombre x : 6/5 · ? · ? · −8/7 · ?<br>Opposé de x : ? · 7 · ? · ? · −8<br>Inverse de x : ? · ? · 9/10 · ? · ?",
      "aide": "Au tableau, la prof a écrit :<br>L'opposé de 2 est −2 : 2 + (−2) = 0<br>L'inverse de 3/5 est 5/3 : 3/5 × 5/3 = 1<br>L'inverse de 4/(−5) est (−5)/4 = − 5/4",
      "questions": [
       {"q": "Colonne 1 (x = 6/5)", "cases": ["Opposé", "Inverse"]},
       {"q": "Colonne 2 (opposé = 7)", "cases": ["x", "Inverse"]},
       {"q": "Colonne 3 (inverse = 9/10)", "cases": ["x", "Opposé"]},
       {"q": "Colonne 4 (x = −8/7)", "cases": ["Opposé", "Inverse"]},
       {"q": "Colonne 5 (opposé = −8)", "cases": ["x", "Inverse"]}
      ]
     }
    ]
   }
  }
 },
 "2026-12-07": {
  "etat": "ok",
  "matieres": {
   "Espagnol": {
    "sujet": "Unidad 3 · A lo cubano · Paso 1 « Rutinas » (suite) : le courriel de Luis (livre p. 66-67)"
   },
   "Français": {
    "sujet": "Conjugaison · le présent de l'indicatif (formation et valeurs) + dictée « Le choix de Rodrigue »",
    "videos": [
     {"titre": "La valeur des temps", "url": "https://www.schoolmouv.fr/cours/la-valeur-des-temps-/cours-video"}
    ]
   },
   "Anglais": {
    "sujet": "Chapitre 3 · The Food Truck Project : « Observe and listen » (la Food Map de New York) + present perfect ou past simple (how long, since, for · ever, never, already · ago, last)",
    "videos": [
     {"titre": "Le present perfect", "url": "https://www.schoolmouv.fr/cours/present-perfect-anglais/cours-video"}
    ]
   },
   "SVT": {
    "sujet": "Chapitre 5 · Qu'est-ce qu'une espèce ? (activité 1 : le caryotype du zèbre de Grévy, livre p. 90)",
    "videos": [
     {"titre": "La diversité des individus au sein d'une espèce", "url": "https://www.schoolmouv.fr/cours/la-diversite-des-individus-au-sein-d-une-espece-et-la-localisation-de-l-information-genetique/cours-video"}
    ]
   }
  }
 }
};
/* Notes de Margaux affichées en haut de l'accueil (retirer la ligne quand c'est fini) */
const NOTES = [
 "Avancer sur le DM de SVT"
];
