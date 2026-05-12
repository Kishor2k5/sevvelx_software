import React from 'react';
import ServicePage from './ServicePage';
import { ShoppingCart } from 'lucide-react';

const service = {
  title: 'E-Commerce',
  icon: <ShoppingCart size={24} />,
  glow: '240 100 70',
  colors: ['#818cf8', '#c084fc', '#f472b6'],
  shortDesc: 'Modern scalable shopping experiences with integrated payment gateways.',
  fullDesc: 'We build high-converting e-commerce platforms that offer seamless shopping experiences. From custom product configurators to real-time inventory sync and secure multi-currency payment gateways, we ensure your online store is ready for global scale.',
};

export default function ECommercePage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
