// ════════════════════════════════════════════════════════
// Données éditables — Les Bains d'Athis
// Modifier ici met à jour le site entier.
// ════════════════════════════════════════════════════════

export type Rituel = {
  id: string;
  nom: string;
  description: string; // phrase bénéfice sensorielle
  prestations: string[];
  prix: number;
  signature?: boolean;
  gradient: string;
};

export const rituels: Rituel[] = [
  {
    id: "evasion",
    nom: "Rituel Évasion",
    description: "Un parcours essentiel pour se déconnecter, relâcher les tensions et retrouver une sensation de légèreté.",
    prestations: ["Accès hammam", "Bain de vapeur", "Sauna", "Bain d'eau froide"],
    prix: 25,
    gradient: "linear-gradient(145deg, #1a3068, #0d1b3e)",
  },
  {
    id: "gommage",
    nom: "Rituel Gommage",
    description: "Un soin sensoriel qui renouvelle la peau, affine le grain et laisse une sensation de douceur immédiate.",
    prestations: ["Gommage traditionnel", "Soin nettoyant", "Accès spa illimité", "Peau douce et éclatante"],
    prix: 35,
    gradient: "linear-gradient(145deg, #221545, #100a2a)",
  },
  {
    id: "relaxant",
    nom: "Rituel Relaxant",
    description: "Un rituel complet pour libérer les tensions profondes, nourrir la peau et ressortir pleinement régénéré.",
    prestations: ["Accès spa illimité", "Sauna + Bain vapeur", "Gommage traditionnel", "Enveloppement Bain Turc"],
    prix: 40,
    gradient: "linear-gradient(145deg, #123320, #091810)",
  },
  {
    id: "athis",
    nom: "Rituel d'Athis",
    description: "L'expérience emblématique des Bains d'Athis : un rituel complet pour purifier, apaiser et rééquilibrer le corps.",
    prestations: ["Accès spa illimité", "Gommage traditionnel", "Bain turc", "Enveloppement marocain"],
    prix: 45,
    signature: true,
    gradient: "linear-gradient(145deg, #2a1e00, #140f00)",
  },
];

// ════════════════════════════════════════════════════════
// Horaires
// ════════════════════════════════════════════════════════

export type HoraireJour = { jour: string; heures: string; ferme?: boolean };

export const horairesHommes: HoraireJour[] = [
  { jour: "Lundi",    heures: "17h – 00h" },
  { jour: "Mardi",    heures: "Fermé", ferme: true },
  { jour: "Mercredi", heures: "17h – 00h" },
  { jour: "Jeudi",    heures: "Fermé", ferme: true },
  { jour: "Vendredi", heures: "17h – 00h" },
  { jour: "Samedi",   heures: "17h – 00h" },
  { jour: "Dimanche", heures: "17h – 00h" },
];

export const horairesFemmes: HoraireJour[] = [
  { jour: "Lundi",    heures: "Fermé", ferme: true },
  { jour: "Mardi",    heures: "12h – 22h" },
  { jour: "Mercredi", heures: "Fermé", ferme: true },
  { jour: "Jeudi",    heures: "12h – 22h" },
  { jour: "Vendredi", heures: "9h – 15h" },
  { jour: "Samedi",   heures: "9h – 15h" },
  { jour: "Dimanche", heures: "9h – 15h" },
];

// ════════════════════════════════════════════════════════
// Actualités & Offres
// ════════════════════════════════════════════════════════

export type Actualite = {
  id: string;
  date: string;
  titre: string;
  description: string;
  cta: string;       // label du bouton / lien
  badge?: "PROMO" | "NOUVEAU";
  gradient: string;
  image?: string;
};

export const actualites: Actualite[] = [
  {
    id: "bienvenue",
    date: "Avril 2026",
    titre: "Offre de Bienvenue",
    description:
      "Découvrez Les Bains d'Athis avec une offre exclusive de −20 % sur votre première visite. Le code BIENVENUE est valable sur l'ensemble des rituels jusqu'au 30 avril 2026.",
    cta: "Découvrir l'offre",
    badge: "PROMO",
    gradient: "linear-gradient(145deg, #1e3264, #0d1b3e)",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=85",
  },
  {
    id: "duo",
    date: "Permanent",
    titre: "Forfait Duo",
    description:
      "Un moment de détente à partager à deux dans une atmosphère calme et privilégiée. Les formules duo sont accessibles uniquement sur réservation.",
    cta: "Réserver maintenant",
    gradient: "linear-gradient(145deg, #28134e, #0d0d2e)",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=85",
  },
  {
    id: "cadeau",
    date: "Permanent",
    titre: "Carte Cadeau",
    description:
      "Offrez une expérience bien-être avec une carte cadeau Les Bains d'Athis. Montant libre, valable 1 an, disponible sur place ou par téléphone.",
    cta: "Offrir un moment de bien-être",
    gradient: "linear-gradient(145deg, #1a3a2e, #091810)",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=85",
  },
];

// ════════════════════════════════════════════════════════
// Contact
// ════════════════════════════════════════════════════════

export const contact = {
  adresse: {
    rue:    "3 Avenue Jules Vallès",
    ville:  "91200 Athis-Mons",
    mapUrl: "https://maps.google.com/?q=3+Avenue+Jules+Valles+91200+Athis-Mons",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2633.8!2d2.3985!3d48.7053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e5e6b58e7ea2f9%3A0x1!2s3+Avenue+Jules+Vall%C3%A8s%2C+91200+Athis-Mons%2C+France!5e0!3m2!1sfr!2sfr!4v1710000000000!5m2!1sfr!2sfr",
  },
  telephones: [
    { display: "01 83 53 98 44", raw: "0183539844" },
    { display: "07 69 06 42 64", raw: "0769064264" },
  ],
  social: {
    instagram: { handle: "@lesbainsdathis", url: "https://instagram.com/lesbainsdathis" },
    tiktok:    { handle: "@lesbainsdathis", url: "https://tiktok.com/@lesbainsdathis" },
  },
};

// ════════════════════════════════════════════════════════
// Témoignages clients (Google — 5 étoiles)
// ════════════════════════════════════════════════════════

export type Temoignage = {
  auteur: string;
  texte: string;
};

export const temoignages: Temoignage[] = [
  {
    auteur: "Rodi",
    texte: "On ressort neuf et ultra détendu. Gommage sur table exceptionnel. Je recommande à 100 %.",
  },
  {
    auteur: "Yasmine B.",
    texte: "Sara était au top — douce, professionnelle. Les lieux sont spacieux, propres. On est sorties détendues.",
  },
  {
    auteur: "Nérymane E.",
    texte: "Une expérience incroyable du début à la fin. Les gommeuses sont d'un professionnalisme rare.",
  },
  {
    auteur: "Ana A.",
    texte: "Super moment de détente, j'en fais désormais un rendez-vous hebdomadaire. J'ai dormi comme un bébé après !",
  },
  {
    auteur: "Mehdi K.",
    texte: "Le lieu est magnifique et très propre. En sortant, on se sent tout léger — un vrai effet coton !",
  },
];

// ════════════════════════════════════════════════════════
// Navigation
// ════════════════════════════════════════════════════════

export const navLinks = [
  { href: "#soins",      label: "Nos Soins" },
  { href: "#horaires",   label: "Horaires" },
  { href: "#actualites", label: "Offres" },
  { href: "#contact",    label: "Contact" },
];
