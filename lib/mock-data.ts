
import type { Artist, Product } from '@/types';

export const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'Rhythmic Souls Ensemble',
    category: 'Music',
    description: 'A premier jazz ensemble known for their soulful melodies and intricate improvisations. Perfect for sophisticated events.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'indian music concert',
    location: 'Mumbai, Maharashtra', // General service location
    detailedProfile: 'Rhythmic Souls Ensemble has captivated audiences for over a decade with their masterful renditions of traditional Indian ragas and lively folk tunes. They specialize in sitar, tabla, and flute performances, creating an immersive cultural experience.',
    rating: 5.0,
    priceRange: '$$$', // Categorical display
    unavailableDates: ['2025-06-15', '2024-09-15', '2024-10-01'],
    // New fields
    phoneNumber: '+919876543210',
    email: 'rhythmicsouls@example.com',
    budget: '₹25,000 - ₹50,000 per event',
    homeCity: 'Mumbai',
    homeState: 'Maharashtra',
    preferredLocations_abroad: true,
    preferredLocations_panIndia: true,
    preferredLocations_specific: 'Delhi, Bangalore, Chennai',
  },
  {
    id: '2',
    name: 'Nrityaangana Dance Academy',
    category: 'Dance',
    description: 'Elegant Bharatanatyam and Kathak performances by an acclaimed academy.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'indian classical dance',
    location: 'Delhi, NCR',
    detailedProfile: 'Founded by renowned dancer Priya Sharma, Nrityaangana Dance Academy showcases the grace and storytelling of Bharatanatyam and Kathak. Their performances are known for intricate footwork, expressive storytelling, and vibrant costumes.',
    rating: 4.8,
    priceRange: '$$',
    unavailableDates: [],
    phoneNumber: '+919123456789',
    budget: '₹15,000 per performance',
    homeCity: 'New Delhi',
    homeState: 'Delhi',
    preferredLocations_panIndia: true,
  },
  {
    id: '3',
    name: 'Manch Theatre Group',
    category: 'Drama',
    description: 'Thought-provoking plays based on Indian epics and contemporary themes.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'indian theatre stage',
    location: 'Kolkata, West Bengal',
    detailedProfile: 'Manch Theatre Group is dedicated to exploring the rich narratives of Indian epics and addressing modern societal issues through compelling theatrical productions. Their actors are praised for powerful performances and innovative staging.',
    rating: 4.5,
    priceRange: '$$',
    unavailableDates: ['2024-09-20', '2024-09-21', '2024-09-22'],
    phoneNumber: '+919988776655',
    budget: '₹10,000 - ₹20,000 per show',
    homeCity: 'Kolkata',
    homeState: 'West Bengal',
    preferredLocations_specific: 'Mumbai, Pune, Bhubaneswar',
  },
  {
    id: '4',
    name: 'Kathputli Kings',
    category: 'Puppetry',
    description: 'Traditional Rajasthani puppetry bringing ancient tales to life with vibrant puppets.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'rajasthani puppets show',
    location: 'Jaipur, Rajasthan',
    detailedProfile: 'The Kathputli Kings are masters of the ancient art of Rajasthani string puppetry. Their colorful puppets and enchanting stories transport audiences to a world of folklore, valor, and romance, preserving a cherished cultural heritage.',
    rating: 4.7,
    priceRange: '$',
    phoneNumber: '+919223344556',
    budget: '₹5,000 per show',
    homeCity: 'Jaipur',
    homeState: 'Rajasthan',
    preferredLocations_panIndia: true,
  },
   {
    id: '5',
    name: 'Swar Harmony',
    category: 'Music',
    description: 'Soothing Carnatic vocals and instrumental fusion creating a mesmerizing experience.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'carnatic music performance',
    location: 'Chennai, Tamil Nadu',
    detailedProfile: 'Swar Harmony blends the intricate melodies of Carnatic music with contemporary instrumental arrangements. Led by vocalist Ananya Krishnan, the group is known for its soul-stirring performances that bridge tradition and innovation.',
    rating: 4.9,
    priceRange: '$$$',
    phoneNumber: '+919334455667',
    budget: '₹30,000 onwards',
    homeCity: 'Chennai',
    homeState: 'Tamil Nadu',
    preferredLocations_abroad: false,
    preferredLocations_panIndia: true,
  },
  {
    id: '6',
    name: 'Abstract Visionaries',
    category: 'Visual Arts',
    description: 'A collective of painters creating stunning abstract pieces that evoke emotion and thought. Available for commissions and exhibitions.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'abstract art painting',
    location: 'Paris, FR', // Example, can be Indian city
    detailedProfile: 'Abstract Visionaries is a dynamic group of contemporary artists specializing in large-scale abstract paintings. Their work explores themes of nature, spirituality, and human emotion, using bold colors and innovative techniques.',
    rating: 5.0,
    priceRange: '$$$',
    phoneNumber: '+33123456789',
    budget: 'Contact for commission rates',
    homeCity: 'Paris', // Assuming if Visual Artist is based there
    homeState: 'Ile-de-France', // Or relevant region
    preferredLocations_abroad: true,
  },
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Handcrafted Wooden Elephant',
    category: 'Handicrafts',
    description: 'Beautifully carved wooden elephant statue, perfect for home decor.',
    price: 450,
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'wooden elephant handicraft'
  },
  {
    id: 'p2',
    name: 'Bhagavad Gita - Illustrated Edition',
    category: 'Books',
    description: 'An inspiring edition of the Bhagavad Gita with stunning illustrations.',
    price: 799,
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'bhagavad gita book'
  },
  {
    id: 'p3',
    name: 'Silk Saree with Zari Border',
    category: 'Apparel',
    description: 'Elegant traditional silk saree with intricate Zari work.',
    price: 3500,
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'silk saree'
  },
  {
    id: 'p4',
    name: 'Terracotta Diyas (Set of 4)',
    category: 'Decor',
    description: 'Hand-painted terracotta diyas for festive occasions.',
    price: 250,
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'terracotta diyas'
  },
];

export const artistCategories = ['All','Music', 'Dance', 'Drama', 'Puppetry', 'Visual Arts'];
export const productCategories = ['Handicrafts', 'Books', 'Apparel', 'Decor', 'Spiritual Items'];
export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export const indianMajorCities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];


// Mock credentials for login
export const mockUserCredentials = {
  email: 'user@example.com',
  password: 'password123',
};

export const mockArtistCredentials = {
  id: '1', // Corresponds to Rhythmic Souls Ensemble
  email: 'artist@example.com',
  password: 'password123',
};
