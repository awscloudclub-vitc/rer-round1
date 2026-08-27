import React from 'react';
import { Leaf } from 'lucide-react';
import { navLinks } from '../data/content';

export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <a href="#" className="nav-logo">
          <Leaf className="logo-leaf" size={22} strokeWidth={1.8} aria-hidden="true" />
          <span>Serene</span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href="#booking" className="btn-book">Book a Session</a>
      </nav>
    </header>
  );
}
