export interface OngoingProjectCard {
  slug: string;
  href: string;
  name: string;
  coverImage: string;
  logoImage: string;
  taglineLine1: string;
  taglineLine2: string;
  location: string;
}

export interface ProjectStat {
  value: string;
  hasPlus?: boolean;
  label: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  span: "col-7" | "col-5" | "col-12" | "col-6";
}

export interface FloorPlanItem {
  title: string;
  image: string;
}

export interface AmenityGroup {
  title: string;
  items: string[];
}

export interface ProjectDetailData {
  slug: "goda-spandan" | "indiramainagar";
  pageTitle: string;
  heroBackground: string;
  heroLogo: string;
  heroLogoAlt: string;
  brochureHref: string;
  brochureLabel: string;
  overviewImage: string;
  overviewImageAlt: string;
  stats: ProjectStat[];
  badgeImage?: string;
  badgeAlt?: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  siteAddressPinImage: string;
  siteAddressText: string;
  siteAddressMapLink: string;
  reraImage?: string;
  reraAlt?: string;
  architectCredit?: string;
  walkthroughVideo?: {
    sectionHeading: string;
    videoSrc: string;
    posterSrc: string;
    caption: string;
  };
  galleryImages: GalleryImage[];
  floorPlansHeading: string;
  floorPlans: FloorPlanItem[];
  amenities: AmenityGroup[];
  masterLayoutImage: string;
  masterLayoutHeading: string;
  locationMapEmbedUrl: string;
  mapPlanImage?: string;
  mapPlanHeading?: string;
  showWalkthroughSection: boolean;
  show3DModel?: boolean;
}

export const ONGOING_PROJECTS_SECTION = {
  heading: "ONGOING PROJECTS",
  subtitle:
    "Core values of trust, innovation and quality define portfolio of projects",
  projects: [
    {
      slug: "goda-spandan",
      href: "/goda-spandan",
      name: "Goda Spandan",
      coverImage: "/projects/goda-spandan/godda.webp",
      logoImage: "/projects/goda-spandan/goda.webp",
      taglineLine1: "WE BUILD WITH STEEL, STONE & CEMENT",
      taglineLine2: "BUT WE START WITH VISION",
      location:
        "Near Someshwar Temple, River Front, Gangapur Road, Nashik",
    },
    {
      slug: "indiramainagar",
      href: "/indiramainagar",
      name: "Indira Mai Nagar",
      coverImage: "/projects/imn/gallery/01.webp",
      logoImage: "/projects/imn/imn-logo-white.png",
      taglineLine1: "THOUGHTFULLY PLANNED PLOTS & COMMUNITY LIVING",
      taglineLine2: "CRAFTED FOR GENERATIONS",
      location: "Tal. Shahada, Dist. Nandurbar, Maharashtra",
    },
  ] satisfies OngoingProjectCard[],
};

export const GODA_SPANDAN_DATA: ProjectDetailData = {
  slug: "goda-spandan",
  pageTitle:
    "Goda Spandan - Ongoing 4bhk residential flats in Nashik | Patil Group",
  heroBackground: "/projects/goda-spandan/gallery/q4.webp",
  heroLogo: "/projects/goda-spandan/goda.webp",
  heroLogoAlt: "Goda Spandan - Earth's Beautiful Secret",
  brochureHref: "/projects/goda-spandan/goda-spandan-brochure.pdf",
  brochureLabel: "Brochure",
  overviewImage: "/projects/goda-spandan/goda-overview.jpg",
  overviewImageAlt: "Goda Spandan Riverfront Overview",
  stats: [
    { value: "36", label: "Floors" },
    { value: "400", label: "Feet High" },
    { value: "100", hasPlus: true, label: "Lifestyle Amenities" },
    { value: "145", label: "4BHK Luxury Unit" },
  ],
  badgeImage: "/projects/goda-spandan/igbc-badge.png",
  badgeAlt: "IGBC Pre-certified for Design Platinum",
  overviewHeading:
    "REWARD YOURSELF WITH THE GIFT OF LUXURY AT IT'S PINNACLE",
  overviewParagraphs: [
    "At Goda Spandan, you will experience magnificent 4BHK apartments accompanied by Godavari's holy water and surrounded by lush foliage. Here, you and your family will enjoy the grandeur living space that blurs the line between indoor and outdoor",
    "Each apartment in Goda Spandan is positioned and designed in a way to compliment the flexibility of choice; to the most splendid sight in town. Relish being in the lap of nature, and encounter the ever-changing city skyline by just turning around.",
    "\"Sky is no longer the limit\". At Goda Spandan, experience living in the clouds as you watch the city run at a glance. Explore beyond the realms of possibilities with the elevated height. Be an audience to the performance of nature; watch the clouds dance as they change their appearance and the river sing as it gushes beneath you.",
  ],
  siteAddressPinImage: "/projects/goda-spandan/apartment.webp",
  siteAddressText:
    "Godaspandan, Near Someshwar Temple, Gangapur Road, Nashik - 422013",
  siteAddressMapLink: "https://goo.gl/maps/XFjjyYf2uFvPgqNc9",
  reraImage: "/projects/goda-spandan/goda-registration.webp",
  reraAlt: "MahaRERA Registration No : P51600031017",
  showWalkthroughSection: false,
  galleryImages: [
    {
      src: "/projects/goda-spandan/goda-overview.jpg",
      alt: "Goda Spandan Riverfront Panorama",
      span: "col-7",
    },
    {
      src: "/projects/goda-spandan/gallery/q1.webp",
      alt: "Goda Spandan Exterior Architecture",
      span: "col-5",
    },
    {
      src: "/projects/goda-spandan/gallery/q4.webp",
      alt: "Goda Spandan Landscaped Podium",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q6.webp",
      alt: "Goda Spandan Evening View",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q7.webp",
      alt: "Goda Spandan Grand Elevation",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q8.webp",
      alt: "Goda Spandan Terrace Deck",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q9.webp",
      alt: "Goda Spandan Lounge & Amenities",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q10.webp",
      alt: "Goda Spandan Swimming Pool",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q14.webp",
      alt: "Goda Spandan Living Space",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q15.webp",
      alt: "Goda Spandan Balcony Sit-out",
      span: "col-12",
    },
    {
      src: "/projects/goda-spandan/gallery/q22.webp",
      alt: "Goda Spandan Interior Detail",
      span: "col-6",
    },
    {
      src: "/projects/goda-spandan/gallery/q24.webp",
      alt: "Goda Spandan Master Suite",
      span: "col-6",
    },
    {
      src: "/projects/goda-spandan/gallery/q25.webp",
      alt: "Goda Spandan Dining & Living",
      span: "col-6",
    },
    {
      src: "/projects/goda-spandan/gallery/q31.webp",
      alt: "Goda Spandan Recreational Court",
      span: "col-6",
    },
    {
      src: "/projects/goda-spandan/gallery/q26.webp",
      alt: "Goda Spandan Sky Deck",
      span: "col-6",
    },
    {
      src: "/projects/goda-spandan/gallery/q30.webp",
      alt: "Goda Spandan Landscape Walkway",
      span: "col-6",
    },
  ],
  floorPlansHeading: "FLOOR PLANS",
  floorPlans: [
    {
      title: "A Wing 4BHK 101-2901",
      image: "/projects/goda-spandan/floorplan/t1.webp",
    },
    {
      title: "B Wing 4BHK 101-2901",
      image: "/projects/goda-spandan/floorplan/f2.webp",
    },
    {
      title: "B Wing 4BHK 102-2902",
      image: "/projects/goda-spandan/floorplan/f3.webp",
    },
    {
      title: "C Wing 4BHK 101-2901",
      image: "/projects/goda-spandan/floorplan/f4.webp",
    },
    {
      title: "C Wing 4BHK 102-2902",
      image: "/projects/goda-spandan/floorplan/f5.webp",
    },
  ],
  amenities: [
    {
      title: "PODIUM FLOOR AMENITIES",
      items: [
        "Business centre",
        "Conference room",
        "Accounts office",
        "Admin office",
        "Ladies gymnasium",
        "Ladies salon and spa",
        "Gents gymnasium",
        "Gents salon & spa",
        "Senior citizen’s area",
        "Jogging track",
        "River view deck",
        "Outdoor seating",
        "Mini-theatre",
        "Indoor games",
        "Billiard room",
        "Card room",
        "Baby’s day care",
        "Laundry",
      ],
    },
    {
      title: "SOUTH SIDE PODIUM AMENITIES",
      items: [
        "Heated swimming pool",
        "Rain shower dome",
        "Outdoor screen",
        "Baby pool",
        "Changing rooms",
        "Whirlpool bath",
        "Party lawn with performance stage",
      ],
    },
    {
      title: "RECREATIONAL FLOOR ONE AMENITIES",
      items: [
        "Open gym",
        "Fitness lounge",
        "Mini golf",
        "Outdoor bowling alley",
        "Children play area",
        "Creative art studio",
        "Clay room",
        "Video games",
        "Snakes and ladders",
        "Ludo",
        "Hopscotch",
        "Crossword",
        "Archery",
        "Building block",
        "Ring throw",
      ],
    },
    {
      title: "RECREATIONAL FLOOR TWO AMENITIES",
      items: [
        "Open library",
        "Internet cafe",
        "Foot reflexology",
        "Party area",
        "Kitchen & juice bar area",
        "Event lawn",
        "Aroma garden",
        "Meditation zone",
        "Quarantine zone",
      ],
    },
    {
      title: "D WING AMENITIES",
      items: [
        "Restaurant & Mocktail bar",
        "Garden restaurant",
        "Badminton court",
        "Community kitchen",
        "Guest rooms",
        "Multi-purpose court",
        "Table tennis hall",
        "Squash court",
      ],
    },
    {
      title: "TERRACE AMENITIES",
      items: [
        "Green gym",
        "Yoga zone",
        "Walking track with music system",
        "Terrace lounge",
        "Hopscotch",
        "Reflexology path",
        "Cooling mist pod",
        "River view deck",
        "City view deck",
        "Sky deck",
        "Binoculars point at 400’ height",
        "Solar roof (net metering)",
      ],
    },
    {
      title: "ANCILLARY AMENITIES",
      items: [
        "Spacious entrance lobby",
        "Grand driveway",
        "Car lift",
        "Guest car parking",
        "Electric charging station for vehicle",
        "Driver's room",
        "Gas pipeline",
        "High-speed elevators",
        "Property manager services",
        "Service elevators",
        "Optimum lighting system (common area)",
      ],
    },
    {
      title: "LIFESTYLE AMENITIES",
      items: [
        "Hot water system",
        "Fibre to home",
        "Luggage carrier",
        "Wheelchair & stretcher",
        "Vegetable & fruit vendor point",
        "Housekeeping station",
        "Safety & Security",
        "Fire fighting system",
        "Security cabin",
        "Multi-layer security",
        "CCTV surveillance for common areas",
        "Generator backup for common area",
        "First aid & emergency setup",
      ],
    },
    {
      title: "ECO FRIENDLY AMENITIES",
      items: [
        "Garbage chute",
        "Sewage treatment plant",
        "Rainwater harvesting",
      ],
    },
    {
      title: "INTERNAL AMENITIES",
      items: [
        "Vitrified tile flooring",
        "System windows with performance glass",
        "Fully air-conditioned apartments",
        "False ceiling in gypsum board",
        "Acrylic paint for exterior",
        "Kitchen platform top in Granite",
        "Quartz with Stainless steel sink",
        "Main entrance with Video door phone",
        "Digital lock for main door",
        "Concealed wiring with modular switches",
        "Provision for inverter wiring",
        "Wooden look false ceiling in deck",
        "Glass railing in sit out",
        "Fire sprinklers in all rooms",
        "7’ height tiles dado in toilets",
        "Window sill in granite / vitrified slab",
        "Gypsum finish internal walls with plastic paint",
        "Laminated flush doors with elegant fittings",
        "Designer’s bathroom with state-of-the-art sanitary fixtures",
      ],
    },
  ],
  masterLayoutImage: "/projects/goda-spandan/master-layout.webp",
  masterLayoutHeading: "MASTER LAYOUT PLAN",
  locationMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.695964552921!2d73.72534187397842!3d20.021271221620786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddedca96d7ccd9%3A0x3c82ee092ac7875d!2sGoda%20Spandan%20by%20Patil%20Shah%20Housing!5e0!3m2!1sen!2sin!4v1714637309589!5m2!1sen!2sin",
  mapPlanImage: "/projects/goda-spandan/plan.png",
  mapPlanHeading: "MAP PLAN",
};

export const INDIRA_MAI_NAGAR_DATA: ProjectDetailData = {
  slug: "indiramainagar",
  pageTitle:
    "Indira Mai Nagar - Planned Residential Layout in Shahada | Patil Group",
  heroBackground: "/projects/imn/gallery/03.webp",
  heroLogo: "/projects/imn/imn-logo-white.png",
  heroLogoAlt: "इंदिरा माई नगर - INDIRA MAI NAGAR",
  brochureHref: "/projects/imn/imn-brochure.pdf",
  brochureLabel: "Brochure",
  overviewImage: "/projects/imn/imn-cover.png",
  overviewImageAlt: "Indira Mai Nagar Project Cover - Patil Group Since 1982",
  stats: [
    { value: "99", hasPlus: true, label: "Planned Plots & Zones" },
    { value: "30", label: "Mtr Wide R.P. Road" },
    { value: "24", label: "Mtr & 15M Wide Roads" },
    { value: "100", hasPlus: true, label: "Solar & Green Living" },
  ],
  overviewHeading:
    "A THOUGHTFULLY PLANNED TOWNSHIP FOR GENERATIONS IN SHAHADA",
  overviewParagraphs: [
    "Indira Mai Nagar (इंदिरा माई नगर) by Patil Group (Since 1982) brings thoughtfully designed residential plots, wide internal avenues, landscaped community parks, and dedicated amenity spaces to Tal. Shahada, Dist. Nandurbar.",
    "Connected directly by 30.00m R.P. Road, 24.00m wide road, and 15.00m wide Shiv Road, the master plan balances effortless vehicular circulation with tree-lined walkways, a serene temple & amphitheater plaza, lotus fountain courtyard, open-air gym, and children's sports turf.",
    "Designed by Architect Ishan Patil with solar-powered site office facilities, dedicated visitor parking, and well-proportioned plots, Indira Mai Nagar offers families a secure, future-ready address crafted with Patil Group's signature quality and trust. Explore the interactive 3D scale model below to inspect the entrance welcome arch, road hierarchy, temple & amphitheater courtyard, sports turf, and solar clubhouse from every angle.",
  ],
  siteAddressPinImage: "/projects/goda-spandan/apartment.webp",
  siteAddressText:
    "Indira Mai Nagar, Tal. Shahada, Dist. Nandurbar, Maharashtra",
  siteAddressMapLink:
    "https://www.google.com/maps/search/?api=1&query=Shahada+Nandurbar+Maharashtra",
  architectCredit: "Project By: PATIL GROUP (Since 1982) | Architect: ISHAN PATIL",
  showWalkthroughSection: true,
  show3DModel: true,
  walkthroughVideo: {
    sectionHeading: "ADVERTISING VIDEO & WALKTHROUGH",
    videoSrc: "/projects/imn/imn-walkthrough.mp4",
    posterSrc: "/projects/imn/imn-cover.png",
    caption:
      "Experience the complete 3D layout walkthrough of Indira Mai Nagar — featuring the grand welcome gate, wide tree-lined roads, temple plaza, amphitheater, lotus fountain, sports turf, and clubhouse.",
  },
  galleryImages: [
    {
      src: "/projects/imn/gallery/01.webp",
      alt: "Indira Mai Nagar Grand Welcome Entrance Gate",
      span: "col-7",
    },
    {
      src: "/projects/imn/gallery/02.webp",
      alt: "Indira Mai Nagar Aerial Master Overview",
      span: "col-5",
    },
    {
      src: "/projects/imn/gallery/03.webp",
      alt: "Indira Mai Nagar Full Township Bird's Eye View",
      span: "col-12",
    },
    {
      src: "/projects/imn/gallery/04.webp",
      alt: "Indira Mai Nagar Plot & Road Network Layout",
      span: "col-12",
    },
    {
      src: "/projects/imn/gallery/05.webp",
      alt: "Solar-Powered Clubhouse & Visitor Parking",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/06.webp",
      alt: "Clubhouse Lawn & Landscaped Seating",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/07.webp",
      alt: "Shaded Sit-Out Veranda & Garden Walkway",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/08.webp",
      alt: "Site Office Lounge & 3D Scale Model Display",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/09.webp",
      alt: "Consultation Room & Model Showcase",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/10.webp",
      alt: "Solar Clubhouse Exterior & Palm Avenue",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/11.webp",
      alt: "Top View of Children's Play Park & Football Turf",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/12.webp",
      alt: "Mini Football Turf & Kids Play Zone",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/13.webp",
      alt: "Open-Air Fitness Gym & Flag Hoisting Stage",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/14.webp",
      alt: "Central Amphitheater & Pergola Garden",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/15.webp",
      alt: "Community Temple & Peaceful Courtyard",
      span: "col-6",
    },
    {
      src: "/projects/imn/gallery/16.webp",
      alt: "Lotus Fountain Plaza & Senior Citizen Sit-Out",
      span: "col-6",
    },
  ],
  floorPlansHeading: "LAYOUT & PLAN VIEWS",
  floorPlans: [
    {
      title: "Project Cover & Branding Sheet",
      image: "/projects/imn/imn-cover.png",
    },
    {
      title: "Aerial Layout Plan — East & North View",
      image: "/projects/imn/gallery/02.webp",
    },
    {
      title: "Aerial Layout Plan — Full Plot Distribution",
      image: "/projects/imn/gallery/04.webp",
    },
  ],
  amenities: [
    {
      title: "COMMUNITY & SPIRITUAL PLAZA",
      items: [
        "Grand entrance welcome arch",
        "Dedicated community temple",
        "Central amphitheater & stage",
        "Lotus fountain courtyard",
        "Shaded pergola garden walk",
        "Flag hoisting cultural podium",
        "Senior citizen sit-out benches",
        "Landscaped central green park",
      ],
    },
    {
      title: "SPORTS, FITNESS & KIDS ZONE",
      items: [
        "Mini football turf court",
        "Outdoor open-air gymnasium",
        "Children's play park & slides",
        "Stepping-stone jogging path",
        "Paved pedestrian walkways",
        "Multi-activity open space",
      ],
    },
    {
      title: "INFRASTRUCTURE & ECO AMENITIES",
      items: [
        "30.00 m wide R.P. road frontage",
        "24.00 m & 15.00 m wide approach roads",
        "9.00 m wide internal layout roads",
        "Solar-powered site office & clubhouse",
        "Dedicated visitor car parking bay",
        "Tree-lined avenues & street lighting",
        "97 & 98–99 dedicated amenity & open plots",
        "Designed by Architect Ishan Patil",
      ],
    },
  ],
  masterLayoutImage: "/projects/imn/gallery/04.webp",
  masterLayoutHeading: "MASTER LAYOUT PLAN",
  locationMapEmbedUrl:
    "https://www.google.com/maps?q=Shahada,+Nandurbar,+Maharashtra&output=embed",
};
