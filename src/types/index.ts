export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'food' | 'seasonal';
  image: string;
  dietary?: ('vegan' | 'gluten-free' | 'dairy-free' | 'organic')[];
  ingredients?: string[];
  customizations?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  image?: string;
  source: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'interior' | 'latte-art' | 'events' | 'products';
}

export interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

export interface NewsletterForm {
  email: string;
}
