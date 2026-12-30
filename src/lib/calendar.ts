export type StatusType = "limited" | "soldout" | "soon" | "available";

export type CalendarEvent = {
  slug: string;
  category: string;
  title: string;
  dateLabel: string;
  dateSort?: string;
  location: string;
  duration?: string;
  description: string;
  status?: string;
  statusType: StatusType;
  image?: string;
  program?: { day?: string; title?: string; text?: string }[];
  included?: string[];
  excluded?: string[];
};

/** Ancien nom de catégorie encore présent dans Sanity : affiché sous son nouveau nom. */
export const CATEGORY_RENAMES: Record<string, string> = {
  "Sortie conviviale": "Sport automobile",
};
export const displayCategory = (c: string) => CATEGORY_RENAMES[c] ?? c;

/** "Limité à 20 équipages." est une info clé (colonne de droite), pas un badge d'en-tête. */
export function splitStatus(status?: string): { capacity?: string; badge?: string } {
  if (!status) return {};
  const m = status.match(/Limité à \d+ équipages/i);
  const badge = status.replace(/Limité à \d+ équipages\.?/i, "").trim();
  return { capacity: m?.[0], badge: badge || undefined };
}

export type EventExtras = { duration?: string; inclusions?: string; gallery?: string[]; galleryMatch?: string; programPhotos?: string[] };
/** Valeurs par défaut (modifiables dans Sanity : les champs Sanity prennent le dessus). */
export const EVENT_EXTRAS: Record<string, EventExtras> = {
  // Une photo de fond par journée du programme, dans l'ordre.
  bourgogne: {
    programPhotos: [
      "/images/bourgogne-porsche-bmw.jpg",
      "/images/ardennes-chateau-parade.jpg",
      "/images/banquet-marlenheim-176.jpg",
    ],
  },
};

export const categories = [
  "Rallye touristique",
  "Sport automobile",
  "Expérience atypique",
  "Journée conviviale",
  "Expérience immersive",
];

export const calendar: CalendarEvent[] = [
  {
    slug: "pilotage-sur-glace",
    category: "Expérience atypique",
    title: "Pilotage sur glace avec Pegasus Racing",
    dateLabel: "Samedi 30 et dimanche 31 janvier",
    dateSort: "2027-01-30",
    location: "Autriche",
    duration: "2 jours",
    description:
      "Deux jours de glisse sur un circuit de glace en Autriche, avec Pegasus Racing. Encadré par des moniteurs, progressez au volant d'une flotte de voitures modernes, dont la Yaris GR. Accessible à tous les niveaux.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-pilotage-sur-glace-2027.jpg",
  },
  {
    slug: "bourgogne",
    category: "Rallye touristique",
    title: "La Bourgogne",
    dateLabel: "Du vendredi 16 au dimanche 18 avril",
    dateSort: "2027-04-16",
    location: "Bourgogne, France",
    duration: "3 jours",
    description:
      "Trois jours en Bourgogne au volant de votre voiture, entre les routes boisées du Morvan, les châteaux et les vignobles. Des visites, une dégustation dans un domaine viticole et de belles tables à partager avec les autres équipages.",
    status: "Inscriptions ouvertes.",
    statusType: "available",
    image: "/images/poster-bourgogne-2027.jpg",
    program: [
      {
        day: "Vendredi 16 avril",
        title: "De Mulhouse au Morvan",
        text: "Matin : petit déjeuner d'accueil sur un site mulhousien à découvrir, remise du pack de bienvenue et rencontre des équipages. Nous prenons ensuite la route de la Bourgogne.\n\nMidi : visite d'un célèbre château et de ses collections, puis déjeuner sur place.\n\nAprès-midi : premières routes sinueuses du Morvan, avec une halte au lac des Settons.\n\nSoir : dîner et nuit au Moulin des Ruats, hôtel 3 étoiles au bord de l'eau, privatisé pour le groupe.",
      },
      {
        day: "Samedi 17 avril",
        title: "Le Morvan et ses châteaux",
        text: "Matin : retour sur les routes du Morvan, jusqu'à un château du XIIe siècle qui fut la demeure de l'un des plus célèbres maréchaux de France.\n\nMidi : déjeuner typiquement bourguignon.\n\nAprès-midi : de belles routes et deux visites, entre artisanat et histoire.\n\nSoir : dîner et nuit au Château de Chailly, hôtel 4 étoiles, où nos voitures stationneront dans un cadre unique.",
      },
      {
        day: "Dimanche 18 avril",
        title: "La route des vignobles",
        text: "Matin : visite d'un domaine viticole et dégustation de ses vins, puis route à travers les vignes.\n\nMidi : déjeuner dans un château pour terminer le séjour ensemble.\n\nAprès-midi : retour en groupe en Alsace.",
      },
    ],
    included: [
      "Deux nuits en hôtels 3 et 4 étoiles",
      "Trois petits déjeuners, trois déjeuners et deux dîners (hors boissons)",
      "Les visites et les étapes découvertes",
      "Le roulage en convoi avec des ouvreurs expérimentés",
      "Le road-book complet",
      "Le prêt d'un talkie-walkie par voiture",
      "Un photographe professionnel pendant le séjour",
      "Le pack de bienvenue et la plaque souvenir",
      "L'encadrement et l'assurance RC organisateur",
    ],
    excluded: ["Le carburant et les éventuels péages", "Les boissons et autres extras"],
  },
  {
    slug: "rallye-gourmand",
    category: "Journée conviviale",
    title: "Rallye Gourmand",
    dateLabel: "Samedi 24 avril",
    dateSort: "2027-04-24",
    location: "Alsace",
    description:
      "L'inratable journée phare, avec l'Automobile Club du Rhin : du roulage sur des routes sélectionnées avec soin, des artisans locaux à découvrir et des dégustations à chaque étape !",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-rallye-gourmand-2027.jpg",
  },
  {
    slug: "corse",
    category: "Rallye touristique",
    title: "La Corse",
    dateLabel: "Du dimanche 16 au samedi 22 mai",
    dateSort: "2027-05-16",
    location: "Corse, France",
    duration: "7 jours",
    description:
      "Une semaine entre mer et montagne sur les routes de l'Île de Beauté : corniches sur la Méditerranée, cols sinueux et tables en bord de mer, pour une véritable aventure automobile.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-corse-2027.jpg",
  },
  {
    slug: "alsace-vosges",
    category: "Sport automobile",
    title: "L'Alsace Vosges",
    dateLabel: "Du vendredi 18 au dimanche 20 juin",
    dateSort: "2027-06-18",
    location: "Alsace & Vosges, France",
    duration: "3 jours",
    description:
      "Trois jours de roulage sur routes fermées à travers l'Alsace et le massif des Vosges, pour profiter pleinement de votre voiture de sport dans un cadre sécurisé.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-alsace-vosges-2027.jpg",
  },
  {
    slug: "road-trip-banquet",
    category: "Journée conviviale",
    title: "Road Trip & Banquet",
    dateLabel: "Samedi 10 juillet",
    dateSort: "2027-07-10",
    location: "Massif des Vosges",
    description:
      "Avec l'Automobile Club du Rhin, du roulage pour le plaisir de conduire dans le massif des Vosges et un véritable banquet à partager (viande à la broche) pour un pur moment de convivialité !",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-road-trip-banquet-2027.jpg",
  },
  {
    slug: "legende-rallye-festival",
    category: "Expérience atypique",
    title: "Légende Rallye Festival",
    dateLabel: "Du jeudi 2 au samedi 4 septembre",
    dateSort: "2027-09-02",
    location: "Lieu à confirmer",
    duration: "3 jours",
    description:
      "40 ans de rallye sous vos yeux, 3 jours de fête automobile ! Plongez dans l'histoire du rallye au cœur d'un festival dédié aux voitures de légende.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-legende-rallye-festival-2027.jpg",
  },
  {
    slug: "italie-slovenie",
    category: "Rallye touristique",
    title: "L'Italie & la Slovénie",
    dateLabel: "Du lundi 6 au samedi 11 septembre",
    dateSort: "2027-09-06",
    location: "Italie & Slovénie",
    duration: "6 jours",
    description:
      "Six jours de route entre l'Italie et la Slovénie, des routes de montagne aux rives des lacs, pour un rallye touristique d'exception au volant de votre voiture de sport.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-italie-slovenie-2027.jpg",
  },
  {
    slug: "500-nocturnes",
    category: "Expérience immersive",
    title: "Course des 500 Nocturnes",
    dateLabel: "Samedi 25 septembre",
    dateSort: "2027-09-25",
    location: "Anneau du Rhin, Colmar",
    description:
      "En partenariat avec Pegasus Racing, vivez en immersion au cœur des paddocks la course des 500 Nocturnes : la nuit la plus sport, chic et glamour de l'année. Également disponible en offre professionnelle pour vos clients et relations d'affaires.",
    status: "Programme à découvrir très bientôt.",
    statusType: "soon",
    image: "/images/poster-500-nocturnes-2027.jpg",
  },
];

// Fallback local posters keyed by slug (used when Sanity image not yet uploaded)
export const POSTER_MAP: Record<string, string> = Object.fromEntries(
  calendar.filter((e) => e.image).map((e) => [e.slug, e.image as string])
);

export const statusStyles: Record<StatusType, string> = {
  limited: "border-gold/40 text-gold bg-gold/10",
  soldout: "border-accent/40 text-accent bg-accent/10",
  soon: "border-foreground/20 text-muted bg-foreground/5",
  available: "border-foreground/20 text-muted bg-foreground/5",
};

export const categoryVariant: Record<string, "dark" | "red" | "gold"> = {
  "Rallye touristique": "red",
  "Sport automobile": "gold",
  "Expérience atypique": "dark",
  "Journée conviviale": "gold",
  "Expérience immersive": "red",
};
