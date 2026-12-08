import React from 'react';
import { BRAND_POSTER_IMAGE, INDIA_IMPACT_IMAGE } from '../data/waygroundData';
import {
  ArivamApartAccomVisual,
  ArivamApartCreateVisual,
  ArivamWcagSeal,
} from './ArivamFeatureVisuals';
import { ArrowRightIcon, CheckIcon, PointerIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './WhatSetsApart.css';

interface WhatSetsApartProps {
  onOpenModal: (type: ModalType) => void;
}

const ACTIVATED_POINTERS: Array<{ icon: 'wand' | 'sparkle' | 'modes' | 'pulse'; text: string }> = [
  {
    icon: 'wand',
    text: 'Turn any NCERT, CBSE, ICSE, or State SCERT textbook PDF, worksheet, or DIKSHA video into an interactive activity in 20 seconds.',
  },
  {
    icon: 'sparkle',
    text: 'Adapt lessons across 22 scheduled Indian languages with Bhasha AI—keeping scientific terms and equations accurate.',
  },
  {
    icon: 'modes',
    text: 'Run a lively smartboard game one period, a strict Pre-Board exam check the next, or print 40 zero-device Paper-Scan cards.',
  },
  {
    icon: 'pulse',
    text: 'See which concept tripped up the class while teaching is happening—not weeks after Half-Yearly papers are graded.',
  },
];

const ACCESSIBLE_POINTERS = [
  '20+ built-in accommodations—including regional Bhasha glossaries, Read Aloud, and Dyslexia-friendly spacing—keep every child on grade-level work.',
  'English-medium and regional-medium sections collaborate from the exact same chapter activity.',
  'Calm Focus Mode removes timer anxiety and visual noise for neurodiverse learners aligned to the RPwD Act.',
  'Participation and mastery documentation run quietly in the background for principals and inclusive-ed coordinators.',
];

export const WhatSetsApart: React.FC<WhatSetsApartProps> = ({ onOpenModal }) => {
  return (
    <section id="what-sets-apart" className="section-dark wg-apart-section">
      <div className="container-large">
        <h2 className="display-section wg-apart-heading">What sets Arivam apart</h2>

        <div className="wg-apart-stack">
          {/* Card 1: Oat */}
          <article className="wg-apart-card wg-apart-card--oat">
            <div className="wg-apart-text-col">
              <h3 className="heading-feature">Any board chapter, activated in seconds</h3>
              <ul className="wg-apart-list">
                {ACTIVATED_POINTERS.map((pt) => (
                  <li key={pt.text} className="wg-apart-item">
                    <span className="wg-apart-icon" aria-hidden="true">
                      <PointerIcon variant={pt.icon} />
                    </span>
                    <span>{pt.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wg-apart-visual-col">
              <ArivamApartCreateVisual />
            </div>
          </article>

          {/* Card 2: Turmeric Yellow */}
          <article className="wg-apart-card wg-apart-card--yellow">
            <div className="wg-apart-visual-col">
              <ArivamApartAccomVisual />
            </div>
            <div className="wg-apart-text-col">
              <h3 className="heading-feature">Engaging because every child is included</h3>
              <ul className="wg-apart-list">
                {ACCESSIBLE_POINTERS.map((pt) => (
                  <li key={pt} className="wg-apart-item">
                    <span className="wg-apart-icon" aria-hidden="true">
                      <CheckIcon size={18} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="wg-wcag-box">
                <span>Built to WCAG 2.1 AA &amp; RPwD Act standards so every student thrives</span>
                <ArivamWcagSeal />
              </div>
            </div>
          </article>

          {/* Card 3: Warm Saffron-Sandstone Tint */}
          <article className="wg-apart-card wg-apart-card--pink">
            <div className="wg-apart-text-col">
              <h3 className="heading-feature">Co-designed with Indian principals &amp; Sahodayas</h3>
              <p className="wg-apart-desc">
                Arivam partners closely with principals, academic coordinators, and multi-campus
                trusts—from smartboard classrooms to zero-device rural schools—so every workflow fits
                real Indian periods, bell schedules, and board blueprints.
              </p>

              <div className="wg-altoona-card">
                <div className="wg-altoona-copy">
                  <span className="case-study-overline">Campus Story</span>
                  <h4>How Arivam powered a bilingual rollout across Tamil Nadu &amp; Karnataka schools</h4>
                  <button
                    type="button"
                    className="learn-more-link learn-more-link--dark wg-btn-as-link"
                    onClick={() => onOpenModal('demo')}
                  >
                    <span className="underline-text">Explore rollout story</span>
                    <ArrowRightIcon size={15} />
                  </button>
                </div>
                <div className="wg-altoona-thumb">
                  <img
                    src={INDIA_IMPACT_IMAGE}
                    alt="Indian school bilingual classroom rollout"
                  />
                </div>
              </div>
            </div>

            <div className="wg-apart-visual-col">
              <img
                src={BRAND_POSTER_IMAGE}
                alt="Arivam Neo-Indic Pulli-Kolam geometric brand illustration"
              />
            </div>
          </article>
        </div>

        {/* Bottom CTA */}
        <div className="wg-apart-bottom-cta">
          <h3 className="heading-feature wg-apart-stat-heading">
            Built for joyful comprehension over rote memorization—across every Indian classroom.
          </h3>
          <div className="inline-cta-bar">
            <button type="button" className="btn-magenta" onClick={() => onOpenModal('demo')}>
              Book a demo
            </button>
            <span className="inline-cta-divider" aria-hidden="true" />
            <p className="inline-cta-text" style={{ color: 'var(--oat-secondary)' }}>
              See how Arivam fits your school timetable, curriculum, and devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
