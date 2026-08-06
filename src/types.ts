export interface ServiceOption {
  id: string;
  name: string;
  category: 'video' | 'design' | 'web' | 'growth';
  description: string;
  turnaround: string;
  basePrice: number;
  iconName: string;
}

export interface ProjectQuoteState {
  email: string;
  selectedServices: string[];
  timeline: 'rush_24h' | 'standard_48h' | 'flexible_7d';
  volume: 'one_off' | 'monthly_retainer' | 'enterprise';
  brandName?: string;
  notes?: string;
}

export interface WorkProject {
  id: string;
  title: string;
  client: string;
  category: 'Video Editing' | 'Design' | 'Web & Apps' | 'Growth';
  turnaround: string;
  thumbnail: string;
  metrics: string;
  videoUrl?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
  deliverable: string;
}
