import React from 'react';
import { 
  Code2, 
  Database, 
  Cloud, 
  Layout, 
  Cpu, 
  Globe, 
  Smartphone, 
  Layers 
} from 'lucide-react';
import './LogoLoop.css';

const LOGOS = [
  { icon: <Code2 size={24} />, name: 'React' },
  { icon: <Database size={24} />, name: 'Node.js' },
  { icon: <Cloud size={24} />, name: 'AWS' },
  { icon: <Layout size={24} />, name: 'Next.js' },
  { icon: <Cpu size={24} />, name: 'Python' },
  { icon: <Globe size={24} />, name: 'MySQL' },
  { icon: <Smartphone size={24} />, name: 'React Native' },
  { icon: <Layers size={24} />, name: 'Docker' },
  { icon: <Code2 size={24} />, name: 'TypeScript' },
  { icon: <Database size={24} />, name: 'PostgreSQL' },
  { icon: <Database size={24} />, name: 'MongoDB' },
  { icon: <Cloud size={24} />, name: 'Vercel' },
  { icon: <Smartphone size={24} />, name: 'Firebase' },
  { icon: <Layout size={24} />, name: 'Tailwind CSS' },
];

const LogoLoop = () => {
  // Triple the logos to ensure a seamless loop
  const displayLogos = [...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <div className="logo-loop-container">
      <div className="logo-loop-track">
        {displayLogos.map((logo, index) => (
          <div key={index} className="logo-item">
            <div className="logo-icon-box">
              {logo.icon}
            </div>
            <span className="logo-name">{logo.name}</span>
          </div>
        ))}
      </div>
      
      {/* Cinematic gradients for smooth fade out at edges */}
      <div className="logo-loop-fade left"></div>
      <div className="logo-loop-fade right"></div>
    </div>
  );
};

export default LogoLoop;
