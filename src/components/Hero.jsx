import React from 'react';
import { Sprout, Flower2, BadgeCheck } from 'lucide-react';
import { trustAvatars } from '../data/content';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-pill">
          <Sprout size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Evidence-based holistic care</span>
        </div>
        <h1 className="hero-title">
          Your health,<br />
          <em>whole</em> and<br />
          thriving
        </h1>
        <p className="hero-sub">
          Serene combines modern medicine with time-honoured wellness practices to help you feel genuinely well — body, mind, and spirit.
        </p>
        <div className="hero-actions">
          <a href="#booking" className="btn-primary">Book a consultation</a>
          <a href="#approach" className="btn-link">Learn our approach →</a>
        </div>
        <div className="hero-trust">
          <div className="trust-avatars" aria-hidden="true">
            {trustAvatars.map((avatar, idx) => (
              <div
                key={idx}
                className="trust-avatar"
                style={{ background: avatar.bg }}
              >
                {avatar.initials}
              </div>
            ))}
          </div>
          <p className="trust-text">
            <strong>4,200+ clients</strong> have begun their wellness journey with us
          </p>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-img-wrap">
          <div className="hero-img" aria-hidden="true">
            <Flower2 size={88} strokeWidth={1.4} />
          </div>
          <div className="hero-badge">
            <div className="badge-val">98%</div>
            <div className="badge-label">Client satisfaction rate</div>
          </div>
          <div className="hero-badge2">
            <BadgeCheck className="badge2-icon" size={24} strokeWidth={1.8} aria-hidden="true" />
            <div className="badge2-text">
              Certified<br />practitioners
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
