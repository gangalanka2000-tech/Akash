
export interface Destination {
  id: string;
  name: string;
  nameSi?: string;
  category: 'Local' | 'International';
  image: string;
  mustVisit: string[];
  bestTime: string;
  estimatedCost: string;
  description: string;
  descriptionSi?: string;
  rating: number;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  priceRange: string;
  rating: number;
  image: string;
  vibe: 'Luxury' | 'Boutique' | 'Heritage' | 'Nature';
  amenities: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  content: string;
  location?: string;
}

export interface BudgetResult {
  total: number;
  perDay: number;
  breakdown: {
    transport: number;
    food: number;
    stay: number;
    activities: number;
  };
}

export interface Feedback {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}
