export type Tab = 'home' | 'explore' | 'post' | 'chat' | 'profile';

export interface Listing {
  id: string;
  title: string;
  price: string;
  location: string;
  time: string;
  sellerRating: number;
  image: string;
  category: string;
  isFeatured?: boolean;
}

export interface ExploreItem {
  id: string;
  name: string;
  description: string;
  location: string;
  image: string;
  category: 'Resorts' | 'Crafts' | 'Activity' | 'Food';
}

export interface ChatThread {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  avatar: string;
  isActive?: boolean;
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  reply?: {
    text: string;
    date: string;
  };
}
