import React from 'react';
import ServicePage from './ServicePage';
import { Briefcase } from 'lucide-react';

const service = {
  title: 'College Projects',
  icon: <Briefcase size={24} />,
  glow: '0 100 70',
  colors: ['#f43f5e', '#a855f7', '#FF9FFC'],
  shortDesc: 'Academic project development — web apps, AI models, databases, and more.',
  fullDesc: 'Empowering students and researchers with professional-grade project development. We provide expert guidance and implementation for final-year projects, research prototypes, and technical papers across all major computer science domains.',
};

export default function CollegeProjectsPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
