import React from 'react';
import ServicePage from './ServicePage';
import { Globe } from 'lucide-react';

const service = {
  title: 'Marketplace Services',
  icon: <Globe size={24} />,
  glow: '300 100 70',
  colors: ['#FF9FFC', '#5227FF', '#818cf8'],
  shortDesc: 'Expert support for Amazon & Flipkart — helping you with product listing and driving consistent sales growth.',
  fullDesc: 'Maximize your presence on India\'s leading marketplaces. Our services include optimized product listing, A+ content creation, inventory health management, and strategic advertising support for Amazon and Flipkart to significantly boost your sales velocity.',
};

export default function MarketplaceServicesPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
