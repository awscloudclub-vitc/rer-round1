import React from 'react';
import { practitionersData } from '../data/content';

export default function Team() {
  return (
    <section id="practitioners" className="team">
      <div className="reveal">
        <p className="section-label">Our Practitioners</p>
        <h2 className="section-title">
          Meet the people<br />in your <em>corner</em>
        </h2>
      </div>
      <div className="team-grid">
        {practitionersData.map((practitioner) => {
          const IconComponent = practitioner.icon;
          return (
            <div
              key={practitioner.id}
              className="team-card reveal"
              style={{ transitionDelay: practitioner.delay }}
            >
              <div className={`team-photo ${practitioner.photoClass}`} aria-hidden="true">
                <IconComponent size={44} strokeWidth={1.7} />
              </div>
              <h3 className="team-name">{practitioner.name}</h3>
              <p className="team-role">{practitioner.role}</p>
              <p className="team-cred">{practitioner.cred}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
