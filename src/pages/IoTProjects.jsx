import React from 'react';
import ServicePage from './ServicePage';
import { Server } from 'lucide-react';

const service = {
  title: 'IoT Projects',
  icon: <Server size={24} />,
  glow: '40 100 70',
  colors: ['#f59e0b', '#f43f5e', '#5227FF'],
  shortDesc: 'Connected device solutions and real-time data dashboards for smart automation.',
  fullDesc: 'Bridging the physical and digital worlds with robust IoT solutions. We develop custom firmware, hardware integrations, and real-time monitoring dashboards that allow you to track and control your assets remotely with high precision and low latency.',
};

export default function IoTProjectsPage({ onBack, onEnquiry }) {
  return <ServicePage service={service} onBack={onBack} onEnquiry={onEnquiry} />;
}
