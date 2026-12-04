// Concert programs shared with guests (e.g. via SMS).
// Each entry becomes a page: https://vecghana.com/programs/<slug>
// Add new concerts to the top of the list.

export interface ProgramSection {
  title: string;
  subtitle?: string;
  items: string[];
}

export interface ConcertProgram {
  slug: string;
  title: string;
  edition: string;
  dateInfo: string;
  location: string;
  poster: string;
  pdf: string;
  welcome: string[];
  signOff: string;
  sections: ProgramSection[];
  hashtag: string;
}

export const concertPrograms: ConcertProgram[] = [
  {
    slug: "christmas-in-africa-2026",
    title: "Christmas in Africa",
    edition: "Feliz Navidad XIII",
    dateInfo: "Friday, 4th December 2026 • 5:00 PM",
    location: "Victory Bible Church Int., Awoshie Baah Yard",
    poster: "/images/feliz-navidad-xiii-portrait.jpg",
    pdf: "/programs/christmas-in-africa-2026.pdf",
    welcome: [
      "Welcome to Feliz Navidad XIII.",
      "This year, our theme is Christmas in Africa. Across our continent, the birth of Christ is celebrated in many languages, rhythms and colours: carols sung in local tongues, drums and dance in church, families gathered in their finest traditional wear, and the joy of a season that brings everyone home.",
      "Tonight, we take you on that journey. From Ghana to Nigeria, Kenya, South Africa and beyond, we celebrate the sounds and cultures that make an African Christmas truly special, with choral music, highlife, drama and musical performances presented with the University of Ghana School of Performing Arts.",
      "But Christmas is also about giving. Santa will be gifting various people in the auditorium, and through our partnership with Rafiki we are reaching out to children who need a friend this season.",
      "So sit back, sing along, dance when the drums call you and celebrate with us the greatest gift of all: Christ, born for all nations.",
    ],
    signOff: "Merry Christmas, and Afrenhyia pa!",
    sections: [
      {
        title: "Program Outline",
        items: [
          "MC Opening",
          "Opening Prayer – The Rev Stephen Obeng Amoako",
          "Welcome Address – Executive Chairman (introduces the Rafiki team)",
          "Address by Team from Rafiki",
          "Brief on theme and introduction of performance – Prof. Patrick Addaquay",
          "Drama/Musical Performance – VEC in collaboration with UG School of Performing Arts",
          "MC introduces Santa",
          "Santa Session 1 – Kids (the choir will be gifting all kids in the auditorium)",
          "Fundraising by Anthony Abaka-Amuah Esq",
        ],
      },
      {
        title: "Sankofa Experience",
        subtitle: "Distant Members, Alumni & Diaspora",
        items: [
          "Offertory/Highlife",
          "Santa Session 2 – Main giftings",
          "Vote of thanks – Director Events, Maame Serwaa",
          "Closing Prayer",
        ],
      },
    ],
    hashtag: "#ChristmasInAfrica",
  },
];

export function getConcertProgram(slug: string): ConcertProgram | undefined {
  return concertPrograms.find((program) => program.slug === slug);
}
