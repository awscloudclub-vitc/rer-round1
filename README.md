# Serene — Wellness & Health

## Overview
Serene is a modern, responsive single-page healthcare and holistic wellness web application developed for Round 1 of the Reverse Engineering Roulette competition. The platform aligns directly with **United Nations Sustainable Development Goal 3 (Good Health and Well-being)**, combining contemporary medicine with evidence-based wellness modalities — mental wellness, movement therapy, gut health, sleep optimization, and restorative care.

## Sustainable Development Goal Alignment
- **Target Goal**: **UN SDG 3 — Good Health and Well-being**
- **Core Mission**: Supporting healthier minds, stronger bodies, and sustainable everyday wellbeing through accessible, evidence-based integrative health services.

## Tech Stack
- **React** (Component-driven UI architecture)
- **Vite** (Next-generation frontend tooling and bundler)
- **JavaScript (ES6+)** (Modern vanilla interactivity, DOM safeguards)
- **CSS3** (Custom design tokens, flexbox/grid layouts, keyframe animations)
- **Lucide React** (Consistent, stroke-based iconography)

## Project Structure
```
/
├── public/                 # Static assets directory
│   ├── images/             # Image assets (.gitkeep)
│   ├── icons/              # Custom icon assets (.gitkeep)
│   └── fonts/              # Custom font files (.gitkeep)
├── src/
│   ├── components/         # Modular React UI components
│   │   ├── Navbar.jsx      # Navigation header with section anchors
│   │   ├── Hero.jsx        # Landing hero with animated visual elements
│   │   ├── Services.jsx    # Interactive service discovery cards
│   │   ├── Approach.jsx    # Care methodology & SDG 3 impact block
│   │   ├── Team.jsx        # Practitioner profiles & specialties
│   │   ├── Testimonials.jsx# Client reviews with 5-star ratings
│   │   ├── Booking.jsx     # Client-side discovery call booking form
│   │   └── Footer.jsx      # Footer navigation & SDG alignment note
│   ├── data/
│   │   └── content.js      # Structured content, SDG data & icon config
│   ├── styles/
│   │   └── style.css       # Consolidated stylesheet & responsive rules
│   ├── App.jsx             # Main layout composer & scroll observer
│   └── main.jsx            # Application entry point
├── index.html              # HTML shell & font imports
├── package.json            # Dependencies & script definitions
├── package-lock.json       # Deterministic dependency lockfile
├── vite.config.js          # Vite build and plugin configuration
├── .gitignore              # Ignored build and dependency artifacts
└── README.md               # Project documentation
```

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

## Production Build

```bash
# 1. Build optimized production assets
npm run build

# 2. Preview the production build locally
npm run preview
```
