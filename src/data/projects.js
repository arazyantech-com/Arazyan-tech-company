import { expertAdvisors } from './expertAdvisors';

const companyProjects = expertAdvisors.map((product) => ({
  title: product.name,
  description: product.description,
  image: product.image,
  imageAlt: product.imageAlt,
  category: 'Existing company project · Expert Advisor',
  detail: `${product.edition} · ${product.priceLabel}`,
  type: 'company',
}));

const showcaseProjects = [
  {
    title: 'Student Management System',
    description: 'A demonstration project showcasing a modern, responsive platform for student administration and academic management.',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Students learning in a classroom',
    category: 'Demonstration project',
    type: 'showcase',
    features: [
      'Student registration and profiles',
      'Student records and academic management',
      'Administrative dashboard',
      'Modern, responsive interface',
    ],
  },
  {
    title: 'Premium Business & Cooperative Management System',
    description: 'A demonstration project showcasing professional tools for managing cooperative members, finances, and business operations.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Business team collaborating around a table',
    category: 'Demonstration project',
    type: 'showcase',
    features: [
      'Member registration and management',
      'Financial and transaction management',
      'Administrative dashboard',
      'Business reporting and management tools',
      'Modern, professional, responsive interface',
    ],
  },
];

export const projects = [...companyProjects, ...showcaseProjects];
