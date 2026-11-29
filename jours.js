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
 }
};
