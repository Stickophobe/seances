// Liste de départ : programme kiné unifié (version du 12/11/2026) et séance C « ski ».
// mode : "reps" (répétitions), "secondes" (tenues), "minutes" (durée).
// unite : "kg", "niveau" ou "" (poids du corps / élastique).
// pas : incrément des boutons + et − de la charge.
window.EXERCICES_DEPART = [
  // Échauffement et cardio
  { nom: "Vélo échauffement", groupe: "Échauffement et cardio", mode: "minutes", series: [10], unite: "niveau", charge: null, pas: 1, consigne: "8 à 10 min, charge augmentée toutes les 2 min" },
  { nom: "Vélo intervalles", groupe: "Échauffement et cardio", mode: "minutes", series: [9], unite: "niveau", charge: null, pas: 1, consigne: "6 × (30 s vite / 60 s lent)" },

  // Épaule et haut du corps
  { nom: "Échauffement coiffe", groupe: "Épaule et haut du corps", mode: "reps", series: [15, 15], unite: "", charge: null, pas: 1, consigne: "Rotation externe légère + isométrie d'abaissement 3 × 10 s" },
  { nom: "Rotation externe poulie", groupe: "Épaule et haut du corps", mode: "reps", series: [12, 12, 12], unite: "kg", charge: 2.5, pas: 1.25, parCote: true, consigne: "Coude au corps, serviette, tempo 2 s / 3 s, effort 6-7/10" },
  { nom: "Rowing poulie", groupe: "Épaule et haut du corps", mode: "reps", series: [12, 12, 12], unite: "kg", charge: null, pas: 2.5, consigne: "Séance A. Départ par les omoplates, épaules basses" },
  { nom: "Face pull", groupe: "Épaule et haut du corps", mode: "reps", series: [12, 12, 12], unite: "kg", charge: null, pas: 2.5, consigne: "Séance B" },
  { nom: "Scaption", groupe: "Épaule et haut du corps", mode: "reps", series: [10, 10, 10], unite: "kg", charge: 2, pas: 1, consigne: "Séance A. Pouces en haut, jusqu'à 90°" },
  { nom: "Pompe plus inclinée", groupe: "Épaule et haut du corps", mode: "reps", series: [10, 10, 10], unite: "", charge: null, pas: 1, consigne: "Séance B. Mains sur banc, omoplates poussées en fin de mouvement" },
  { nom: "Iso rotation externe", groupe: "Épaule et haut du corps", mode: "secondes", series: [30, 30, 30, 30, 30], unite: "", charge: null, pas: 1, consigne: "Contre un montant, coude collé, 30-50 %, indolore" },
  { nom: "Iso abduction", groupe: "Épaule et haut du corps", mode: "secondes", series: [30, 30, 30, 30, 30], unite: "", charge: null, pas: 1, consigne: "Contre un montant, coude collé, 30-50 %, indolore" },
  { nom: "Développé landmine", groupe: "Épaule et haut du corps", mode: "reps", series: [10, 10, 10], unite: "kg", charge: null, pas: 2.5, parCote: true, consigne: "À partir de la 3e semaine si l'épaule est verte. Léger" },
  { nom: "Marche de l'ours", groupe: "Épaule et haut du corps", mode: "secondes", series: [30, 30, 30], unite: "", charge: null, pas: 1, consigne: "À partir de mi-décembre : préparation aux chutes" },

  // Jambes et hanches
  { nom: "Presse à cuisses", groupe: "Jambes et hanches", mode: "reps", series: [12, 12, 12], unite: "kg", charge: null, pas: 5, consigne: "Pieds à plat haut sur la plateforme, descente en 3 s" },
  { nom: "Leg curl", groupe: "Jambes et hanches", mode: "reps", series: [12, 12, 12], unite: "kg", charge: null, pas: 2.5, consigne: "Ischios, protection du genou" },
  { nom: "Abducteurs", groupe: "Jambes et hanches", mode: "reps", series: [15, 15, 15], unite: "kg", charge: null, pas: 2.5, consigne: "Buste droit contre le dossier" },
  { nom: "Adducteurs", groupe: "Jambes et hanches", mode: "reps", series: [12, 12, 12], unite: "kg", charge: 25, pas: 2.5, consigne: "" },
  { nom: "Hip thrust", groupe: "Jambes et hanches", mode: "reps", series: [12, 12, 12], unite: "kg", charge: 20, pas: 2.5, consigne: "Dos sur banc" },
  { nom: "SDT roumain", groupe: "Jambes et hanches", mode: "reps", series: [10, 10, 10], unite: "kg", charge: null, pas: 1, consigne: "Haltères, dos neutre, mouvement à la hanche" },
  { nom: "Split squat", groupe: "Jambes et hanches", mode: "reps", series: [10, 10, 10], unite: "kg", charge: null, pas: 1, parCote: true, consigne: "Séance B. Genou sur le 2e orteil" },
  { nom: "Chaise au mur", groupe: "Jambes et hanches", mode: "secondes", series: [30, 30, 30], unite: "", charge: null, pas: 1, consigne: "30 à 45 s" },
  { nom: "Pogo jumps", groupe: "Jambes et hanches", mode: "reps", series: [10, 10, 10], unite: "", charge: null, pas: 1, consigne: "À partir de mi-décembre, seulement si le tibia est calme" },

  // Pied et mollet
  { nom: "Soléaire assis G", groupe: "Pied et mollet", mode: "reps", series: [12, 12, 12], unite: "kg", charge: 12, pas: 1, consigne: "Tempo lent, 12 à 14 kg" },
  { nom: "Soléaire assis D", groupe: "Pied et mollet", mode: "reps", series: [12, 12, 12], unite: "kg", charge: 6, pas: 1, consigne: "+2 kg par semaine jusqu'à la symétrie" },
  { nom: "Montées sur pointe", groupe: "Pied et mollet", mode: "reps", series: [10, 10, 10], unite: "", charge: null, pas: 1, parCote: true, consigne: "Debout, unipodal, vers 3 × 20 puis lestées" },

  // Tronc
  { nom: "Planche latérale", groupe: "Tronc", mode: "secondes", series: [20, 20, 20], unite: "", charge: null, pas: 1, parCote: true, consigne: "Sur les pieds, vers 40 s" },
  { nom: "Position creuse", groupe: "Tronc", mode: "secondes", series: [20, 20, 20, 20], unite: "", charge: null, pas: 1, consigne: "Hollow hold, 20 à 30 s" },
  { nom: "Pallof press", groupe: "Tronc", mode: "secondes", series: [10, 10, 10], unite: "kg", charge: null, pas: 1.25, parCote: true, consigne: "Poulie légère, bras près du corps" },

  // Maison
  { nom: "Short foot", groupe: "Maison", mode: "reps", series: [8, 8], unite: "", charge: null, pas: 1, consigne: "Les deux pieds, tenue 6-8 s" },
  { nom: "Iso tibial postérieur", groupe: "Maison", mode: "secondes", series: [40, 40, 40], unite: "", charge: null, pas: 1, consigne: "Bilatéral, 40-50 %, 3 fois par semaine" },
  { nom: "Sliders nerf médian", groupe: "Maison", mode: "reps", series: [8], unite: "", charge: null, pas: 1, parCote: true, consigne: "8 A/R par bras, + slump slider 10 par jambe. Ne doit jamais tirer" },
  { nom: "Proprioception", groupe: "Maison", mode: "secondes", series: [30, 30], unite: "", charge: null, pas: 1, parCote: true, consigne: "Unipodal, sol dur" },
  { nom: "Psoas", groupe: "Maison", mode: "secondes", series: [30], unite: "", charge: null, pas: 1, parCote: true, consigne: "Grande fente, bassin rétroversé" },
  { nom: "Pull-apart", groupe: "Maison", mode: "reps", series: [15, 15], unite: "", charge: null, pas: 1, consigne: "Élastique léger + double menton × 10" },
];
