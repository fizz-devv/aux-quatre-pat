export const SITE = {
  name: "Aux Quatre Pat'",
  fullName: "Aux Quatre Pat' - Toilettage & Animalerie",
  legalName: "PATRICIA DOMECQ (LERICHE)",
  legalStatus: "Entrepreneur individuel — Artisan",
  siren: "440 355 238",
  siret: "440 355 238 00047",
  tva: "FR28440355238",
  naf: "96.09Z — Toilettage canin et félin",
  siteUrl: "https://aux-quatre-pat.vercel.app",
  phoneDisplay: "05 63 41 30 41",
  phoneHref: "tel:+33563413041",
  phoneIntl: "+33 5 63 41 30 41",
  email: "auxquatrepat@gmail.com",
  emailHref: "mailto:auxquatrepat@gmail.com",
  street: "36 Avenue du Pont Saint-Roch",
  postalCode: "81500",
  city: "Lavaur",
  region: "Tarn, Occitanie",
  addressFull: "36 Avenue du Pont Saint-Roch, 81500 Lavaur",
  geo: {
    lat: 43.7017722,
    lng: 1.8212058,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJedr65bKArhIRnqYU8yXSTt8",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Aux+Quatre+Pat+36+Avenue+du+Pont+Saint-Roch+81500+Lavaur&hl=fr&z=16&output=embed",
  rating: {
    value: "4,6",
    numericValue: "4.6",
    count: "162",
  },
} as const;

export const OPENING_HOURS = [
  {
    days: "Lundi au Vendredi",
    morning: "09h00 – 12h00",
    afternoon: "14h00 – 18h30",
    closed: false,
  },
  {
    days: "Samedi",
    morning: "09h00 – 12h30",
    afternoon: "14h30 – 17h30",
    closed: false,
  },
  {
    days: "Dimanche",
    morning: "Fermé",
    afternoon: "",
    closed: true,
  },
] as const;

export const GOOGLE_REVIEWS = [
  {
    author: "Séverine GENESTE",
    text: "J'ai confié ma poupée (chien-loup de Saarloos) qui, elle-même, était ravie de la prestation ! Je vous recommande Aux Quatre Pat' où on est bien reçu, la qualité du toilettage est là à un prix imbattable !",
  },
  {
    author: "Jean Christophe Wolmer Guibaud",
    text: "Première visite pour mon chat ! Toilettage parfait, c'est un chat sibérien qui a beaucoup de poils. L'accueil est chaleureux & bienveillant ! On recommande sans souci !",
  },
  {
    author: "Mahéva Pélissier",
    text: "Cela fait quelques années que mes BB se font chouchouter par Patricia et son équipe. Un accueil super sympa, à l'écoute, douceur avec mes chiens, maîtrise de la coupe new look, conseils nutritionnels et de beauté, toujours le choix dans les jouets.",
  },
] as const;

export const GROOMING_SERVICES = [
  {
    title: "Épilation spécialisée",
    description:
      "Technique manuelle adaptée aux poils durs pour respecter la texture et la couleur du pelage.",
  },
  {
    title: "Coupe aux ciseaux",
    description:
      "Réalisée selon le standard de la race et vos habitudes d'entretien au quotidien.",
  },
  {
    title: "Tonte",
    description:
      "Tonte soignée et régulière pour le confort de votre chien ou de votre chat.",
  },
  {
    title: "Bain, antipuces & entretien",
    description:
      "Lavage doux, démêlage, séchage et soin antiparasitaire adaptés à chaque peau.",
  },
  {
    title: "Coupe des ongles & manucure",
    description:
      "Entretien précis des griffes et des coussinets pour le confort de marche.",
  },
  {
    title: "Préparation aux expositions",
    description:
      "Mise en beauté soignée pour les expositions et concours canins.",
  },
] as const;

export const COMPLEMENTARY_SERVICES = [
  {
    title: "Balance en libre accès",
    badge: "Service gratuit",
    description:
      "Pesez librement votre chien ou votre chat en magasin pour suivre son poids et ajuster sa ration.",
  },
  {
    title: "Éducation canine & comportementaliste",
    badge: "Centre Canin de Lavaur",
    description:
      "En collaboration avec le Centre Canin de Lavaur : agility, socialisation, apprentissage, promenades, sport canin et classe chiots.",
  },
  {
    title: "Pension canine partenaire",
    badge: "Élevage des Famonadyns",
    description:
      "En partenariat avec l'Élevage des Famonadyns à Saint-Gauzens (81), dans un cadre arboré avec jouets et piscine.",
  },
] as const;

export const KIBBLE_BRANDS = [
  {
    name: "Royal Canin",
    logo: "/images/logo-royal-canin.jpg",
    origin: "Partenaire historique (~30 ans) · Fabriqué en Occitanie",
    details:
      "+130 références chien & chat, incluant la gamme Aliments Vétérinaires (urinaire, rénal, gastro-intestinal, mobilité, gestion du poids).",
    priceNote: "Carte fidélité 10 + 1 sac gratuit",
  },
  {
    name: "Bab'in",
    logo: "/images/logo-babin.png",
    origin: "Fabriqué dans le Tarn · Saint-Amans-Valtoret (depuis 1975)",
    details:
      "+40 références de croquettes, aliments humides et friandises chien & chat élaborés localement dans le Tarn.",
    priceNote: "Carte fidélité 10 + 1 sac gratuit",
  },
  {
    name: "Ownat",
    logo: "/images/logo-ownat.jpg",
    origin: "Gammes Classic & Grain Free",
    details:
      "+30 références chien & chat riches en protéines animales (30 à 77 %), recettes naturelles sans céréales ou classiques.",
    priceNote: "Carte fidélité 10 + 1 sac gratuit",
  },
  {
    name: "Équilibre & Instinct",
    logo: "/images/logo-equilibre-instinct.png",
    origin: "Marque française · Fabriqué en Normandie",
    details:
      "Aliments humides, friandises et Toppings en sauce dès 1,30 € pour varier les repas de votre compagnon.",
    priceNote: "Toppings dès 1,30 €",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Patricia Domecq",
    role: "Fondatrice & toiletteuse diplômée depuis 1991",
    bio: "Plus de 30 ans d'expérience en toilettage canin et félin, gérante du salon et du concept store à Lavaur.",
  },
  {
    name: "Marina",
    role: "Toiletteuse professionnelle & adjointe magasin",
    bio: "Plus de 8 ans chez Aux Quatre Pat', aux côtés de Patricia et de l'équipe de trois toiletteuses professionnelles.",
  },
  {
    name: "Mathieu Domecq",
    role: "Manager, expert alimentation & apiculteur-formateur",
    bio: "Plus de 10 ans d'expérience, ancien formateur Royal Canin France et fondateur de Les Ruchers de Mathieu.",
  },
  {
    name: "Pinup",
    role: "Chihuahua · Mascotte du magasin",
    bio: "Toujours prête à vous saluer au comptoir lors de votre passage avenue du Pont Saint-Roch.",
  },
] as const;
