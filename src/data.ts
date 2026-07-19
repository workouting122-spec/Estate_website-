import { Property, Testimonial } from './types';

export const propertiesData: Property[] = [
  {
    id: 'prop-1',
    title: 'Luxury 3 BHK Builder Floor with Modular Kitchen',
    type: 'Residential',
    bhk: 3,
    purpose: 'Buy',
    price: '₹75 Lakhs',
    priceValue: 7500000,
    location: 'Bhagwati Garden, Dwarka Mor, New Delhi',
    area: '1250 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Modular Kitchen', 'Car Parking', 'Near Metro Station', 'Gated Society', 'Intercom'],
    description: 'A beautifully designed semi-furnished 3 BHK builder floor with an elegant modular kitchen, state-of-the-art wooden wardrobes, premium sanitary fittings, and located just 2 minutes walking distance from Dwarka Mor Metro Station.',
    isFeatured: true
  },
  {
    id: 'prop-2',
    title: 'Premium 2 BHK Semi-Furnished Residential Apartment',
    type: 'Residential',
    bhk: 2,
    purpose: 'Buy',
    price: '₹45 Lakhs',
    priceValue: 4500000,
    location: 'Bhagwati Garden, Uttam Nagar, New Delhi',
    area: '900 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Lift Access', 'Reserved Parking', 'Balcony', 'Modular Wardrobes', 'LED Panel'],
    description: 'This gorgeous 2 BHK semi-furnished floor is perfect for a small family. It features high-quality vitrified tiles, false ceiling with modern lighting, and a well-ventilated spacious living room.',
    isFeatured: true
  },
  {
    id: 'prop-3',
    title: 'Commercial Shop in Prime Market Area',
    type: 'Commercial',
    purpose: 'Buy',
    price: '₹1.2 Crores',
    priceValue: 12000000,
    location: 'Main Road, Uttam Nagar, New Delhi',
    area: '450 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Main Road Facing', 'Double Height Ceiling', 'Heavy Footfall', 'Power Backup', 'Washroom'],
    description: 'Premium commercial space with excellent visibility and constant heavy footfall. Ideally suited for retail showrooms, medical clinics, offices, or franchise stores.',
    isFeatured: true
  },
  {
    id: 'prop-4',
    title: '4 BHK Luxury Independent Floor with Private Terrace',
    type: 'Residential',
    bhk: 4,
    purpose: 'Buy',
    price: '₹1.4 Crores',
    priceValue: 14000000,
    location: 'Dwarka Mor, Sector 15, New Delhi',
    area: '2100 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Private Terrace', 'Modular Wardrobes', 'Smart Home Locks', 'Washing Area', '2 Car Parks'],
    description: 'Ultra-luxurious 4 BHK Independent Floor boasting premium Italian marble flooring, individual elevator, high-end modular fittings, and a sprawling private terrace with garden landscaping.',
    isFeatured: false
  },
  {
    id: 'prop-5',
    title: 'Residential Plot in Gated Township for Dream Home',
    type: 'Plot',
    purpose: 'Buy',
    price: '₹95 Lakhs',
    priceValue: 9500000,
    location: 'Vipipin Garden, Dwarka Mor, New Delhi',
    area: '150 sq.yards',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Gated Entrance', '30 Feet Road Width', 'Registry Property', 'Water Connection', 'Immediate Registry'],
    description: 'Freehold residential plot available for sale in a highly secure, gated community. Ideal for building custom multi-story builder floors with complete legal approvals and registry.',
    isFeatured: true
  },
  {
    id: 'prop-6',
    title: 'Compact 1 BHK Cozy Builder Floor near Metro',
    type: 'Residential',
    bhk: 1,
    purpose: 'Rent',
    price: '₹12,000 / month',
    priceValue: 12000,
    location: 'Bhagwati Garden, Dwarka Mor, New Delhi',
    area: '550 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Semi-Furnished', 'Near Metro Station', 'Boring Water', 'Separate Electricity Meter'],
    description: 'A cozy and affordable semi-furnished 1 BHK flat located on the second floor, perfect for bachelors or working couples. Just 300 meters from Dwarka Mor metro station.',
    isFeatured: false
  },
  {
    id: 'prop-7',
    title: 'Spacious 2 BHK Builder Floor on Rent',
    type: 'Residential',
    bhk: 2,
    purpose: 'Rent',
    price: '₹18,000 / month',
    priceValue: 18000,
    location: 'Bhagwati Garden, Dwarka Mor, New Delhi',
    area: '850 sq.ft.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['Balcony', 'Semi-Furnished', 'Modular Kitchen', 'Reserved Bike Parking'],
    description: 'An airy 2 BHK floor offering bright natural lighting, modern modular woodwork, vitrified tile flooring, and clean, reliable water supply in Bhagwati Garden.',
    isFeatured: false
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sanjeev Sharma',
    role: 'Home Owner in Dwarka Mor',
    text: 'Kartar Real Estate made our dream of buying a home in Bhagwati Garden come true! Their legal assistance was absolutely flawless, and they guided us at every step. Ankit Sethi was incredibly patient and honest throughout our search.',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Meenakshi Gupta',
    role: 'Commercial Investor',
    text: 'Highly professional team. I was looking for a solid commercial shop in Uttam Nagar and they offered me the absolute best deal with amazing high returns. Their transparency and quick paper work is commendable.',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Rohan Mehra',
    role: '1 BHK Tenant',
    text: 'Finding a semi-furnished 1 BHK flat on rent near Dwarka Mor Metro Station was a breeze with Kartar Real Estate. Low service charges, extremely friendly attitude, and quick execution.',
    rating: 4
  }
];

export const servicesData = [
  {
    id: 'buy',
    title: 'Buy',
    description: 'We help you find and purchase premium residential or commercial properties that fit your vision and budget.'
  },
  {
    id: 'sale',
    title: 'Sale',
    description: 'Maximize your property value by listing with us. We connect you with verified buyers and handle negotiations.'
  },
  {
    id: 'rent',
    title: 'Rent',
    description: 'Get access to curated rental properties near metro stations, parks, and top-tier amenities at fair pricing.'
  },
  {
    id: 'investment',
    title: 'Investment',
    description: 'Maximize your wealth. We offer tailored advice on high-yield plots, commercial spaces, and pre-launches.'
  }
];

export const uspsData = [
  {
    title: 'Best Deals',
    description: 'Great Properties, Great Value',
    iconName: 'Sparkles'
  },
  {
    title: 'Trusted Service',
    description: 'Honest Advice, Happy Clients',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Legal Assistance',
    description: 'Complete Support, Safe & Secure',
    iconName: 'FileText'
  },
  {
    title: 'Dream Home',
    description: 'We Help You Find The Perfect Home',
    iconName: 'Home'
  },
  {
    title: 'High Returns',
    description: 'Smart Investment, Better Future',
    iconName: 'TrendingUp'
  }
];
