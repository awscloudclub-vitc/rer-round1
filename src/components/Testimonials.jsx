import React from 'react';
import { Star, UserRound } from 'lucide-react';
import { testimonialsData } from '../data/content';

export default function Testimonials() {
  return (
    <section id="resources" className="testimonials">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label">Client Stories</p>
        <h2 className="section-title">
          Real people, real <em>results</em>
        </h2>
      </div>
      <div className="test-grid">
        {testimonialsData.map((test) => (
          <div
            key={test.id}
            className="test-card reveal"
            style={{ transitionDelay: test.delay }}
          >
            <div className="test-stars" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  strokeWidth={2}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="test-text">{test.text}</blockquote>
            <div className="test-author">
              <div className="test-avatar" aria-hidden="true">
                <UserRound size={20} strokeWidth={1.8} />
              </div>
              <div>
                <p className="test-name">{test.name}</p>
                <p className="test-role">{test.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
