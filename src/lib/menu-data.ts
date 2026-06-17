// ============================================================
// COMPLETE MENU DATA — Extracted from restaurant menu images
// ============================================================

export interface MenuItem {
  name: string;
  description?: string;
  price?: string;
  variants?: { label: string; price: string }[];
  isVeg?: boolean;
  isPopular?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  icon: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    icon: "Sunrise",
    items: [
      { name: "Cereals with Hot Milk", price: "₹110", isVeg: true },
      { name: "Veg Pakoda", price: "₹130", isVeg: true },
      { name: "Paneer Pakoda", price: "₹170", isVeg: true, isPopular: true },
      { name: "Bread Pakoda", price: "₹120", isVeg: true },
      { name: "Poori Bhaji", isVeg: true, variants: [
        { label: "2 Poori", price: "₹60" },
        { label: "3 Poori", price: "₹90" },
      ]},
      { name: "Chole Bhature", price: "₹140", isVeg: true, isPopular: true },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    icon: "Sandwich",
    items: [
      { name: "Veg Sandwich", price: "₹120", isVeg: true },
      { name: "Veg Grilled Sandwich", price: "₹130", isVeg: true },
      { name: "Veg Grilled Cheese Sandwich", price: "₹170", isVeg: true, isPopular: true },
      { name: "Club Sandwich", price: "₹200", isVeg: true },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    icon: "ChefHat",
    items: [
      { name: "Penne Pasta", isVeg: true, variants: [
        { label: "White Sauce", price: "₹240" },
        { label: "Red Sauce", price: "₹260" },
        { label: "Pink Sauce", price: "₹280" },
      ]},
      { name: "Fusilli Pasta", isVeg: true, variants: [
        { label: "White Sauce", price: "₹240" },
        { label: "Red Sauce", price: "₹260" },
        { label: "Pink Sauce", price: "₹280" },
      ]},
      { name: "Spaghetti Pasta", isVeg: true, variants: [
        { label: "White Sauce", price: "₹250" },
        { label: "Red Sauce", price: "₹270" },
        { label: "Pink Sauce", price: "₹290" },
      ]},
      { name: "Spaghetti Aglio e Olio", price: "₹290", isVeg: true, isPopular: true },
    ],
  },
  {
    id: "chaap",
    label: "Chaap",
    icon: "Flame",
    items: [
      { name: "Tandoori Chaap", price: "₹240", isVeg: true, isPopular: true },
      { name: "Masala Chaap", price: "₹240", isVeg: true },
      { name: "Malai Chaap", price: "₹260", isVeg: true, isPopular: true },
      { name: "Achari Chaap", price: "₹260", isVeg: true },
      { name: "Afghani Chaap", price: "₹280", isVeg: true },
    ],
  },
  {
    id: "momos",
    label: "Momos",
    icon: "Circle",
    items: [
      { name: "Veg Momo", price: "₹100", isVeg: true },
      { name: "Fried Momo", price: "₹120", isVeg: true },
      { name: "Paneer Momo", price: "₹120", isVeg: true },
      { name: "Tandoori Momo", price: "₹150", isVeg: true, isPopular: true },
      { name: "Chilli Momo", price: "₹140", isVeg: true },
      { name: "Kurkure Momo", price: "₹150", isVeg: true, isPopular: true },
      { name: "Dragon Chilli Momo", description: "With Gravy", price: "₹150", isVeg: true },
    ],
  },
  {
    id: "in-between",
    label: "In-Between",
    icon: "Zap",
    items: [
      { name: "Veg Kathi Roll", price: "₹90", isVeg: true },
      { name: "Paneer Kathi Roll", price: "₹90", isVeg: true },
      { name: "French Fries", price: "₹100", isVeg: true },
      { name: "Masala French Fries", price: "₹110", isVeg: true },
      { name: "French Fries with Cheese", price: "₹140", isVeg: true, isPopular: true },
      { name: "Cheese Balls", price: "₹150", isVeg: true },
    ],
  },
  {
    id: "south-indian",
    label: "South Indian",
    icon: "Layers",
    items: [
      { name: "Poha", price: "₹90", isVeg: true },
      { name: "Upma", price: "₹90", isVeg: true },
      { name: "Paper Dosa", price: "₹120", isVeg: true },
      { name: "Masala Dosa", price: "₹130", isVeg: true, isPopular: true },
      { name: "Onion Dosa", price: "₹140", isVeg: true },
      { name: "Onion Masala Dosa", price: "₹150", isVeg: true },
      { name: "Paneer Dosa", price: "₹160", isVeg: true },
      { name: "Paneer Masala Dosa", price: "₹150", isVeg: true, isPopular: true },
      { name: "Masala Cheese Dosa", price: "₹150", isVeg: true },
      { name: "Mysore Masala Dosa", price: "₹210", isVeg: true, isPopular: true },
      { name: "Rawa Masala Dosa", price: "₹190", isVeg: true },
      { name: "Veg Uttapam", price: "₹130", isVeg: true },
      { name: "Masala Uttapam", price: "₹140", isVeg: true },
      { name: "Onion Uttapam", price: "₹130", isVeg: true },
      { name: "Lemon Rice Uttapam", price: "₹130", isVeg: true },
      { name: "Medu Vada", description: "4 Pcs", price: "₹120", isVeg: true },
      { name: "Masala Vada", description: "4 Pcs", price: "₹160", isVeg: true },
      { name: "Idli Sambhar", description: "4 Pcs", price: "₹150", isVeg: true, isPopular: true },
      { name: "Idli Masala Sambhar", description: "4 Pcs", price: "₹160", isVeg: true },
    ],
  },
  {
    id: "main-veg",
    label: "Main Course",
    icon: "UtensilsCrossed",
    items: [
      { name: "Aloo Zeera", price: "₹210", isVeg: true },
      { name: "Aloo Gobhi Adraki", price: "₹210", isVeg: true },
      { name: "Kashmiri Dum Aloo", price: "₹210", isVeg: true },
      { name: "Banarasi Dum Aloo", price: "₹220", isVeg: true },
      { name: "Matar Mushroom", price: "₹270", isVeg: true },
      { name: "Matar Mushroom Tikka Masala", price: "₹270", isVeg: true, isPopular: true },
      { name: "Mix Veg", price: "₹250", isVeg: true },
      { name: "Veg Jalfrezi", price: "₹290", isVeg: true },
      { name: "Matar Methi Malai", price: "₹250", isVeg: true },
      { name: "Malai Kofta", description: "Red/White Gravy", price: "₹250", isVeg: true, isPopular: true },
      { name: "Navratan Korma", price: "₹290", isVeg: true },
      { name: "Deewani Handi", price: "₹290", isVeg: true, isPopular: true },
      { name: "Corn Palak", price: "₹270", isVeg: true },
      { name: "Kaju Curry", price: "₹310", isVeg: true },
    ],
  },
  {
    id: "paneer",
    label: "Paneer Specials",
    icon: "Star",
    items: [
      { name: "Paneer Bhurji", price: "₹230", isVeg: true },
      { name: "Paneer Do Pyaza", price: "₹250", isVeg: true },
      { name: "Shahi Paneer", price: "₹250", isVeg: true, isPopular: true },
      { name: "Paneer Achari", price: "₹250", isVeg: true },
      { name: "Paneer Kaleli", price: "₹250", isVeg: true },
      { name: "Paneer Butter Masala", price: "₹270", isVeg: true, isPopular: true },
      { name: "Kadhai Paneer", price: "₹260", isVeg: true },
      { name: "Paneer Lababdar", price: "₹270", isVeg: true },
      { name: "Paneer Kali Mirch", price: "₹280", isVeg: true },
      { name: "Paneer Tikka Butter Masala", price: "₹290", isVeg: true, isPopular: true },
      { name: "Paneer Tikka Taka-Tak", price: "₹280", isVeg: true },
      { name: "Paneer Pasanda", price: "₹290", isVeg: true },
    ],
  },
  {
    id: "mocktails",
    label: "Mocktails & Shakes",
    icon: "GlassWater",
    items: [
      { name: "Mojito", price: "₹140", isVeg: true, isPopular: true },
      { name: "Blue Lagoon", price: "₹140", isVeg: true, isPopular: true },
      { name: "Pink Lady", price: "₹150", isVeg: true },
      { name: "Kala Khatta", price: "₹150", isVeg: true },
      { name: "Strawberry Surprise", price: "₹150", isVeg: true },
      { name: "Pina Colada", price: "₹140", isVeg: true },
      { name: "Vanilla Shake", price: "₹140", isVeg: true },
      { name: "Banana Shake", price: "₹140", isVeg: true },
      { name: "Strawberry Shake", price: "₹160", isVeg: true },
      { name: "Oreo Shake", price: "₹170", isVeg: true, isPopular: true },
      { name: "Mango Shake", price: "₹160", isVeg: true },
      { name: "Chocolate Shake", price: "₹160", isVeg: true },
      { name: "Kit-Kat Shake", price: "₹160", isVeg: true },
    ],
  },
  {
    id: "beverages",
    label: "Beverages",
    icon: "Coffee",
    items: [
      { name: "Tea", price: "₹40", isVeg: true },
      { name: "Hot Coffee", price: "₹80", isVeg: true },
      { name: "Cold Coffee", price: "₹140", isVeg: true, isPopular: true },
      { name: "Lassi", description: "Sweet / Salty", price: "₹100", isVeg: true },
      { name: "Soft Drinks", price: "₹50", isVeg: true },
      { name: "Mineral Water", price: "M.R.P.", isVeg: true },
    ],
  },
];

export const featuredItems: MenuItem[] = [
  { name: "Paneer Butter Masala", description: "Rich tomato-cream curry with tender paneer — the house favourite", price: "₹270", isVeg: true, isPopular: true },
  { name: "Malai Chaap", description: "Succulent soy chaap in creamy malai marinade, tandoor-kissed", price: "₹260", isVeg: true, isPopular: true },
  { name: "Dragon Chilli Momo", description: "Crispy momos tossed in fiery dragon sauce with gravy", price: "₹150", isVeg: true, isPopular: true },
  { name: "Mysore Masala Dosa", description: "Crispy dosa with spiced masala and Mysore chutney", price: "₹210", isVeg: true, isPopular: true },
  { name: "Oreo Shake", description: "Thick, indulgent Oreo milkshake — dessert in a glass", price: "₹170", isVeg: true, isPopular: true },
  { name: "Navratan Korma", description: "Nine-jewel curry with fruits, vegetables & nuts in silken gravy", price: "₹290", isVeg: true, isPopular: true },
];
