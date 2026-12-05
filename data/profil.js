// ─────────────────────────────────────────────────────────────
//  TOUT LE CONTENU DU PORTFOLIO EST ICI.
//
//  Chaque texte existe en deux langues : { fr: "…", en: "…" }.
//  Si tu modifies la version française, pense à mettre à jour l'anglaise.
//  Un texte qui ne change pas d'une langue à l'autre peut rester une simple chaîne.
//
//  Les espaces insécables du français (avant « : », « ? », dans « 1 366 »)
//  sont ajoutées automatiquement (lib/langue.js).
//  Les libellés de l'interface (menus, boutons) sont dans data/interface.js.
// ─────────────────────────────────────────────────────────────

export const profil = {
  prenom: "Didier Owan",
  nom: "Ambinintsoa",
  titre: { fr: "Développeur web full-stack", en: "Full-stack web developer" },
  ville: "Toamasina, Madagascar",
  email: "ddamb2005@gmail.com",
  telephone: "+261 38 99 330 03",
  photo: "/images/didier-owan.jpg",

  // Un lien vide n'est pas affiché (mieux vaut pas de lien qu'un lien cassé).
  github: "https://github.com/Ambinintsoa-Didier",
  linkedin: "", // ex. "https://www.linkedin.com/in/ton-profil"
  cv: "", // ex. "/cv-didier-owan.pdf" (place le PDF dans le dossier public/)

  // ✏️ TOUCHE PERSO : le petit mot au-dessus de ton nom.
  salutation: { fr: "Salama !", en: "Salama!" },
  salutationSens: { fr: "« bonjour » en malgache", en: "“hello” in Malagasy" },

  accroche: {
    fr: "Je développe des applications web qui font le travail répétitif à la place des équipes.",
    en: "I build web applications that take the repetitive work off people's hands.",
  },
  presentation: {
    fr: "Développeur full-stack basé à Toamasina et étudiant en Master à l'École Nationale d'Informatique de Fianarantsoa. Je conçois des applications complètes, de la base de données à l'interface, pensées pour les personnes qui s'en servent chaque jour.",
    en: "Full-stack developer based in Toamasina and Master's student at the École Nationale d'Informatique in Fianarantsoa. I design complete applications, from the database to the interface, built for the people who use them every day.",
  },
  disponibilite: {
    fr: "Disponible pour des missions freelance et un premier poste, sur place ou à distance.",
    en: "Available for freelance work and a first full-time role, on-site or remote.",
  },

  // ✏️ TOUCHE PERSO : la phrase qui relie tes projets (affichée sous le titre « Projets »).
  filRouge: {
    fr: "Mes deux stages au port de Toamasina m'ont montré combien de temps les RH perdent sur des tâches répétitives. J'en ai tiré deux applications, que j'ai ensuite reconstruites avec des données fictives pour pouvoir les montrer.",
    en: "My two internships at the Port of Toamasina showed me how much time HR teams lose on repetitive tasks. Each one led to an application, which I later rebuilt with fictitious data so I could show it.",
  },
};

// ─── Projets ──────────────────────────────────────────────────
// Pour ajouter un projet : copie un bloc { … } et change les valeurs.
// Les images vont dans public/images/. « outils » doit utiliser les noms de lib/logos.js.
// « demo » : adresse de la démo en ligne ; « compteDemo » : identifiants affichés en dessous.
export const projets = [
  {
    id: "escale",
    nom: "Escale",
    sousTitre: { fr: "Gestion des congés", en: "Leave management" },
    annee: "2025 – 2026",
    contexte: {
      fr: "Stage à la SPAT (port de Toamasina), puis reconstruction personnelle",
      en: "Internship at SPAT (Port of Toamasina), then rebuilt on my own",
    },
    resume: {
      fr: "Les employés posent leurs congés, les responsables valident, les RH pilotent : tout le circuit d'une demande de congé dans une seule application.",
      en: "Employees request leave, managers approve it, HR keeps an overview: the whole leave workflow in a single application.",
    },
    points: [
      {
        fr: "Décompte automatique des jours ouvrés, hors week-ends et jours fériés, avec le solde restant affiché avant l'envoi.",
        en: "Working days are counted automatically, excluding weekends and public holidays, and the remaining balance is shown before sending.",
      },
      {
        fr: "Règles vérifiées côté serveur : solde suffisant, pas de chevauchement, un responsable ne valide que son équipe.",
        en: "Business rules enforced on the server: sufficient balance, no overlapping requests, managers only approve their own team.",
      },
      {
        fr: "Calendrier des absences de l'équipe, notifications et statistiques pour les RH.",
        en: "Team absence calendar, notifications and statistics for HR.",
      },
    ],
    resultat: {
      fr: "Sujet de mon mémoire de Licence, soutenu le 18 décembre 2025. L'API est couverte par 23 tests automatiques.",
      en: "Subject of my Bachelor's thesis, defended on 18 December 2025. The API is covered by 23 automated tests.",
    },
    outils: ["Laravel", "Next.js", "React", "PostgreSQL", "Tailwind CSS", "Docker"],
    images: [
      {
        src: "/images/escale-tableau-de-bord.webp",
        largeur: 1440,
        hauteur: 900,
        alt: {
          fr: "Tableau de bord d'un employé dans Escale : solde de chaque type de congé et dernières demandes.",
          en: "Employee dashboard in Escale: balance for each leave type and latest requests.",
        },
      },
      {
        src: "/images/escale-validations.webp",
        largeur: 1440,
        hauteur: 900,
        alt: {
          fr: "Écran « Demandes à valider » : les demandes de l'équipe avec les boutons Refuser et Approuver.",
          en: "“Requests to approve” screen: the team's requests with Reject and Approve buttons.",
        },
      },
    ],
    depot: "https://github.com/Ambinintsoa-Didier/gestion-conges",
    demo: "",
  },
  {
    id: "sceau",
    nom: "Sceau",
    sousTitre: { fr: "Attestations et certificats de travail", en: "Employment certificates" },
    annee: "2024 – 2026",
    contexte: {
      fr: "Stage à la SPAT (port de Toamasina), puis reconstruction personnelle",
      en: "Internship at SPAT (Port of Toamasina), then rebuilt on my own",
    },
    resume: {
      fr: "Les RH émettent en un clic l'attestation ou le certificat de travail d'un employé. Chaque PDF porte un QR code qui prouve qu'il est authentique.",
      en: "HR issues an employee's work certificate in one click. Every PDF carries a QR code that proves it is genuine.",
    },
    points: [
      {
        fr: "Le bon document est choisi selon la situation : attestation si l'employé est en poste, certificat s'il est parti.",
        en: "The right document is chosen automatically: an attestation while the employee is on staff, a certificate once they have left.",
      },
      {
        fr: "Numérotation unique par année, protégée contre les émissions simultanées. Un document n'est jamais supprimé, seulement annulé.",
        en: "Unique yearly numbering, safe against simultaneous issuing. A document is never deleted, only cancelled.",
      },
      {
        fr: "Espace employé pour demander ses documents, notifications en direct et page publique de vérification.",
        en: "Employee area to request documents, live notifications and a public verification page.",
      },
    ],
    resultat: {
      fr: "Interface entièrement responsive et 30 tests automatiques lancés sur GitHub à chaque envoi.",
      en: "Fully responsive interface and 30 automated tests run on GitHub with every push.",
    },
    outils: ["Laravel", "Livewire", "Alpine.js", "PostgreSQL", "Tailwind CSS", "Docker"],
    images: [
      {
        src: "/images/sceau-tableau-de-bord.webp",
        largeur: 1440,
        hauteur: 900,
        alt: {
          fr: "Tableau de bord des RH dans Sceau : chiffres clés, documents émis par mois et demandes en attente.",
          en: "HR dashboard in Sceau: key figures, documents issued per month and pending requests.",
        },
      },
      {
        src: "/images/sceau-certificat.webp",
        largeur: 910,
        hauteur: 1287,
        alt: {
          fr: "Certificat de travail généré en PDF, avec son numéro et son QR code de vérification.",
          en: "Generated work certificate (PDF), with its number and verification QR code.",
        },
      },
    ],
    depot: "https://github.com/Ambinintsoa-Didier/certificats-travail",
    demo: "https://sceau-d837.onrender.com",
    // Compte affiché sous le lien de démo, pour que le visiteur puisse se connecter.
    compteDemo: { email: "rh@demo.mg", motDePasse: "demo1234" },
  },
];

// ─── Compétences ──────────────────────────────────────────────
// Chaque nom doit exister dans lib/logos.js pour afficher son logo
// (sinon une pastille avec les initiales s'affiche à la place).
export const competences = [
  {
    groupe: { fr: "Interface", en: "Front-end" },
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Vue.js", "Tailwind CSS", "Alpine.js"],
  },
  {
    groupe: { fr: "Serveur", en: "Back-end" },
    items: ["PHP", "Laravel", "Livewire", "Python"],
  },
  {
    groupe: { fr: "Bases de données", en: "Databases" },
    items: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    groupe: { fr: "Outils", en: "Tools" },
    items: ["Git", "GitHub", "Docker", "n8n"],
  },
];

// Ce qui n'a pas de logo : affiché en une ligne sous les compétences.
export const aussi = {
  fr: "Aussi : C, C++, C#, API REST, conception UML et Merise, méthode 2TUP.",
  en: "Also: C, C++, C#, REST APIs, UML and Merise modelling, 2TUP method.",
};

// ─── Parcours (du plus récent au plus ancien) ─────────────────
export const parcours = [
  {
    periode: "2025 – 2026",
    titre: { fr: "Master 1 professionnel en informatique", en: "Master's degree in Computer Science, 1st year" },
    lieu: { fr: "École Nationale d'Informatique, Université de Fianarantsoa", en: "École Nationale d'Informatique, University of Fianarantsoa" },
    detail: { fr: "Parcours Informatique générale.", en: "General Computer Science track." },
  },
  {
    periode: "2025",
    titre: { fr: "Stage de développeur full-stack", en: "Full-stack developer internship" },
    lieu: { fr: "SPAT, port de Toamasina", en: "SPAT, Port of Toamasina" },
    detail: { fr: "Plateforme de gestion des congés, à l'origine d'Escale.", en: "Leave management platform, the origin of Escale." },
  },
  {
    periode: "2022 – 2025",
    titre: { fr: "Licence professionnelle en informatique", en: "Professional Bachelor's degree in Computer Science" },
    lieu: { fr: "École Nationale d'Informatique, Université de Fianarantsoa", en: "École Nationale d'Informatique, University of Fianarantsoa" },
    detail: { fr: "Mémoire soutenu le 18 décembre 2025.", en: "Thesis defended on 18 December 2025." },
  },
  {
    periode: "2023 – 2024",
    titre: { fr: "Stage de développeur web", en: "Web developer internship" },
    lieu: { fr: "SPAT, port de Toamasina", en: "SPAT, Port of Toamasina" },
    detail: { fr: "Génération des attestations et certificats de travail, à l'origine de Sceau.", en: "Work certificate generator, the origin of Sceau." },
  },
  {
    periode: "2022",
    titre: { fr: "Baccalauréat série D", en: "Baccalaureate, science track (série D)" },
    lieu: "Lycée Saint Joseph de Cluny, Tanamakoa, Toamasina",
    detail: "",
  },
];
