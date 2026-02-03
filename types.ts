
export interface Contract {
  id: string;
  title: string;
  client: string;
  location: string;
  value: string;
  status: 'pending' | 'active' | 'completed' | 'new';
  trade: string;
  description: string;
  date: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  company: string;
  avatar: string;
}

export enum TradeType {
  PLUMBING = 'Plumbing',
  ELECTRICAL = 'Electrical',
  ROOFING = 'Roofing',
  LANDSCAPING = 'Landscaping',
  CARPENTRY = 'Carpentry',
  GENERAL = 'General Construction'
}
