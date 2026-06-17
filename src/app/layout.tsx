import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { SITE } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atulya-restaurant.com"),
  title: {
    default: "Atulya Family Restaurant — Premium Dining & Celebrations in Chandpur",
    template: "%s | Atulya Family Restaurant, Chandpur",
  },
  description: SITE.description,
  keywords: [
    "Family Restaurant in Chandpur",
    "Best Restaurant in Chandpur",
    "Banquet Hall in Chandpur",
    "Party Hall in Chandpur",
    "Family Dining Chandpur",
    "Fine Dining Chandpur UP",
    "Birthday Party Hall Chandpur",
    "Anniversary Celebration Chandpur",
    "Atulya Restaurant",
    "Restaurant Chandpur Uttar Pradesh",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: "Atulya Family Restaurant — Premium Dining & Celebrations in Chandpur",
    description: SITE.description,
    images: [
      {
        url: "/images/gallery/restaurant-15.jpg",
        width: 1200,
        height: 630,
        alt: "Atulya Family Restaurant — Premium Dining & Celebrations in Chandpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atulya Family Restaurant, Chandpur",
    description: SITE.description,
    images: ["/images/gallery/restaurant-15.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://atulya-restaurant.com",
  },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  description: SITE.description,
  url: "https://atulya-restaurant.com",
  telephone: SITE.phone.primary,
  image: "https://atulya-restaurant.com/images/gallery/restaurant-15.jpg",
  priceRange: "₹₹",
  servesCuisine: ["North Indian", "South Indian", "Italian", "Continental"],
  hasMenu: "https://atulya-restaurant.com/menu",
  acceptsReservations: "True",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.pincode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.3,
    longitude: 78.25,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "23:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.1",
    reviewCount: "200",
    bestRating: "5",
    worstRating: "1",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Banquet Hall", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Dining", value: true },
    { "@type": "LocationFeatureSpecification", name: "Vegetarian Options", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#C8A45C" />
      </head>
      <body className="font-dm bg-ivory-200 text-charcoal-700 antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
