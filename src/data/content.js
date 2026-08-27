import {
  Brain,
  Activity,
  Apple,
  Moon,
  Leaf,
  HeartPulse,
  Stethoscope,
  Sprout,
  Accessibility,
} from 'lucide-react';

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Practitioners', href: '#practitioners' },
  { label: 'Resources', href: '#resources' },
];

export const trustAvatars = [
  { initials: 'A', bg: '#7a9e7e' },
  { initials: 'B', bg: '#c4825a' },
  { initials: 'C', bg: '#5c8260' },
  { initials: 'D', bg: '#8a9080' },
];

export const servicesData = [
  {
    id: 'mental-wellness',
    icon: Brain,
    name: 'Mental Wellness',
    desc: 'One-on-one therapy, mindfulness coaching, and stress management programs tailored to your unique circumstances.',
    duration: '50 min · from $120',
    delay: '0s',
  },
  {
    id: 'movement-body',
    icon: Activity,
    name: 'Movement & Body',
    desc: 'Physiotherapy, yoga therapy, and personalised exercise programs to restore strength, mobility, and vitality.',
    duration: '60 min · from $95',
    delay: '0.1s',
  },
  {
    id: 'nutrition-gut-health',
    icon: Apple,
    name: 'Nutrition & Gut Health',
    desc: 'Evidence-based nutrition counselling with functional testing to optimise your digestion and energy levels.',
    duration: '45 min · from $110',
    delay: '0.2s',
  },
  {
    id: 'sleep-optimisation',
    icon: Moon,
    name: 'Sleep Optimisation',
    desc: 'Comprehensive sleep assessment and personalised programs combining CBT-I, circadian rhythms, and lifestyle medicine.',
    duration: '50 min · from $130',
    delay: '0.1s',
  },
  {
    id: 'herbal-integrative',
    icon: Leaf,
    name: 'Herbal & Integrative',
    desc: 'Naturopathic consultations blending herbal medicine with conventional diagnostic approaches for whole-body care.',
    duration: '60 min · from $105',
    delay: '0.2s',
  },
  {
    id: 'restorative-therapies',
    icon: HeartPulse,
    name: 'Restorative Therapies',
    desc: 'Massage, acupuncture, and breathwork sessions designed to release tension and restore your nervous system.',
    duration: '75 min · from $140',
    delay: '0.3s',
  },
];

export const approachSteps = [
  {
    num: '01',
    title: 'Deep listening & assessment',
    desc: 'We spend time understanding your full history, lifestyle, and goals before making any recommendations.',
  },
  {
    num: '02',
    title: 'Personalised care plan',
    desc: 'A bespoke roadmap combining the most effective evidence-based modalities for your specific situation.',
  },
  {
    num: '03',
    title: 'Guided support & adjustment',
    desc: 'We walk alongside you, tracking progress and adapting your plan as your needs evolve.',
  },
];

export const sdgData = {
  badge: 'SDG 3 — Good Health & Well-being',
  statement: 'Supporting healthier minds, stronger bodies, and sustainable everyday wellbeing.',
  alignment: 'Aligned with Sustainable Development Goal 3 — Good Health and Well-being.',
};

export const practitionersData = [
  {
    id: 'mia-laurence',
    icon: Stethoscope,
    photoClass: 'p1',
    name: 'Dr. Mia Laurence',
    role: 'Integrative Medicine',
    cred: 'MD, 14 years experience',
    delay: '0s',
  },
  {
    id: 'sam-okafor',
    icon: Brain,
    photoClass: 'p2',
    name: 'Sam Okafor',
    role: 'Mental Wellness Coach',
    cred: 'MSc Psychology, CBT-certified',
    delay: '0.1s',
  },
  {
    id: 'priya-nair',
    icon: Sprout,
    photoClass: 'p3',
    name: 'Dr. Priya Nair',
    role: 'Nutritionist & Naturopath',
    cred: 'PhD, Functional Medicine',
    delay: '0.2s',
  },
  {
    id: 'james-whitfield',
    icon: Accessibility,
    photoClass: 'p4',
    name: 'James Whitfield',
    role: 'Movement Therapist',
    cred: 'Physiotherapist, DPT',
    delay: '0.3s',
  },
];

export const testimonialsData = [
  {
    id: 'rachel-t',
    name: 'Rachel T.',
    role: 'Mental Wellness client, 2 years',
    text: '"After years of managing anxiety with medication alone, Serene helped me find a path that actually worked. I feel like myself again for the first time in a decade."',
    delay: '0s',
  },
  {
    id: 'marcus-l',
    name: 'Marcus L.',
    role: 'Nutrition client, 6 months',
    text: '"My gut issues were dismissed for years. Within 8 weeks of working with Dr. Nair I had more energy than I\'d had in my 20s. The nutritional support was life-changing."',
    delay: '0.1s',
  },
  {
    id: 'sofia-m',
    name: 'Sofia M.',
    role: 'Movement client, 4 months',
    text: '"James transformed my approach to my body after my injury. I\'m back to hiking, running, living fully. The care and attention here is unlike any clinic I\'ve been to."',
    delay: '0.2s',
  },
  {
    id: 'david-k',
    name: 'David K.',
    role: 'Sleep optimisation client',
    text: '"I came in barely sleeping 4 hours. The sleep program was gentle and incredibly effective. I now consistently get 7–8 hours and wake up actually rested."',
    delay: '0.3s',
  },
];

export const footerLinks = [
  { label: 'Privacy', href: '#privacy' },
  { label: 'Practitioners', href: '#practitioners' },
  { label: 'Blog', href: '#resources' },
  { label: 'Instagram', href: '#', ariaLabel: 'Instagram (coming soon)' },
  { label: 'Contact', href: '#booking' },
];
