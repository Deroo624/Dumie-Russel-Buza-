import { Listing, ExploreItem, ChatThread, Review } from './types';

export const CATEGORIES = [
  'Fish & Food', 'Transport', 'Rentals', 'Jobs', 'Electronics', 'Crafts'
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'John T.',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
    rating: 5,
    comment: 'Great seller! The kapenta was fresh and well-packaged.',
    date: '2 days ago'
  },
  {
    id: 'r2',
    author: 'Maria L.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
    rating: 4,
    comment: 'Smooth transaction. Highly recommended.',
    date: '1 week ago'
  }
];

export const LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Fresh Binga Kapenta',
    price: '$5.00',
    location: 'Binga Harbor',
    time: '2 hours ago',
    sellerRating: 4.8,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=400',
    category: 'Fish & Food',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Toyota Hilux for Hire',
    price: '$80.00/day',
    location: 'Binga Center',
    time: '5 hours ago',
    sellerRating: 4.5,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400',
    category: 'Transport',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Handcrafted Tonga Basket',
    price: '$25.00',
    location: 'Siabuwa',
    time: '1 day ago',
    sellerRating: 5.0,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400',
    category: 'Crafts',
  }
];

export const EXPLORE_ITEMS: ExploreItem[] = [
  {
    id: 'e1',
    name: 'Binga Crocodile Farm',
    description: 'Binga is famous for its crocodiles. Tour the farm and see these incredible reptiles.',
    location: 'Binga',
    image: 'https://images.unsplash.com/photo-1516233758813-a38d024919c5?auto=format&fit=crop&q=80&w=400',
    category: 'Activity',
  },
  {
    id: 'e2',
    name: 'Kulizwe Marina',
    description: 'The perfect spot for boat launches and relaxing by the Zambezi river.',
    location: 'Binga Marina',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400',
    category: 'Resorts',
  }
];

export const CHAT_THREADS: ChatThread[] = [
  {
    id: 'c1',
    name: 'Dumisani B.',
    lastMessage: 'Is the boat still available for Saturday?',
    time: '10:30 AM',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    isActive: true,
  },
  {
    id: 'c2',
    name: 'Sarah M.',
    lastMessage: 'I can pay the $25 today.',
    time: 'Yesterday',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
  }
];
