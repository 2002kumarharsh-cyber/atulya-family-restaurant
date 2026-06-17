// ============================================================
// REVIEWS DATA
// ============================================================

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
  occasion?: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Priya Sharma",
    avatar: "PS",
    rating: 5,
    text: "Absolutely stunning interiors and delicious food! We celebrated our anniversary here and it was magical. The paneer butter masala was exceptional, and the service was warm and attentive. Highly recommend for any celebration!",
    date: "2 weeks ago",
    occasion: "Anniversary",
    verified: true,
  },
  {
    id: 2,
    name: "Rahul Agarwal",
    avatar: "RA",
    rating: 5,
    text: "Best restaurant in Chandpur by far! The interiors are beautiful — feels like a boutique hotel. We booked the banquet hall for a birthday party and the team went above and beyond. Food was fresh and full of flavour.",
    date: "1 month ago",
    occasion: "Birthday Party",
    verified: true,
  },
  {
    id: 3,
    name: "Meena Gupta",
    avatar: "MG",
    rating: 4,
    text: "Loved the ambience — the botanical murals and the hexagonal ceiling are Instagram-worthy! South Indian section was impressive. Dosas were crispy and chutneys authentic. Great family dining experience.",
    date: "3 weeks ago",
    occasion: "Family Outing",
    verified: true,
  },
  {
    id: 4,
    name: "Arjun Singh",
    avatar: "AS",
    rating: 5,
    text: "Visited with a corporate team of 20 people. The banquet setup was professional and the catering was excellent. The malai chaap and tandoori momos were everyone's favourite. Will definitely return!",
    date: "2 months ago",
    occasion: "Corporate Event",
    verified: true,
  },
  {
    id: 5,
    name: "Sunita Verma",
    avatar: "SV",
    rating: 4,
    text: "A true gem in Chandpur! The Deewani Handi is a must-try — so rich and flavourful. The mocktails are innovative and refreshing. The staff is courteous and the overall experience is premium.",
    date: "5 weeks ago",
    verified: true,
  },
  {
    id: 6,
    name: "Vikram Chaudhary",
    avatar: "VC",
    rating: 5,
    text: "The Navratan Korma and Shahi Paneer were outstanding — restaurant-quality food at very reasonable prices. The decor is top-notch. Even my parents who are hard to impress loved the place!",
    date: "1 month ago",
    occasion: "Family Gathering",
    verified: true,
  },
];
