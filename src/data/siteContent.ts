export interface DropdownSubItem {
  label: string;
  description?: string;
  action:
    | { type: "scroll"; target: string }
    | { type: "route"; href: string }
    | { type: "slide"; target: string; slideIndex: number }
    | { type: "milestone"; milestoneName: string }
    | { type: "modal"; modalKey: ModalKey };
}

export interface NavItem {
  label: string;
  href?: string;
  dropdownItems?: DropdownSubItem[];
  modalKey?: ModalKey;
}

export type ModalKey =
  | "about-nashik"
  | "goda-spandan"
  | "prangan"
  | "testimonials"
  | "events"
  | "careers";

export interface ModalContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  animateCount?: boolean;
}

export interface CarouselSlide {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
}

export interface MilestoneItem {
  name: string;
  image: string;
  alt: string;
}

export const WHATSAPP_NUMBER_DISPLAY = "+91 95798 19161";
export const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=919579819161&text=Hello,can%20you%20share%20your%20project%20details.....";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#top" },
  {
    label: "About",
    dropdownItems: [
      {
        label: "A Brief About Us",
        description: "35+ years building with conscience",
        action: { type: "scroll", target: "#about" },
      },
      {
        label: "Patil Group Legacy",
        description: "Since 1982 / 1990 residential excellence",
        action: { type: "slide", target: "#vision-policy", slideIndex: 0 },
      },
      {
        label: "Our Vision",
        description: "Design, innovation & execution",
        action: { type: "slide", target: "#vision-policy", slideIndex: 1 },
      },
      {
        label: "Our Policy",
        description: "Quality workmanship & timely delivery",
        action: { type: "slide", target: "#vision-policy", slideIndex: 2 },
      },
      {
        label: "About Nashik",
        description: "Prime residential corridors",
        action: { type: "modal", modalKey: "about-nashik" },
      },
    ],
  },
  {
    label: "Ongoing Projects",
    dropdownItems: [
      {
        label: "All Ongoing Projects",
        description: "Explore our current developments",
        action: { type: "scroll", target: "#ongoing-projects" },
      },
      {
        label: "Goda Spandan",
        description: "Near Someshwar Temple, Gangapur Road, Nashik",
        action: { type: "route", href: "/goda-spandan" },
      },
      {
        label: "Indira Mai Nagar",
        description: "Tal. Shahada, Dist. Nandurbar, Maharashtra",
        action: { type: "route", href: "/indiramainagar" },
      },
    ],
  },
  {
    label: "Completed Projects",
    dropdownItems: [
      {
        label: "All Company Milestones",
        description: "View all 11 landmark developments",
        action: { type: "scroll", target: "#milestones" },
      },
      {
        label: "Patil Nest",
        action: { type: "milestone", milestoneName: "Patil Nest" },
      },
      {
        label: "Patil Parichay",
        action: { type: "milestone", milestoneName: "Patil Parichay" },
      },
      {
        label: "Rajgruhi",
        action: { type: "milestone", milestoneName: "Rajgruhi" },
      },
      {
        label: "Patil Park",
        action: { type: "milestone", milestoneName: "Patil Park" },
      },
      {
        label: "Patil Prestige",
        action: { type: "milestone", milestoneName: "Patil Prestige" },
      },
      {
        label: "Patil Plaza",
        action: { type: "milestone", milestoneName: "Patil Plaza" },
      },
      {
        label: "Patil Classic",
        action: { type: "milestone", milestoneName: "Patil Classic" },
      },
      {
        label: "Patil Garden",
        action: { type: "milestone", milestoneName: "Patil Garden" },
      },
      {
        label: "Patil Estate",
        action: { type: "milestone", milestoneName: "Patil Estate" },
      },
      {
        label: "Ekaant",
        action: { type: "milestone", milestoneName: "Ekaant" },
      },
      {
        label: "Prangan",
        action: { type: "milestone", milestoneName: "Prangan" },
      },
    ],
  },
  {
    label: "Testimonials",
    dropdownItems: [
      {
        label: "Homeowner Stories",
        description: "Trusted by 800+ happy families",
        action: { type: "modal", modalKey: "testimonials" },
      },
      {
        label: "Our 1.2M Sq.Ft. Track Record",
        description: "Explore our numbers & legacy",
        action: { type: "scroll", target: "#about" },
      },
    ],
  },
  {
    label: "Events",
    dropdownItems: [
      {
        label: "Milestone Launches & Handovers",
        description: "Celebrations across Nashik communities",
        action: { type: "modal", modalKey: "events" },
      },
      {
        label: "Completed Landmarks",
        description: "Browse project milestones",
        action: { type: "scroll", target: "#milestones" },
      },
    ],
  },
  { label: "Careers", modalKey: "careers" },
  { label: "Contact Us", href: "#contact-footer" },
];

export const MODAL_CONTENTS: Record<ModalKey, ModalContent> = {
  "about-nashik": {
    eyebrow: "Location & Growth",
    title: "About Nashik",
    subtitle: "Maharashtra's serene growth hub along the Godavari",
    paragraphs: [
      "Known for its pleasant year-round climate, lush green corridors, and thriving educational and industrial ecosystem, Nashik blends tranquil living with modern urban infrastructure.",
      "Patil Group has thoughtfully transformed premier localities including Gangapur Road, Serene Meadows, and Tilak Wadi into coveted residential addresses and commercial spaces.",
    ],
    highlights: [
      "Gangapur Road & Someshwar Belt",
      "Serene Meadows Green Residential Corridor",
      "Seamless Connectivity to Mumbai & Pune Highways",
    ],
    ctaLabel: "Inquire on WhatsApp",
    ctaHref: WHATSAPP_HREF,
  },
  "goda-spandan": {
    eyebrow: "Featured Residence",
    title: "Goda Spandan",
    subtitle: "Near Someshwar Temple, Gangapur Road, Nashik - 422013",
    paragraphs: [
      "Set beside the tranquil Godavari riverfront near Someshwar Temple on Gangapur Road, Goda Spandan combines expansive river views with refined contemporary architecture.",
      "Crafted with eco-friendly construction techniques, spacious decks, and thoughtful ventilation for modern family living.",
    ],
    highlights: [
      "Prime Gangapur Road Riverfront Address",
      "Spacious Decks & Insightful Floor Plans",
      "Registered Office Location — Direct Site Assistance",
    ],
    ctaLabel: "Request Floor Plan on WhatsApp",
    ctaHref: WHATSAPP_HREF,
  },
  prangan: {
    eyebrow: "Residential Apartment",
    title: "Prangan — Life Under The Stars",
    subtitle: "Serene Meadows, Gangapur Road, Nashik",
    paragraphs: [
      "Located in the lush green Serene Meadows on Gangapur Road, Prangan is a state-of-the-art residential apartment community designed with luxurious amenities and serene open spaces.",
      "Equipped with full power backup for lift and common areas, quality workmanship, and timely execution backed by Patil Group's 35+ year legacy.",
    ],
    highlights: [
      "Lush Green Serene Meadows Neighborhood",
      "Power Backup for Lift & Common Areas",
      "Luxury Amenities & Eco-Conscious Design",
    ],
    ctaLabel: "Get Brochure on WhatsApp",
    ctaHref: WHATSAPP_HREF,
  },
  testimonials: {
    eyebrow: "800+ Happy Families",
    title: "Homeowner Testimonials",
    subtitle: "Built on trust, integrity, and timely delivery since 1990",
    paragraphs: [
      "\"Owning a home crafted by Patil Group gave our family peace of mind from booking through possession. Every detail—from layout ventilation to common area finishes—exceeded expectations.\"",
      "\"Transparent communication, statutory compliance, and enduring construction quality are why our extended family has trusted Patil Group across generations in Nashik.\"",
    ],
    highlights: [
      "800+ Families Across Nashik",
      "12,00,000+ Sq.Ft. Delivered",
      "35+ Years of Timely Handovers",
    ],
    ctaLabel: "Connect With Sales Team",
    ctaHref: WHATSAPP_HREF,
  },
  events: {
    eyebrow: "Community & Heritage",
    title: "Events & Milestones",
    subtitle: "Celebrating 35+ years of building Nashik landmarks",
    paragraphs: [
      "From foundation-stone ceremonies to vibrant key-handover celebrations across Patil Nest, Patil Prestige, Ekaant, and Prangan, every milestone brings new families together.",
      "Stay connected with our team for upcoming community gatherings, site visits, and project launch previews.",
    ],
    highlights: [
      "11 Iconic Residential & Commercial Landmarks",
      "Guided Site Tours Along Gangapur Road",
      "Resident Community Celebrations",
    ],
    ctaLabel: "Schedule a Visit on WhatsApp",
    ctaHref: WHATSAPP_HREF,
  },
  careers: {
    eyebrow: "Join Our Team",
    title: "Careers at Patil Group",
    subtitle: "Build spaces that stand the test of time",
    paragraphs: [
      "We are always looking for passionate civil engineers, site supervisors, architects, project coordinators, and real-estate sales professionals who share our commitment to quality and integrity.",
      "Share your resume with our HR desk at patilgroup.india@gmail.com or reach out directly via WhatsApp.",
    ],
    highlights: [
      "Civil Engineering & Project Management",
      "Architecture & Quality Assurance",
      "Client Relations & Real Estate Sales",
    ],
    ctaLabel: "Apply via WhatsApp",
    ctaHref: WHATSAPP_HREF,
  },
};

export const HERO_CONTENT = {
  headingLine1: "WE BUILD WITH STEEL, STONE & CEMENT",
  headingLine2: "BUT WE START WITH VISION",
  subtitle:
    "The essence of luxury is to enjoy your time and to have the freedom of choice.",
  ctaLabel: "Know More",
  ctaHref: "#about",
  backgroundImage: "/images/deck.jpg",
};

export const ABOUT_CONTENT = {
  sinceLabel: "Since",
  sinceYear: "1990",
  yearsNumber: "35",
  yearsText: "Years Experience",
  image: "/images/exp.jpg",
  eyebrow: "A Brief About Us",
  heading: "WHEN WE BUILD, WE BUILD WITH A CONSCIENCE",
  description:
    "We don't just build homes and office spaces, we build a whole new world that re-defines the way people live, work and play. That means creating insightful designs that reflect the essence of the modern world.",
  ctaLabel: "Read More",
  ctaHref: "#vision-policy",
  stats: [
    { value: 1200000, label: "SQ.FT.", animateCount: true },
    { value: 800, suffix: " +", label: "FAMILIES", animateCount: true },
    { value: 1990, label: "INCEPTION", animateCount: false },
  ] satisfies StatItem[],
};

export const VISION_POLICY_SLIDES: CarouselSlide[] = [
  {
    eyebrow: "ABOUT",
    title: "PATIL GROUP",
    body: "Patil Group is one of Nashik's top builders and developers with over thirty five years of expertise in building luxurious residential projects. Incepted in 1990, the group has advocated insightful designs, eco-friendly construction techniques and alluring spaces at mesmerizing locations. Each home is built with kinship and a generous sprinkle of innovation. The company has established itself on the foundation of timely and quality executions, distinctive ideas and trust. Working on diverse projects, the company has proudly made its mark as one of the most prestigious real-estate companies in Nashik. Our commitment to excellence has converted various locations in Nashik into luxury homes and commercial spaces.",
    image: "/images/v1.jpg",
  },
  {
    eyebrow: "OUR",
    title: "VISION",
    body: "For most people, home is not just about four walls shaped with bricks and cement, but a world where love resides, memories are created and a foundation of a lifetime is being laid. Being a responsible real estate developer, the Group takes responsibility to provide them with luxurious residential apartments, complimented with the highest standard of design, innovation, and execution. Built on the foundation of trust, integrity, customer-centric approach and perfection, the company’s work always displays its core values. All this makes the experience of owning a Patil Group property comparable with none.",
    image: "/images/v1.jpg",
  },
  {
    eyebrow: "OUR",
    title: "POLICY",
    body: "We are committed to develop and construct aesthetically designed and economically viable residential establishments by understanding the needs & expectations of interested parties aiming for total customer satisfaction. To construct and deliver projects with quality workmanship & in stipulated timeframe. To comply with applicable statutory and regulatory norms & protect consumer interest. To create value in every project we develop & compete on product differentiation rather than price.. To provide exceptional customer service, reliability & customer satisfaction. Power back up for lift and common areas. Our latest Residential project Prangan, located in the lush green Serene Meadows, Gangapur Road is a state of art Residential Apartment with luxurious amenities.",
    image: "/images/v1.jpg",
  },
];

export const MILESTONES_CONTENT = {
  heading: "COMPANY MILESTONES",
  subtitle:
    "Patil Group has become synonymous with quality, timely executions, customer satisfaction and most importantly, unique innovations.",
  rows: [
    [
      {
        name: "Patil Nest",
        image: "/images/milestones/patil-nest-w.png",
        alt: "Patil Nest - Bungalows & Row Houses",
      },
      {
        name: "Patil Parichay",
        image: "/images/milestones/patil-parichay-w.png",
        alt: "Patil Parichay - Your Dream",
      },
      {
        name: "Rajgruhi",
        image: "/images/milestones/patil-rajgruhi.png",
        alt: "Rajgruhi - Tilak Wadi",
      },
    ],
    [
      {
        name: "Patil Park",
        image: "/images/milestones/patil-park-w.png",
        alt: "Patil Park - A Class Apart",
      },
      {
        name: "Patil Prestige",
        image: "/images/milestones/patil-prestige-w.png",
        alt: "Patil Prestige - The Green Colony",
      },
      {
        name: "Patil Plaza",
        image: "/images/milestones/patil-plaza-w.png",
        alt: "Patil Plaza - One Stop Shopping",
      },
    ],
    [
      {
        name: "Patil Classic",
        image: "/images/milestones/patil-classic-w.png",
        alt: "Patil Classic - The Art of Fine Living!",
      },
      {
        name: "Patil Garden",
        image: "/images/milestones/patil-garden-w.png",
        alt: "Patil Garden - Luxurious Flats & Row Houses",
      },
      {
        name: "Patil Estate",
        image: "/images/milestones/patil-estate-w.png",
        alt: "Patil Estate - A Complete World",
      },
    ],
  ] as MilestoneItem[][],
  bottomRow: [
    {
      name: "Ekaant",
      image: "/images/milestones/patil-ekaant-w.png",
      alt: "ekaant - Move In With Nature",
    },
    {
      name: "Prangan",
      image: "/images/milestones/patil-prangan.png",
      alt: "Prangan - Life Under The Stars.",
    },
  ] as MilestoneItem[],
};

export const FOOTER_CONTENT = {
  bio: "Patil Group is one of Nashik's top builders and developers with over thirty five years of expertise in building luxurious residential projects. Incepted in 1990, the group has advocated insightful designs, eco-friendly construction techniques and alluring spaces at mesmerizing locations.",
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/patilshahhousingcompany/",
      icon: "/images/social/facebook.png",
      whiteBg: false,
    },
    {
      name: "Twitter",
      href: "https://twitter.com/patil_shah",
      icon: "/images/social/twitter.png",
      whiteBg: false,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/patilshahhousing/",
      icon: "/images/social/instagram.png",
      whiteBg: false,
    },
    {
      name: "LinkedIn",
      href: "https://in.linkedin.com/",
      icon: "/images/social/linkedin.png",
      whiteBg: true,
    },
  ],
  usefulLinks: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Career", modalKey: "careers" as ModalKey },
    { label: "About Nashik", modalKey: "about-nashik" as ModalKey },
    { label: "Completed Projects", href: "#milestones" },
    { label: "Contact Us", href: "#contact-footer" },
  ],
  contact: {
    office:
      "Goda Spandan, near someshwar temple, Gangapur Road, Nashik - 422013",
    phones: [
      { label: "+91 88880 01501", href: "tel:+918888001501" },
      { label: "+91 88880 01701", href: "tel:+918888001701" },
    ],
    landline: { label: "0253- 2313172", href: "tel:02532313172" },
    emails: ["patilgroupsales@gmail.com", "patilgroup.india@gmail.com"],
  },
  copyright: "© Copyright 2026 Patil Group. All rights reserved.",
  whatsappHref: WHATSAPP_HREF,
};
