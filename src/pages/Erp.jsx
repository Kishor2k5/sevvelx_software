import React from 'react';
import ServicePage from './ServicePage';
import { Layers } from 'lucide-react';

const service = {
  title: 'ERP Systems',
  icon: <Layers size={24} />,
  glow: '80 100 70',
  colors: ['#5227FF', '#FF9FFC', '#00d4ff'],
  shortDesc: 'Enterprise-grade management platforms for end-to-end business operations.',
  fullDesc: 'Our ERP systems are engineered for scalability and performance. We provide comprehensive solutions for inventory management, supply chain tracking, financial reporting, and human resource management, all integrated into a unified, high-security dashboard.',
};

export default function ErpPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
