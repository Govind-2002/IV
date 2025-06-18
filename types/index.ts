
export interface Artist {
  id: string;
  username: string;
  category: 'Music' | 'Dance' | 'Drama' | 'Puppetry' | 'Visual Arts';
  description: string; // Short description for cards
  imageUrl: string;
  location?: string; // General service location (e.g., "Jaipur, Rajasthan") - distinct from homeCity/State
  detailedProfile: string; // Could be markdown or rich text
  rating?: number; // e.g., 4.5
  priceRange?: '$' | '$$' | '$$$'; // Categorical representation of price
  dataAiHint?: string;
  unavailableDates?: string[]; // YYYY-MM-DD format

  // New fields from registration update
  phone: string;
  email?: string; // Now optional
  budget: {
    average: string;
    minimum: string;
  };
  city: string;
  state: string;
  performAbroad?: boolean;
  performPanIndia?: boolean;
  preferredLocations?: string;

  // 🔥 Newly added
  galleryImages?: string[]; // List of image URLs uploaded by the artist
}

export interface Product {
  id: string;
  name: string;
  category: string; // e.g., "Handicrafts", "Books", "Apparel"
  description: string;
  price: number;
  imageUrl: string;
  dataAiHint?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface NavItem {
  href: string;
  label: string;
  icon?: React.ElementType;
}

export interface Booking {
  _id: string;
  eventName: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  requirements?: string;
  paymentMethod: 'card' | 'upi' | 'netbanking';
  status: 'pending' | 'confirmed' | 'cancelled';
}
