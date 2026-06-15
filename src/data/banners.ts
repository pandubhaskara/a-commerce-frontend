import type { Banner } from '../types';

export const banners: Banner[] = [
  {
    id: 'banner-1',
    title: 'Summer Collection 2026',
    subtitle: 'Discover the latest trends with up to 40% off on select styles. Limited time only.',
    ctaText: 'Shop Now',
    ctaLink: '/products?tag=summer',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=700&fit=crop',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.85) 0%, rgba(79,70,229,0.7) 50%, rgba(6,182,212,0.6) 100%)',
  },
  {
    id: 'banner-2',
    title: 'New Arrivals',
    subtitle: 'Be the first to wear what\'s next. Fresh drops every week.',
    ctaText: 'Explore',
    ctaLink: '/products?filter=new',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&h=700&fit=crop',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.85) 0%, rgba(59,130,246,0.7) 50%, rgba(124,58,237,0.6) 100%)',
  },
  {
    id: 'banner-3',
    title: 'Premium Essentials',
    subtitle: 'Timeless pieces crafted from the finest materials. Invest in quality.',
    ctaText: 'View Collection',
    ctaLink: '/products?tag=luxury',
    image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600&h=700&fit=crop',
    gradient: 'linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(124,58,237,0.6) 50%, rgba(6,182,212,0.4) 100%)',
  },
];
