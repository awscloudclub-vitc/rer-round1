import React from 'react';
import { servicesData } from '../data/content';

export default function Services() {
  const handleServiceSelect = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
      const emailInput = document.getElementById('cta-email');
      if (emailInput) {
        setTimeout(() => {
          emailInput.focus({ preventScroll: true });
        }, 400);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleServiceSelect();
    }
  };

  return (
    <section id="services" className="services">
      <div className="services-header reveal">
        <div>
          <p className="section-label">What we offer</p>
          <h2 className="section-title">
            Care tailored<br />to <em>you</em>
          </h2>
        </div>
        <a href="#services" className="section-link">View all services →</a>
      </div>
      <div className="services-grid">
        {servicesData.map((service) => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              className="service-card reveal"
              style={{ transitionDelay: service.delay }}
              tabIndex={0}
              role="button"
              aria-label={`${service.name}: ${service.desc} ${service.duration}. Click to book consultation.`}
              onClick={handleServiceSelect}
              onKeyDown={handleKeyDown}
            >
              <div className="service-icon" aria-hidden="true">
                <IconComponent size={36} strokeWidth={1.8} />
              </div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.desc}</p>
              <p className="service-duration">{service.duration}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
