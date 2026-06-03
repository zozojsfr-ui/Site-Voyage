/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Destination, Service, Testimonial } from "./types";

export const CURATED_DESTINATIONS: Destination[] = [
  {
    id: "bali",
    title: "Bali, Indonésie",
    subtitle: "Spiritualité & Sérénité",
    country: "Indonésie",
    category: "spiritual",
    categoryLabel: "Spiritualité & Sérénité",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfTJ964aJ8Aa1vhbBcCnw36m68zyDF5KmEzU5ImFCWjOVebTrs36zvbHymMVOZIa3Ikde0gtvRmMdEknwi5KiJVwQHP2XSxQQPu9eB2tzsAekuUV6QWb3wXpe09wJennj_DarOaumhMbxTez3-jga8pRwIKpIPKnPIhlhij-75Cl9CaJh2QIPLYkpMTwzeyz9tOGWTJIyrMd9CaEwKUae8eIafsxCO0P4Upag8sFlc4wr36Rq_KbJOFdJmPKk3DSRFaBBe92_HX4zH",
    description: "Une odyssée spirituelle à travers les temples côtiers sacrés de Bali au crépuscule. Laissez le chaud éclat du soleil couchant illuminer des chefs-d'œuvre de pierre sculptés, entourés d'une jungle tropicale luxuriante et bercés par le murmure de l'océan Indien.",
    highlights: [
      "Retraite privée au temple de Tanah Lot hors des horaires publics",
      "Séance privée de yoga et méditation pranayama avec un maître balinais",
      "Dîner gastronomique au flambeau préparé par un chef étoilé sur une plage isolée",
      "Exploration guidée des rizières de Jatiluwih, inscrites à l'UNESCO"
    ],
    duration: "10 Jours / 9 Nuits",
    priceEstimate: "6 200 € / pers.",
    bestSeason: "Mai à Octobre",
    coordinates: "8.4095° S, 115.1889° E"
  },
  {
    id: "kyoto",
    title: "Kyoto, Japon",
    subtitle: "Tradition & Modernité",
    country: "Japon",
    category: "tradition",
    categoryLabel: "Tradition & Modernité",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbvJwEgck3Xd-blMEeAVz0daWrJaPhfFekjSlvpAaukbo7STnehMmZRf0cINp0rDdtrZNYJQfJyaoSxht7D7EeQKSseyzJ4sn6LCY6jVPv5dVvlbI20ij6rFiOOGwdISZazRbiKWokqgVfHKxhabH7dKMfdfxIQvZmhUW1kZKDkLtA5DFOm_eeBBJsPnBBour5jvdg1t0Js5Myi4gWXRUTXQxoHG-GeolFTWtTT-GvaGtynYHuJbg_Qom1IGQK1dY45gqzf2dA4O0w",
    description: "L'art de vivre japonais incarné dans une architecture minimaliste et des sanctuaires millénaires. Les villas de luxe marient les éléments traditionnels en cyprès odorant à des lignes contemporaines épurées, s'ouvrant sur des jardins zen recouverts de mousse.",
    highlights: [
      "Cérémonie du thé privée dans un temple d'ordinaire interdit d'accès",
      "Rencontre exclusive avec une Geisha de haut rang à Gion",
      "Logement dans un ryokan d'élite avec bain onsen thermal privé",
      "Atelier d'initiation au kintsugi avec un artisan d'honneur"
    ],
    duration: "8 Jours / 7 Nuits",
    priceEstimate: "8 400 € / pers.",
    bestSeason: "Avril (Cerisiers) ou Novembre (Érables)",
    coordinates: "35.0116° N, 135.7681° E"
  },
  {
    id: "maldives",
    title: "Les Maldives",
    subtitle: "Luxe & Océan",
    country: "Maldives",
    category: "luxe",
    categoryLabel: "Luxe & Océan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhyfPN6FbvCeu7d0Az0Z6R51FDDj2PZ3BcoSp6KJf3DgxUXaYfMDFqBl5IDSC-xZd2b8p3nOGsJW8AECYJEDyfslOwuR18t8_EN74wzPXnd5ZcgAFOuG6xcAzfXYw4RaZNrywaxHQxW3rxZa0RzcpMDYrpEh79n4XxmUBfIMPC0A-fRI-cTymSjm5uwLaCVS4Ndd0HrBKDwBK1LTH3NGxQyF5Fi_38TJOGkCz_L-nktA5_ie1ex0eCmrColHOOB96oFagItdh_NHMN",
    description: "Une île privée exclusive bordée de lagons turquoise d'une clarté absolue. Les villas sur pilotis de haute architecture offrent un accès direct aux récifs d'émeraude, promettant un havre d'une intimité souveraine.",
    highlights: [
      "Séjour en résidence présidentielle sur pilotis avec piscine à débordement de 25m",
      "Croisière privée au coucher du soleil à bord d'un yacht de 30 mètres",
      "Pique-nique d'exception seul au monde sur un banc de sable éphémère",
      "Plongée nocturne privée avec les raies mantas géantes et biologistes marins"
    ],
    duration: "7 Jours / 6 Nuits",
    priceEstimate: "11 500 € / pers.",
    bestSeason: "Décembre à Avril",
    coordinates: "3.2028° N, 73.2207° E"
  },
  {
    id: "bhoutan",
    title: "Paro & Punakha, Bhoutan",
    subtitle: "Royaume Suspendu",
    country: "Bhoutan",
    category: "aventure",
    categoryLabel: "Nature & Aventure",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200",
    description: "Une immersion mystique au cœur du dernier Shangri-La. Traversez des monastères accrochés à des falaises vertigineuses et explorez des vallées préservées où le bonheur se mesure en harmonie avec la nature.",
    highlights: [
      "Ascension VIP matinale jusqu'au célèbre monastère de la Tanière du Tigre (Taktsang)",
      "Bénédiction privée par un Lama de haut rang dans un dzong historique",
      "Hébergement de luxe dans les lodges Como Uma ou Aman Kora",
      "Dîner impérial privé dans les ruines du fort Drukgyel"
    ],
    duration: "9 Jours / 8 Nuits",
    priceEstimate: "9 800 € / pers.",
    bestSeason: "Octobre à Décembre",
    coordinates: "27.4287° N, 89.4184° E"
  },
  {
    id: "rajasthan",
    title: "Udaipur & Jodhpur, Inde",
    subtitle: "Rêve de Maharajas",
    country: "Inde",
    category: "luxe",
    categoryLabel: "Luxe & Noblesse",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200",
    description: "Un voyage dans le temps pour goûter à la splendeur des anciens rois du Rajasthan. Des palais flottants d'Udaipur aux remparts d'azur de Jodhpur, chaque étape de cette échappée célèbre l'opulence impériale.",
    highlights: [
      "Privatisation nocturne du Lake Palace à Udaipur pour une croisière royale",
      "Survol exclusif en montgolfière au lever du soleil sur le fort de Mehrangarh",
      "Dîner somptueux au son de joueurs de sitar dans la cour des miroirs du palais",
      "Accès aux appartements privés du Maharaja actuel avec guide historien"
    ],
    duration: "11 Jours / 10 Nuits",
    priceEstimate: "7 900 € / pers.",
    bestSeason: "Novembre à Février",
    coordinates: "24.5854° N, 73.7125° E"
  }
];

export const BespokeServices: Service[] = [
  {
    id: "custom",
    title: "Itinéraires sur mesure",
    description: "Chaque voyage est une pièce unique, sculptée selon vos désirs les plus profonds pour une expérience authentique.",
    iconName: "Sparkles"
  },
  {
    id: "exclusive",
    title: "Réservations exclusives",
    description: "Accédez aux établissements les plus secrets et raffinés de la planète, soigneusement sélectionnés par nos experts.",
    iconName: "ShieldCheck"
  },
  {
    id: "support",
    title: "Assistance VIP 24/7",
    description: "Une conciergerie dédiée à votre disposition à chaque instant de votre périple pour une sérénité totale.",
    iconName: "Compass"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "bhutan-couple",
    quote: "Evasia a su capturer l'essence même de ce que nous recherchions : un équilibre parfait entre découverte culturelle et repos absolu.",
    author: "Hélène & Jean-Pierre D.",
    trip: "Expédition d'Exception au Bhoutan"
  },
  {
    id: "bali-solo",
    quote: "Une renaissance spirituelle. Des rituels sacrés aux villas surplombant la jungle d'Ubud, chaque instant s'est révélé d'une fluidité divine.",
    author: "Marc-Antoine R.",
    trip: "Retraite Holistique à Bali"
  },
  {
    id: "kyoto-lovers",
    quote: "Partager l'intimité d'une geisha et loger dans un sanctuaire caché de Kyoto restera à jamais gravé dans notre mémoire familiale.",
    author: "Sophie & Pierre-Alexandre J.",
    trip: "Sanctuaires Impériaux du Japon"
  }
];
