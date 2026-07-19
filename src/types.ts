export interface Property {
  id: string;
  title: string;
  type: 'Residential' | 'Commercial' | 'Plot';
  bhk?: 1 | 2 | 3 | 4;
  purpose: 'Buy' | 'Rent';
  price: string;
  priceValue: number; // For filtering
  location: string;
  area: string;
  images: string[];
  features: string[];
  description: string;
  isFeatured?: boolean;
}

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  message: string;
  propertyTitle?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}
