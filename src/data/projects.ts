export type Category = 'Infographic' | 'Advertising' | 'Slides' | 'Logo' | 'Typography';

export interface Project {
  id: string;
  title: string;
  category: Category;
  year: string;
  type: 'image' | 'website'; // To distinguish between image and external URL/iframe
  mediaSrc: string; // URL for the image or the website
  description?: string; // Optional description for detail page
}

export const categories: Category[] = [
  'Infographic',
  'Advertising',
  'Slides',
  'Logo',
  'Typography',
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Neural Network Evolution',
    category: 'Infographic',
    type: 'image',
    mediaSrc: '/images/project1.png', // Generated Asset
    year: '2024',
    description: 'A visual exploration of how neural networks have evolved over the last decade.',
  },
  {
    id: '2',
    title: 'Future of Mobility',
    category: 'Advertising',
    type: 'website',
    mediaSrc: 'https://example.com', // Placeholder URL
    year: '2024',
    description: 'Interactive campaign showcasing the future of autonomous transportation.',
  },
  {
    id: '3',
    title: 'AI Ethics Presentation',
    category: 'Slides',
    type: 'image',
    mediaSrc: '/images/project3.jpg', // Placeholder
    year: '2023',
    description: 'Keynote slides for the International AI Ethics Conference.',
  },
  {
    id: '4',
    title: 'Generative Art Expo',
    category: 'Advertising',
    type: 'image',
    mediaSrc: '/images/project4.jpg', // Placeholder
    year: '2024',
    description: 'Promotional materials for the Tokyo Generative Art Exhibition.',
  },
  {
    id: '5',
    title: 'Data Flow Analysis',
    category: 'Infographic',
    type: 'image',
    mediaSrc: '/images/project5.jpg', // Placeholder
    year: '2023',
    description: 'Complex data visualization simplified for executive decision making.',
  },
  {
    id: '6',
    title: 'Quantum Computing Brief',
    category: 'Slides',
    type: 'image',
    mediaSrc: '/images/project6.jpg', // Placeholder
    year: '2024',
    description: 'Educational deck explaining quantum computing basics to investors.',
  },
];
