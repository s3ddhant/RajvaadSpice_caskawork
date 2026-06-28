export interface Product {
  id: string;
  name: string;
  hindiName: string;
  category: "whole" | "powder" | "blend" | "saffron";
  categoryLabel: string;
  price: number;
  weight: string;
  description: string;
  longDescription: string;
  aromaProfile: string;
  origin: string;
  benefits: string[];
  image: string;
  rating: number;
  reviewsCount: number;
  isPopular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  location: string;
  avatar: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  step: string;
  description: string;
  detail: string;
}

export interface SpiceRecipe {
  title: string;
  spices: string[];
  cookingTime: string;
  difficulty: "Royal" | "Noble" | "Courtyard";
  history: string;
  ingredients: string[];
  instructions: string[];
  chefSecrets: string[];
}
