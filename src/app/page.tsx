import { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { DiningSection } from "@/components/home/DiningSection";
import { FeaturedMenu } from "@/components/home/FeaturedMenu";
import { EventsPreview } from "@/components/home/EventsPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { MapSection } from "@/components/home/MapSection";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export const metadata: Metadata = {
  title: "Atulya Family Restaurant — Premium Dining & Celebrations in Chandpur",
  description:
    "Experience premium family dining at Atulya Restaurant, Chandpur. Elegant interiors, diverse menu, and a stunning banquet hall for birthdays, anniversaries & celebrations. Reserve today.",
  alternates: {
    canonical: "https://atulya-restaurant.com",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Atulya Family Restaurant located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Atulya Family Restaurant is located at Prabhat Hotel Building, Chandpur, Uttar Pradesh 246725, India.",
      },
    },
    {
      "@type": "Question",
      name: "Does Atulya have a banquet hall for events?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Atulya has a premium banquet hall that can accommodate 100+ guests, suitable for birthdays, anniversaries, corporate events, and family gatherings.",
      },
    },
    {
      "@type": "Question",
      name: "What type of cuisine does Atulya serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Atulya serves a diverse vegetarian menu including North Indian main courses, South Indian breakfast, Italian pasta, street snacks like momos and chaap, and a wide selection of mocktails and beverages.",
      },
    },
    {
      "@type": "Question",
      name: "What are the opening hours of Atulya Family Restaurant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Atulya is open Monday to Friday from 8:00 AM to 10:30 PM, and Saturday to Sunday from 8:00 AM to 11:00 PM.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book a table or event at Atulya?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can call +91 7800633315 or +91 9917172800, or send an inquiry through the contact form on our website.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <ExperienceSection />
      <DiningSection />
      <FeaturedMenu />
      <EventsPreview />
      <GalleryPreview />
      <ReviewsSection />
      <MapSection />
      <ReservationCTA />
    </>
  );
}
