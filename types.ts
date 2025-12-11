export enum Category {
  MOUNTAINS = 'Mountains & Nature',
  BEACHES = 'Beaches & Sea',
  WILDLIFE = 'Wildlife & National Parks',
  HISTORY = 'Historical & Cultural Sites',
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  category: Category;
  imageUrl: string;
}

export interface CultureItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TravelTip {
  id: string;
  title: string;
  content: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
