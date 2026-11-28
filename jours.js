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
  "2026-11-27": {
    etat: "ok",
    matieres: {
      "SVT": { sujet: "Chapitre 4 · La nutrition des organes" },
      "Maths": {
        sujet: "Chapitre 3 · Multiplier deux fractions",
        video: { titre: "Multiplier et diviser les nombres rationnels", url: "https://www.schoolmouv.fr/cours/additionner-soustraire-multiplier-et-diviser-les-nombres-rationnels/cours-video" }
      },
      "Français": { sujet: "La voix passive" },
      "Histoire-géo-EMC": { sujet: "La Révolution française et l'Empire" },
      "Physique-chimie": { sujet: "" }
    }
  }
};
