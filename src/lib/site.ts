export type NavItem = { label: string; href: string };

export const siteConfig = {
  name: "MediLink",
  tagline: "Compassionate multi-specialty care in Addis Ababa",
  description: "Book appointments with experienced doctors across eight specialties. Modern, patient-first care in Addis Ababa.",
  phone: "+251 11 000 0000",
  email: "hello@medilink.example",
  address: "Bole Road, Addis Ababa, Ethiopia",
  hours: [
    { days: "Mon – Fri", time: "8:00 – 19:00" },
    { days: "Saturday", time: "8:00 – 14:00" },
    { days: "Sunday", time: "Emergency only" },
  ],
} as const;

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Doctors", href: "/doctors" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const heroImage = {
  src: "/hero-bg.jpg", // Make sure this exists in your public folder
  alt: "A doctor speaking with a patient in a bright consultation room",
  credit: "Local image",
};