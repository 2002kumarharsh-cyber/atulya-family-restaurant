// ============================================================
// GALLERY DATA — Mapped from restaurant photos
// ============================================================

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: "exterior" | "dining" | "banquet" | "food" | "ambience" | "detail";
  categoryLabel: string;
  featured?: boolean;
  wide?: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 15,
    src: "/images/gallery/restaurant-15.jpg",
    alt: "Atulya Restaurant exterior facade with gold-lit arches",
    category: "exterior",
    categoryLabel: "Exterior",
    featured: true,
    wide: true,
  },
  {
    id: 7,
    src: "/images/gallery/restaurant-7.jpg",
    alt: "Dining area with botanical murals, teal chairs and marble tables",
    category: "dining",
    categoryLabel: "Dining Area",
    featured: true,
  },
  {
    id: 8,
    src: "/images/gallery/restaurant-8.jpg",
    alt: "Elegant dining room with hexagonal wooden ceiling panels",
    category: "dining",
    categoryLabel: "Dining Area",
    featured: true,
  },
  {
    id: 14,
    src: "/images/gallery/restaurant-14.jpg",
    alt: "Banquet hall with round tables, gold chairs and diamond wall panels",
    category: "banquet",
    categoryLabel: "Banquet Hall",
    featured: true,
    wide: true,
  },
  {
    id: 12,
    src: "/images/gallery/restaurant-12.jpg",
    alt: "Event hall with guests and cultural setting",
    category: "banquet",
    categoryLabel: "Banquet Hall",
  },
  {
    id: 3,
    src: "/images/gallery/restaurant-3.jpg",
    alt: "Charcoal Buddha sculpture with gold crown on decorative wood wall",
    category: "detail",
    categoryLabel: "Ambience",
    featured: true,
  },
  {
    id: 9,
    src: "/images/gallery/restaurant-9.jpg",
    alt: "Cosy dining corner with botanical wall murals and teal seating",
    category: "ambience",
    categoryLabel: "Ambience",
    featured: true,
  },
  {
    id: 17,
    src: "/images/gallery/restaurant-17.jpg",
    alt: "Dining row with honeycomb wooden ceiling and teal chairs",
    category: "dining",
    categoryLabel: "Dining Area",
  },
  {
    id: 1,
    src: "/images/gallery/restaurant-1.jpg",
    alt: "Restaurant interior vertical view",
    category: "dining",
    categoryLabel: "Dining Area",
  },
  {
    id: 4,
    src: "/images/gallery/restaurant-4.jpg",
    alt: "Vertical interior shot of the restaurant",
    category: "ambience",
    categoryLabel: "Ambience",
  },
  {
    id: 6,
    src: "/images/gallery/restaurant-6.jpg",
    alt: "Tall interior view with dining chairs and murals",
    category: "dining",
    categoryLabel: "Dining Area",
  },
  {
    id: 10,
    src: "/images/gallery/restaurant-10.jpg",
    alt: "Dining room with floral chairs and gold accents",
    category: "dining",
    categoryLabel: "Dining Area",
  },
  {
    id: 13,
    src: "/images/gallery/restaurant-13.jpg",
    alt: "Outdoor or semi-indoor seating area",
    category: "exterior",
    categoryLabel: "Exterior",
  },
  {
    id: 16,
    src: "/images/gallery/restaurant-16.jpg",
    alt: "Restaurant tall interior column and dining detail",
    category: "ambience",
    categoryLabel: "Ambience",
  },
];

export const galleryCategories = [
  { id: "all", label: "All Photos" },
  { id: "exterior", label: "Exterior" },
  { id: "dining", label: "Dining Area" },
  { id: "banquet", label: "Banquet Hall" },
  { id: "ambience", label: "Ambience" },
  { id: "detail", label: "Details" },
] as const;
