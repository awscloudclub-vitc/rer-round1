import React from 'react';
import { Flower2, Wind, Leaf, Moon, HeartPulse } from 'lucide-react';
import { approachSteps, sdgData } from '../data/content';

export default function Approach() {
  return (
    <section id="approach" className="approach">
      <div className="approach-content reveal">
        <p className="section-label">Our Approach</p>
        <h2 className="section-title">
          Healing is<br />a <em>journey</em>,<br />not a quick fix
        </h2>
        <div className="approach-steps">
          {approachSteps.map((step) => (
            <div key={step.num} className="step">
              <span className="step-num" aria-hidden="true">{step.num}</span>
              <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="approach-sdg">
          <div className="sdg-badge">
            <HeartPulse size={14} strokeWidth={2} aria-hidden="true" />
            <span>{sdgData.badge}</span>
          </div>
          <p className="sdg-statement">
            <strong>{sdgData.statement}</strong>
            {sdgData.alignment}
          </p>
        </div>
      </div>
      <div className="approach-visual">
        <div className="circle-ring" aria-hidden="true">
          <div className="ring ring1"></div>
          <div className="ring ring2"></div>
          <div className="ring ring3"></div>
          <div className="ring-center">
            <Flower2 size={56} strokeWidth={1.5} />
          </div>
          <div className="floating-pill fp1">
            <Wind size={16} strokeWidth={1.8} />
            <span>Mindfulness</span>
          </div>
          <div className="floating-pill fp2">
            <Leaf size={16} strokeWidth={1.8} />
            <span>Nutrition</span>
          </div>
          <div className="floating-pill fp3">
            <Moon size={16} strokeWidth={1.8} />
            <span>Sleep</span>
          </div>
        </div>
      </div>
    </section>
  );
}
