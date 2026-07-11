export const siteConfig = {
  name: "Els Movers",
  tagline: "Property moving, handled with care.",
  description:
    "Residential and commercial property moving, packing, and storage services. Get an instant quote or book your move online.",
  phone: "+1 (555) 019-2837",
  phoneHref: "tel:+15550192837",
  email: "hello@elsmovers.example",
  address: "482 Harborview Lane, Springfield, ST 62704",
  hours: "Mon–Sat, 7am–7pm",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "residential-moving",
    title: "Residential Moving",
    summary:
      "Full-service moves for apartments, condos, and houses of any size.",
    details: [
      "Professional loading and unloading crews",
      "Furniture blankets and shrink-wrap protection included",
      "Flexible scheduling, including weekends",
    ],
  },
  {
    slug: "commercial-moving",
    title: "Commercial Moving",
    summary:
      "Office and retail relocations planned around your business hours.",
    details: [
      "After-hours and weekend moves to avoid downtime",
      "IT equipment and workstation handling",
      "Dedicated move coordinator",
    ],
  },
  {
    slug: "packing-services",
    title: "Packing & Unpacking",
    summary: "Let our crew pack, label, and unpack so you don't have to.",
    details: [
      "Full or partial packing options",
      "Specialty crating for fragile and high-value items",
      "Eco-friendly packing materials available",
    ],
  },
  {
    slug: "storage-solutions",
    title: "Storage Solutions",
    summary: "Short- and long-term storage in secure, climate-controlled units.",
    details: [
      "Month-to-month contracts, no long-term lock-in",
      "24/7 security monitoring",
      "Free pickup and delivery to your storage unit",
    ],
  },
];

export const propertySizes = [
  { value: "studio", label: "Studio" },
  { value: "1br", label: "1 Bedroom" },
  { value: "2br", label: "2 Bedroom" },
  { value: "3br", label: "3 Bedroom" },
  { value: "house", label: "House (4+ Bedroom)" },
  { value: "office", label: "Office / Commercial" },
] as const;

export const pricingTable = [
  { value: "studio", label: "Studio", price: "$500 – $800" },
  { value: "1br", label: "1 Bedroom", price: "$700 – $1,100" },
  { value: "2br", label: "2 Bedroom", price: "$1,100 – $1,600" },
  { value: "3br", label: "3 Bedroom", price: "$1,600 – $2,300" },
  { value: "house", label: "House (4+ Bedroom)", price: "$2,000 – $3,200" },
  {
    value: "office",
    label: "Office / Commercial",
    price: "Custom quote — priced by square footage and equipment",
  },
] as const;

export const timeSlots = [
  { value: "morning", label: "Morning (8am–12pm)" },
  { value: "afternoon", label: "Afternoon (12pm–4pm)" },
  { value: "evening", label: "Evening (4pm–7pm)" },
] as const;

export const testimonials = [
  {
    quote:
      "The crew was on time, careful with our furniture, and finished faster than we expected. Made a stressful day painless.",
    author: "Priya S.",
    location: "3-bedroom house move",
  },
  {
    quote:
      "We moved our office over a weekend with zero disruption to the team. Communication was excellent the whole way through.",
    author: "Marcus T.",
    location: "Commercial relocation",
  },
  {
    quote:
      "Booked online in five minutes and got a call to confirm within the hour. Highly recommend for anyone dreading a move.",
    author: "Ade O.",
    location: "Apartment move",
  },
];
