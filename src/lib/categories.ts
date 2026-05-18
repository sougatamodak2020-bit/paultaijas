export interface CategoryConfig {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  subcategories: { name: string; slug: string }[];
}

export const CATEGORIES: CategoryConfig[] = [
  {
    name: "Kansa",
    slug: "kansa",
    description: "Ancient bell metal alloy for wellness and longevity.",
    longDescription: "Our Kansa collection features hand-beaten bronze pieces crafted using traditional lost-wax casting and annealing processes. Known in Ayurveda for its health benefits.",
    subcategories: [
      { name: "Thali Sets", slug: "thalis" },
      { name: "Serving Bowls", slug: "bowls" },
      { name: "Glasses", slug: "glassware" }
    ]
  },
  {
    name: "Pure Copper",
    slug: "copper",
    description: "Tamra: The metal of the sun, forged for purity.",
    longDescription: "Hand-crafted copper vessels that prioritize water ionization and health. Each piece features a unique hammered finish from our master smiths.",
    subcategories: [
      { name: "Water Jugs", slug: "jugs" },
      { name: "Bottles", slug: "bottles" },
      { name: "Storage", slug: "storage" }
    ]
  },
  {
    name: "Heritage Brass",
    slug: "brass",
    description: "Peetal: Eternal golden luster for sacred and home spaces.",
    longDescription: "Brass alloy crafted for durability and aesthetic brilliance. Perfect for ritual puja essentials and decorative home accents.",
    subcategories: [
      { name: "Puja Sets", slug: "puja" },
      { name: "Diyas", slug: "lamps" },
      { name: "Decorative", slug: "decor" }
    ]
  },
  {
    name: "Stainless Steel",
    slug: "stainless-steel",
    description: "Modern strength meeting traditional durability.",
    longDescription: "High-grade steel cookware designed for the modern kitchen while maintaining the heavy-gauge reliability of traditional Bengali metalware.",
    subcategories: [
        { name: "Cookware", slug: "cookware" },
        { name: "Dinner Sets", slug: "dinnerware" },
        { name: "Utensils", slug: "utensils" }
    ]
  }
];

export const getAllCategories = () => CATEGORIES;
export const getCategoryConfig = (slug: string) => CATEGORIES.find(c => c.slug === slug);
