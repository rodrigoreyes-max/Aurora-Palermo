import { NavItem, PhilosophyItem, ServiceItem } from './types';

export const ASSETS = {
  LOGO: '/logo.png',
  MODEL_GREEN: '/IMG_6733.jpg',
  MODEL_BLACK: '/IMG_6886.jpg',
  MODEL_BLONDE: '/IMG_7392.jpg',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'The Artisan', href: '#about' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    title: 'Timeless Design',
    description: 'We believe in creating pieces that endure beyond fleeting fashion trends, becoming cherished heirlooms for generations.'
  },
  {
    title: 'Exceptional Quality',
    description: 'Our commitment to excellence means using only the finest materials and artisanal craftsmanship in every detail.'
  },
  {
    title: 'Personal Touch',
    description: 'Jewelry is personal. Each piece we create is designed to tell your unique story and celebrate your most precious moments.'
  }
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    title: 'Custom Design & Consultation',
    description: 'Collaborate with us to bring your dream piece to life, from initial sketch to final polish.'
  },
  {
    title: 'Fine Jewelry Curation',
    description: 'Expert guidance in building a sophisticated and versatile jewelry collection.'
  },
  {
    title: 'Precious Stone Sourcing',
    description: 'Access to rare and ethically sourced gemstones from India, Mexico, and around the world.'
  }
];