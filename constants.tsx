
import { Contract, Testimonial } from './types';

export const ENQUIRY_TYPEFORM_URL = "https://rodf2nndrke.typeform.com/to/ZrEgA2uH";
export const SQUARE_JOIN_URL = "https://square.link/u/OWpvewa9";

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'CON-101',
    title: 'Modern Kitchen Remodel',
    client: 'Jonathan Vance',
    location: 'Chelsea, London',
    value: '£12,500',
    status: 'new',
    trade: 'General Construction',
    description: 'Full strip-out and installation of luxury kitchen fittings including island unit.',
    date: '2024-05-20'
  },
  {
    id: 'CON-102',
    title: 'Rewiring - Victorian Terrace',
    client: 'Sarah Jenkins',
    location: 'Richmond, Surrey',
    value: '£4,200',
    status: 'pending',
    trade: 'Electrical',
    description: 'Full domestic rewiring for a 4-bedroom property with smart home integration.',
    date: '2024-05-18'
  },
  {
    id: 'CON-103',
    title: 'Garden Office Construction',
    client: 'The Croft Family',
    location: 'Oxford, UK',
    value: '£22,000',
    status: 'active',
    trade: 'Carpentry',
    description: 'Bespoke timber frame garden studio with insulation and double glazing.',
    date: '2024-05-15'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Mark Thompson",
    role: "Director",
    company: "Thompson Build Ltd",
    content: "National Contracts Company changed our business. We no longer spend hours on marketing; high-quality contracts just appear in our dashboard every morning.",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    role: "Lead Architect",
    company: "Studio 24",
    content: "The distribution logic is flawless. We get leads that actually match our expertise and scale. Highly recommended for serious tradespeople.",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "James Wilson",
    role: "Owner",
    company: "Wilson Electric",
    content: "The interface is so clean. I can manage my entire pipeline from the backend without any clutter. It's the gold standard for lead distribution.",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];
