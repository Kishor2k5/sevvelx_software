import React from 'react';
import ServicePage from './ServicePage';
import { FileText } from 'lucide-react';

const service = {
  title: 'Billing Systems',
  icon: <FileText size={24} />,
  glow: '150 100 70',
  colors: ['#34d399', '#f59e0b', '#38bdf8'],
  shortDesc: 'Smart invoicing and billing solutions with GST compliance and reporting.',
  fullDesc: 'Streamline your financial operations with our intelligent billing software. Features include automated GST invoice generation, real-time expense tracking, aging reports, and seamless integration with existing accounting software to ensure error-free financial management.',
};

export default function BillingSystemsPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
