/**
 * Centralized business + content data.
 *
 * Location facts were checked against the official location page on 2026-12-05:
 * https://www.brident.com/en-us/find-a-location/texas/austin/2400-east-oltorf-street/
 * Re-check hours and policies before going live; they change.
 * Nothing here is invented: where a fact could not be verified it is either
 * left out or marked "Call to confirm".
 */

export const SITE_URL = "https://brident-austin-demo.example.com"; // TODO: replace with the production domain

export const business = {
  name: "Brident Dental & Orthodontics",
  shortName: "Brident",
  locationName: "Brident Dental & Orthodontics – Austin (East Oltorf)",
  address: {
    street: "2400 East Oltorf Street",
    city: "Austin",
    region: "TX",
    postalCode: "78741",
    country: "US",
  },
  phone: {
    display: "(512) 822-7275",
    international: "+1 (512) 822-7275",
    href: "tel:+15128227275",
  },
  officialSite: "https://www.brident.com/",
  locationPage:
    "https://www.brident.com/en-us/find-a-location/texas/austin/2400-east-oltorf-street/",
  financingPage: "https://www.brident.com/",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=2400+East+Oltorf+Street,+Austin,+TX+78741",
  mapEmbedUrl:
    "https://www.google.com/maps?q=2400+East+Oltorf+Street,+Austin,+TX+78741&z=15&output=embed",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Brident+Dental+%26+Orthodontics+2400+East+Oltorf+Street+Austin+TX",
  // Official profiles linked from brident.com's footer.
  social: {
    instagram: "https://www.instagram.com/BridentDental/",
    facebook: "https://www.facebook.com/BridentDental/",
    youtube: "https://www.youtube.com/channel/UC-9LSvw-_QMbG4KJ6brL5hA",
  },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export type DayHours = {
  day: string;
  short: string;
  hours: string;
  /** 24h open/close used for structured data; omitted when unverified or closed */
  opens?: string;
  closes?: string;
};

/**
 * Tue–Fri are listed on the official page. Saturday is shown there only as a
 * "Today" line with no day label, so it is marked "Call to confirm" here.
 */
export const hours: DayHours[] = [
  { day: "Monday", short: "Mon", hours: "Closed" },
  { day: "Tuesday", short: "Tue", hours: "9:00 AM – 6:00 PM", opens: "09:00", closes: "18:00" },
  { day: "Wednesday", short: "Wed", hours: "9:00 AM – 6:00 PM", opens: "09:00", closes: "18:00" },
  { day: "Thursday", short: "Thu", hours: "9:00 AM – 6:00 PM", opens: "09:00", closes: "18:00" },
  { day: "Friday", short: "Fri", hours: "9:00 AM – 6:00 PM", opens: "09:00", closes: "18:00" },
  { day: "Saturday", short: "Sat", hours: "Call to confirm" },
  { day: "Sunday", short: "Sun", hours: "Closed" },
];

export const hoursSummary = "Tue – Fri: 9 AM – 6 PM";

export type ServiceIcon =
  | "tooth"
  | "braces"
  | "implant"
  | "sparkle"
  | "emergency"
  | "child";

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  icon: ServiceIcon;
  tint: "powder" | "lavender" | "peach";
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    navTitle: "General Dentistry",
    icon: "tooth",
    tint: "powder",
    summary:
      "Routine dental examinations, professional cleanings, fillings, and preventive care.",
    details: ["Exams & X-rays", "Cleanings", "Fillings", "Crowns", "Sealants"],
    image: "/images/service-general.webp",
    imageAlt: "A dentist examining a patient reclined in a dental chair",
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    navTitle: "Braces & Orthodontics",
    icon: "braces",
    tint: "lavender",
    summary: "Explore braces and orthodontic treatment options for better alignment.",
    details: ["Braces", "Alignment consultations", "Care for teens & adults"],
    image: "/images/service-orthodontics.webp",
    imageAlt: "A smiling teenage boy giving a thumbs up from a dental chair",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    navTitle: "Dental Implants",
    icon: "implant",
    tint: "peach",
    summary: "Learn about solutions for replacing missing teeth.",
    details: ["Tooth replacement", "Oral surgery", "Extractions"],
    image: "/images/service-implants.webp",
    imageAlt: "A bright, modern dental treatment chair beside a window",
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    navTitle: "Cosmetic Dentistry",
    icon: "sparkle",
    tint: "lavender",
    summary: "Explore smile-enhancing treatments.",
    details: ["Smile consultations", "Restorative options"],
    image: "/images/service-cosmetic.webp",
    imageAlt: "A young woman with curly hair smiling broadly",
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency Dental Care",
    navTitle: "Emergency Dental Care",
    icon: "emergency",
    tint: "peach",
    summary: "Information for patients experiencing urgent dental problems.",
    details: ["Tooth pain", "Root canals", "Broken or knocked-out teeth"],
    image: "/images/service-emergency.webp",
    imageAlt: "A clean dental treatment room ready for a patient",
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    navTitle: "Pediatric Dentistry",
    icon: "child",
    tint: "powder",
    summary: "Gentle dental care for children.",
    details: ["Checkups for kids", "Cleanings", "Sealants"],
    image: "/images/service-pediatric.webp",
    imageAlt: "A young girl smiling during a dental visit with her mother beside her",
  },
];

/** Full service list used in forms, footer and structured data */
export const allServices = [
  "General Dentistry",
  "Dental Cleanings",
  "Dental Crowns",
  "Dental Fillings",
  "Tooth Extractions",
  "Root Canal Treatments",
  "Oral Surgery",
  "Orthodontics",
  "Pediatric Dentistry",
  "Emergency Dental Care",
  "Cosmetic Dentistry",
  "Dental Implants",
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string; external?: boolean }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "#top" },
  {
    label: "Our Practice",
    href: "#about",
    children: [
      { label: "About Brident", href: "#about", description: "Comprehensive care in Austin" },
      { label: "Why Choose Us", href: "#why-brident", description: "Care for every age" },
      { label: "Patient Experience", href: "#experience", description: "Inside the visit" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    children: services.map((s) => ({
      label: s.title,
      href: `#${s.slug}`,
    })),
  },
  {
    label: "Orthodontics",
    href: "#orthodontics",
    children: [
      { label: "Braces & Alignment", href: "#orthodontics", description: "Options for better alignment" },
      { label: "Request a Consultation", href: "#appointment", description: "Talk with our team" },
    ],
  },
  {
    label: "Patient Resources",
    href: "#appointment",
    children: [
      { label: "Request an Appointment", href: "#appointment" },
      { label: "Hours & Directions", href: "#location" },
      {
        label: "Insurance & Financing",
        href: "https://www.brident.com/",
        description: "On the official Brident site",
        external: true,
      },
    ],
  },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#location" },
];

/**
 * Verified on the official location page: walk-ins welcome, patients of all
 * ages, general dentists/specialists/hygienists under one roof, a variety of
 * dental plans including Medicaid and CHIP, and financing options linked
 * from the site navigation.
 */
export const highlights = [
  {
    title: "Comprehensive Dental Services",
    body: "General dentists, specialists and hygienists work under one roof, so cleanings, fillings, crowns and oral surgery can often happen in the same office.",
  },
  {
    title: "Care for Patients of All Ages",
    body: "From a child's first checkup to care for grandparents, the whole family can be seen at one Austin location.",
  },
  {
    title: "Orthodontic Treatment Options",
    body: "Braces and orthodontic care are offered at this practice, alongside the rest of your family's dental care.",
  },
  {
    title: "Flexible Payment Options",
    body: "Brident accepts a variety of dental plans, including Medicaid and CHIP, and lists financing options on its official site. Call to check your specific coverage.",
  },
  {
    title: "Walk-in Availability",
    body: "Walk-ins are welcome. Calling ahead is the best way to find the next available time.",
  },
];

export const experience = [
  {
    title: "A welcoming arrival",
    caption: "Calm, unhurried spaces to settle in before your visit.",
    image: "/images/experience-reception.webp",
    alt: "A bright dental office with a desk and seating area",
  },
  {
    title: "Modern treatment rooms",
    caption: "Clean, well-lit rooms designed around patient comfort.",
    image: "/images/experience-treatment-room.webp",
    alt: "A modern dental treatment room with a patient chair and equipment",
  },
  {
    title: "Friendly professionals",
    caption: "A team that takes the time to explain each step.",
    image: "/images/experience-professional.webp",
    alt: "A dental professional standing beside a patient in a treatment chair",
  },
  {
    title: "Clear consultations",
    caption: "Your X-rays explained on screen, so you leave knowing your options.",
    image: "/images/experience-consultation.webp",
    alt: "A dentist pointing to a dental X-ray on a monitor while a young patient looks on",
  },
];

/**
 * Testimonials stay hidden until genuine, permission-granted reviews are supplied.
 * Add entries here and the section renders automatically.
 */
export const testimonials: { quote: string; name: string; source: string }[] = [];
