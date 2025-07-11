
export interface Artist {
  id: string;
  username: string;
  category: 'Music' | 'Dance' | 'Drama' | 'Puppetry' | 'Visual Arts';
  description: string; // Short description for cards
  imageUrl: string;
  location?: string; // General service location (e.g., "Jaipur, Rajasthan")
  detailedProfile: string; // Could be markdown or rich text
  rating?: number; // e.g., 4.5
  priceRange?: '$' | '$$' | '$$$'; // Categorical representation of price
  dataAiHint?: string;
  unavailableDates?: string[]; // YYYY-MM-DD format

  // Contact & pricing
  phone: string;
  email?: string;
  budget: {
    average: string;
    minimum: string;
  };
  razorpayId?: string;
  razorpaySecret?: string;
  city: string;
  state: string;
  performAbroad?: boolean;
  performPanIndia?: boolean;

  /**
   * Preferred locations mapped by state → cities
   * Example: { "Rajasthan": ["Jaipur", "Udaipur"], "Maharashtra": ["Mumbai", "Pune"] }
   */
  preferredLocations?: Record<string, string[]>;

  // 🔥 Media galleries
  galleryImages?: string[]; // List of image URLs uploaded by the artist
  videoGallery?: string[];  // List of video URLs uploaded by the artist
}

export interface UserProfile {
  id: string;
  username: string;
  name: {
    firstName: string;
    lastName: string;
  };
  email: string;
  phone: string;
  address: string;
  role?: string; // Optional, default "user"
  createdAt?: string;
  updatedAt?: string;
}

export interface Booking {
  _id: string;
  eventName: string;
  eventDate: string;
  eventTime: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  venue: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentMethod: string;
  paymentStatus?: 'unpaid' | 'advance_paid' | 'fully_paid';
  requirements?: string;
  artistId: {
    _id: string;
    username: string;
    category: string;
  };
}

export interface Payment {
  _id: string;
  bookingId: string;
  artistId: string;
  userId: string;
  eventName: string;
  eventDate: string;
  amount: number;
  paymentType: 'advance' | 'remaining';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: 'success' | 'failed';
  createdAt?: string;
  updatedAt?: string;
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

// export interface Booking {
//   _id: string;
//   eventName: string;
//   eventDate: string;
//   eventTime: string;
//   venue: string;
//   contactName: string;
//   contactPhone: string;
//   contactEmail: string;
//   requirements?: string;
//   paymentMethod: 'card' | 'upi' | 'netbanking';
//   status: 'pending' | 'confirmed' | 'cancelled';
// }
