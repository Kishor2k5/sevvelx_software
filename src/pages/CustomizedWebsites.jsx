import React from 'react';
import ServicePage from './ServicePage';
import { Monitor } from 'lucide-react';

const service = {
  title: 'Customized Websites',
  icon: <Monitor size={24} />,
  glow: '180 100 70',
  colors: ['#00d4ff', '#34d399', '#818cf8'],
  shortDesc: 'Tailor-made websites designed to reflect your brand and convert visitors.',
  fullDesc: 'We create bespoke web experiences that combine stunning aesthetics with high-performance engineering. Our websites are SEO-optimized, mobile-first, and built with modern frameworks to ensure lightning-fast load times and maximum user engagement.',
};

export default function CustomizedWebsitesPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
