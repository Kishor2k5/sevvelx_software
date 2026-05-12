import React from 'react';
import { ArrowRight, X } from 'lucide-react';

export default function ServicePage({ service, onBack, onEnquiry }) {
  if (!service) return null;

  const hue = service.glow.split(' ')[0];
  const iconStyle = {
    background: `hsla(${hue}, 100%, 70%, 0.1)`,
    color: `hsl(${hue}, 100%, 70%)`,
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#0a0a0f', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', padding: '1rem 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ color: '#fff', margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>{service.title}</h3>
          <button type="button" className="back-button" onClick={onBack} style={{ margin: 0, marginTop: 0 }}>
            <X size={20} /> Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div className="service-detail-shell glass-card" style={{ maxWidth: '930px', width: '100%' }}>
          <div className="service-detail-header">
            <div className="modal-icon" style={iconStyle}>
              {service.icon}
            </div>

            <div>
              <h1 style={{ margin: 0, marginBottom: '1rem' }}>{service.title}</h1>
              <p className="full-desc" style={{ margin: 0 }}>{service.fullDesc}</p>
            </div>
          </div>

          <div className="service-detail-body">
            <h3>What this service includes</h3>
            <ul>
              <li>Detailed strategy planning and scoping</li>
              <li>Custom implementation tailored to your business needs</li>
              <li>Ongoing support and optimization for long-term growth</li>
            </ul>
            <p>
              Our team works closely with you to deliver a fully managed solution that reduces friction, improves efficiency, and creates a measurable ROI. You will get tailored recommendations, rapid deployment, and transparent collaboration at every step.
            </p>
          </div>

          <div className="service-detail-actions">
            <button className="btn btn-primary" onClick={() => onEnquiry(service.title)}>
              Enquiry Now <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
