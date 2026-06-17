// ============================================================
// SITE CONSTANTS
// ============================================================

export const SITE = {
  name: "Atulya Family Restaurant",
  tagline: "Where Great Food Meets Memorable Celebrations",
  shortName: "Atulya",
  description:
    "Experience premium family dining at Atulya Restaurant, Chandpur. Elegant interiors, diverse menu, and a stunning banquet hall for birthdays, anniversaries & celebrations.",
  phone: {
    primary: "+91 7800633315",
    secondary: "+91 9917172800",
    whatsapp: "+917800633315",
  },
  address: {
    line1: "Prabhat Hotel Building",
    line2: "Chandpur",
    city: "Chandpur",
    state: "Uttar Pradesh",
    pincode: "246725",
    country: "India",
    full: "Prabhat Hotel Building, Chandpur, Uttar Pradesh 246725, India",
  },
  hours: {
    weekdays: "8:00 AM – 10:30 PM",
    weekend: "8:00 AM – 11:00 PM",
    note: "Food serving time will be minimum 15–20 minutes",
  },
  social: {
    google: "https://maps.google.com/?q=Atulya+Family+Restaurant+Chandpur+UP",
    whatsapp: "https://wa.me/917800633315",
  },
  rating: {
    score: 4.1,
    count: "200+",
    platform: "Google",
  },
  capacity: {
    dining: 60,
    banquet: 120,
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55972!2d78.25!3d29.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE4JzAwLjAiTiA3OMKwMTUnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
] as const;

// Icons are lucide-react component names — rendered in components using a lookup map
export const EVENT_TYPES = [
  {
    id: "birthday",
    icon: "Cake",
    title: "Birthday Celebrations",
    desc: "Make every birthday unforgettable with a personalized celebration package in our elegantly decorated banquet hall.",
  },
  {
    id: "anniversary",
    icon: "Heart",
    title: "Anniversary Dinners",
    desc: "Cherish your special milestones in an intimate, candlelit ambience crafted exclusively for couples.",
  },
  {
    id: "family",
    icon: "Users",
    title: "Family Gatherings",
    desc: "Bring the whole family together for festive reunions, pooja meals, or simply a grand Sunday feast.",
  },
  {
    id: "corporate",
    icon: "Briefcase",
    title: "Corporate Events",
    desc: "Professional setup, premium catering, and impeccable service for business lunches, team events, and client dinners.",
  },
  {
    id: "function",
    icon: "Sparkles",
    title: "Small Functions",
    desc: "Engagement ceremonies, naming ceremonies, kitty parties — we host every occasion with equal care and precision.",
  },
] as const;
