import React from 'react';
import { Leaf } from 'lucide-react';
import { footerLinks, sdgData } from '../data/content';

export default function Footer() {
  return (
    <footer>
      <div>
        <a href="#" className="footer-logo">
          <Leaf size={22} strokeWidth={1.8} aria-hidden="true" />
          <span>Serene</span>
        </a>
        <p className="footer-copy" id="privacy">
          © 2024 Serene Wellness. All rights reserved.
        </p>
        <p className="footer-sdg">
          {sdgData.alignment}
        </p>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        {footerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.ariaLabel || undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
