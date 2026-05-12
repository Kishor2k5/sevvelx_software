import React from 'react';
import ServicePage from './ServicePage';
import { Code2 } from 'lucide-react';

const service = {
  title: 'AI & ML Projects',
  icon: <Code2 size={24} />,
  glow: '270 100 70',
  colors: ['#a855f7', '#5227FF', '#00d4ff'],
  shortDesc: 'Intelligent solutions — predictive models, data pipelines, NLP, and computer vision.',
  fullDesc: 'Harness the power of Artificial Intelligence to transform your data into actionable insights. We build custom machine learning models, natural language processing pipelines, and computer vision applications that automate complex tasks and drive intelligent decision-making.',
};

export default function AIMLProjectsPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
