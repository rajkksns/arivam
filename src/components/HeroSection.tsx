import React, { useState } from 'react';
import { HERO_STATS } from '../data/waygroundData';
import { KolamHeroBackdrop } from './ArivamBrandGraphics';
import { CheckIcon, SparkleIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './HeroSection.css';

interface HeroSectionProps {
  onOpenModal: (type: ModalType) => void;
  onOpenBrandStudio: () => void;
}

type ShowcaseMode = 'activate' | 'accommodations' | 'insights';
type BhashaCode = 'en' | 'ta' | 'hi';

const BHASHA_COPY: Record<
  BhashaCode,
  { label: string; prompt: string; optA: string; optB: string }
> = {
  en: {
    label: 'English',
    prompt: 'How does energy flow from producers to consumers through an ecosystem?',
    optA: 'A) From sunlight to plants, then to animals',
    optB: 'B) From decomposers back to sunlight',
  },
  ta: {
    label: 'தமிழ் (Tamil)',
    prompt: 'ஒரு சூழல் மண்டலத்தில் உற்பத்தியாளர்களிடமிருந்து நுகர்வோருக்கு ஆற்றல் எவ்வாறு பாய்கிறது?',
    optA: 'அ) சூரிய ஒளியிலிருந்து தாவரங்கள், பின்னர் விலங்குகள்',
    optB: 'ஆ) சிதைப்பவர்களிடமிருந்து சூரிய ஒளிக்கு',
  },
  hi: {
    label: 'हिन्दी (Hindi)',
    prompt: 'पारिस्थितिकी तंत्र में ऊर्जा उत्पादकों से उपभोक्ताओं तक कैसे प्रवाहित होती है?',
    optA: 'क) सूर्य के प्रकाश से पौधों, फिर जीवों तक',
    optB: 'ख) अपघटकों से वापस सूर्य के प्रकाश तक',
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal, onOpenBrandStudio }) => {
  const [mode, setMode] = useState<ShowcaseMode>('activate');
  const [dyslexiaFont, setDyslexiaFont] = useState(true);
  const [bhasha, setBhasha] = useState<BhashaCode>('en');
  const [readAloud, setReadAloud] = useState(true);
  const [selectedLaunch, setSelectedLaunch] = useState<'live' | 'pace' | 'paper'>('live');

  const activeBhasha = BHASHA_COPY[bhasha];

  return (
    <section id="top" className="wg-hero-wrapper">
      <div className="wg-hero-dark-zone">
        {/* Radial Kumkum-Saffron + Peacock glow & Pulli-Kolam vector constellation */}
        <div className="wg-hero-glow" aria-hidden="true" />
        <KolamHeroBackdrop />

        <div className="container-large wg-hero-copy-block">
          <div className="wg-hero-etymology-pill">
            <span>அறிவம் • Arivu + -am</span>
            <button
              type="button"
              className="wg-hero-studio-trigger"
              onClick={onOpenBrandStudio}
            >
              Explore Brand Studio
            </button>
          </div>

          <h1 className="display-hero wg-hero-title">
            Activate every lesson.
            <br />
            Know every learner.
          </h1>
          <p className="wg-hero-subtitle">
            Arivam transforms NCERT, CBSE, ICSE, and State Board lessons into accessible 22-language
            learning experiences—from live smartboards to Device-Free Paper Scan—while giving
            teachers, principals, and school trusts real-time NEP 2020 mastery insights.
          </p>

          <div className="wg-hero-cta-pair">
            <button
              type="button"
              className="role-card-btn role-card-btn--magenta"
              onClick={() => onOpenModal('demo')}
            >
              <span className="role-card-overline">Schools &amp; Trusts</span>
              <span className="role-card-label">Book a demo</span>
            </button>
            <button
              type="button"
              className="role-card-btn role-card-btn--oat"
              onClick={() => onOpenModal('signup')}
            >
              <span className="role-card-overline">Teachers</span>
              <span className="role-card-label">Sign up free</span>
            </button>
          </div>
        </div>

        {/* Stepped Temple-Gopuram / Kumkum-to-Sandstone faceted ribbon */}
        <div className="wg-hero-stage-band">
          <div className="wg-hero-magenta-wave" aria-hidden="true">
            <div className="wg-wave-accent" />
            <div className="wg-wave-oat-base" />
          </div>

          <div className="container-large wg-showcase-container">
            <div
              className="wg-showcase-frame"
              role="region"
              aria-label="Interactive Arivam Studio showcase"
            >
              <div className="wg-showcase-topbar">
                <div className="wg-showcase-context">
                  <span className="wg-showcase-badge">
                    <SparkleIcon size={13} />
                    <span>Arivam Studio</span>
                  </span>
                  <span className="wg-showcase-lesson-name">
                    Class 7 Science • NCERT / CBSE &amp; State Boards
                  </span>
                </div>

                <div className="wg-showcase-mode-pills" role="tablist" aria-label="Product views">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'activate'}
                    className={`wg-stage-tab ${mode === 'activate' ? 'is-active' : ''}`}
                    onClick={() => setMode('activate')}
                  >
                    1. Activate Lesson
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'accommodations'}
                    className={`wg-stage-tab ${mode === 'accommodations' ? 'is-active' : ''}`}
                    onClick={() => setMode('accommodations')}
                  >
                    2. Bhasha &amp; Supports
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'insights'}
                    className={`wg-stage-tab ${mode === 'insights' ? 'is-active' : ''}`}
                    onClick={() => setMode('insights')}
                  >
                    3. School Insights
                  </button>
                </div>
              </div>

              <div className="wg-showcase-body">
                {mode === 'activate' && (
                  <div className="wg-stage-grid">
                    <div className="wg-stage-col-left">
                      <div className="wg-stage-panel">
                        <div className="wg-stage-panel-head">
                          <span>Source Curriculum</span>
                          <span className="wg-chip-mint">NEP 2020 Competency</span>
                        </div>
                        <div className="wg-source-doc">
                          <div className="wg-doc-pill">PDF Uploaded: Chapter_4_Ecosystems.pdf</div>
                          <p className="wg-doc-meta">
                            12 slides converted into 8 interactive questions + 6 flashcards in 18s
                          </p>
                        </div>

                        <div className="wg-launch-modes">
                          <button
                            type="button"
                            className={`wg-launch-opt ${selectedLaunch === 'live' ? 'is-selected' : ''}`}
                            onClick={() => setSelectedLaunch('live')}
                          >
                            <strong>Live Classroom Game</strong>
                            <span>Real-time pacing + mastery checks</span>
                          </button>
                          <button
                            type="button"
                            className={`wg-launch-opt ${selectedLaunch === 'pace' ? 'is-selected' : ''}`}
                            onClick={() => setSelectedLaunch('pace')}
                          >
                            <strong>Self-Paced Practice</strong>
                            <span>Bhasha translation &amp; audio enabled</span>
                          </button>
                          <button
                            type="button"
                            className={`wg-launch-opt ${selectedLaunch === 'paper' ? 'is-selected' : ''}`}
                            onClick={() => setSelectedLaunch('paper')}
                          >
                            <strong>Device-Free Paper &amp; Phone Scan</strong>
                            <span>Zero student screens, instant mobile grading</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="wg-stage-col-right">
                      <div className="wg-stage-panel wg-stage-panel--cream">
                        <div className="wg-stage-panel-head">
                          <span>
                            {selectedLaunch === 'live'
                              ? 'Section 7B • Live Activity Feed'
                              : selectedLaunch === 'pace'
                                ? 'Home Revision • Due Friday'
                                : 'Printable Sheet • Auto-Scan Ready'}
                          </span>
                          <span className="wg-live-dot">34 / 34 Active</span>
                        </div>

                        <div className="wg-question-preview">
                          <span className="wg-q-tag">COMPETENCY • HOT SPOT</span>
                          <p className="wg-q-prompt">
                            Select the organism that transfers energy directly from primary
                            producers to secondary consumers in this grassland food web.
                          </p>
                          <div className="wg-q-options">
                            <span className="wg-opt-pill">Banyan &amp; Grasses</span>
                            <span className="wg-opt-pill is-correct">
                              <CheckIcon size={14} /> Chital Deer (Primary Consumer)
                            </span>
                            <span className="wg-opt-pill">Leopard</span>
                            <span className="wg-opt-pill">Decomposer</span>
                          </div>
                        </div>

                        <div className="wg-live-progress-row">
                          <div>
                            <div className="wg-progress-label">Class Understanding So Far</div>
                            <div className="wg-progress-val tabular-nums">86%</div>
                          </div>
                          <div className="wg-progress-track" aria-hidden="true">
                            <div className="wg-progress-fill" style={{ width: '86%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mode === 'accommodations' && (
                  <div className="wg-stage-grid">
                    <div className="wg-stage-col-left">
                      <div className="wg-stage-panel">
                        <div className="wg-stage-panel-head">
                          <span>Bhasha &amp; Learner Supports</span>
                          <span className="wg-chip-mint">WCAG 2.1 AA</span>
                        </div>

                        <div className="wg-bhasha-switcher" role="group" aria-label="Choose language">
                          {(['en', 'ta', 'hi'] as BhashaCode[]).map((code) => (
                            <button
                              key={code}
                              type="button"
                              aria-pressed={bhasha === code}
                              className={`wg-bhasha-btn ${bhasha === code ? 'is-active' : ''}`}
                              onClick={() => setBhasha(code)}
                            >
                              {BHASHA_COPY[code].label}
                            </button>
                          ))}
                        </div>

                        <div className="wg-toggles-list">
                          <button
                            type="button"
                            className={`wg-toggle-row ${dyslexiaFont ? 'is-on' : ''}`}
                            aria-pressed={dyslexiaFont}
                            onClick={() => setDyslexiaFont((p) => !p)}
                          >
                            <span>
                              <strong>Dyslexia-friendly spacing</strong>
                              <small>Clear letterforms &amp; calm line rhythm</small>
                            </span>
                            <span className="wg-switch" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            className={`wg-toggle-row ${readAloud ? 'is-on' : ''}`}
                            aria-pressed={readAloud}
                            onClick={() => setReadAloud((p) => !p)}
                          >
                            <span>
                              <strong>Read aloud audio</strong>
                              <small>Natural bilingual pacing for every question</small>
                            </span>
                            <span className="wg-switch" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="wg-stage-col-right">
                      <div className="wg-stage-panel wg-stage-panel--cream">
                        <div className="wg-stage-panel-head">
                          <span>Student View: Aarav &bull; {activeBhasha.label}</span>
                          <span className="wg-chip-magenta">Same grade-level task</span>
                        </div>
                        <div
                          className={`wg-question-preview ${
                            dyslexiaFont ? 'is-dyslexia-mode' : ''
                          }`}
                        >
                          {readAloud && (
                            <div className="wg-audio-bar">
                              <span className="wg-audio-pulse" aria-hidden="true" />
                              <span>Read Aloud Active • {activeBhasha.label}</span>
                            </div>
                          )}
                          <p className="wg-q-prompt">{activeBhasha.prompt}</p>
                          <div className="wg-q-options">
                            <span className="wg-opt-pill is-correct">{activeBhasha.optA}</span>
                            <span className="wg-opt-pill">{activeBhasha.optB}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mode === 'insights' && (
                  <div className="wg-stage-grid">
                    <div className="wg-stage-col-left">
                      <div className="wg-stage-panel">
                        <div className="wg-stage-panel-head">
                          <span>School Trust Common Assessment</span>
                          <span className="wg-chip-mint">All Campuses Synced</span>
                        </div>
                        <div className="wg-school-bars">
                          {[
                            { name: 'PSBB Chennai', score: 84 },
                            { name: 'DPS Bengaluru', score: 79 },
                            { name: 'KV IIT Madras', score: 74 },
                            { name: "Bhavan's Vidya Mandir", score: 69 },
                          ].map((school) => (
                            <div key={school.name} className="wg-school-row">
                              <div className="wg-school-meta">
                                <span>{school.name}</span>
                                <strong className="tabular-nums">{school.score}%</strong>
                              </div>
                              <div className="wg-progress-track">
                                <div
                                  className="wg-progress-fill"
                                  style={{ width: `${school.score}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="wg-stage-col-right">
                      <div className="wg-stage-panel wg-stage-panel--cream">
                        <div className="wg-stage-panel-head">
                          <span>Competency Mastery &bull; 1,420 Learners</span>
                          <span className="wg-chip-magenta">NCERT 7.4A–C</span>
                        </div>
                        <div className="wg-distro-bar" aria-label="Student mastery breakdown">
                          <div className="wg-d-seg is-red" style={{ width: '10%' }}>
                            10%
                          </div>
                          <div className="wg-d-seg is-amber" style={{ width: '22%' }}>
                            22%
                          </div>
                          <div className="wg-d-seg is-green" style={{ width: '46%' }}>
                            46%
                          </div>
                          <div className="wg-d-seg is-blue" style={{ width: '22%' }}>
                            22%
                          </div>
                        </div>
                        <div className="wg-distro-legend">
                          <span>Needs Bridge: 142</span>
                          <span>Developing: 312</span>
                          <span>Proficient: 654</span>
                          <span>Exemplary: 312</span>
                        </div>
                        <p className="wg-doc-meta" style={{ marginTop: 12 }}>
                          Daily bell ringers, scanned worksheets, and home practice sit beside unit
                          scores so educators see clearly what built understanding.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Oat Stats Bar */}
      <div className="section-light wg-hero-stats-band">
        <div className="container-large wg-hero-stats-grid">
          <p className="wg-stats-lead">
            Built for NEP 2020 competency-based classrooms across India—from smartboards to
            paper-and-scan schools.
          </p>
          <div className="wg-stats-cards">
            {HERO_STATS.map((stat) => (
              <div key={stat.value} className="wg-stat-card">
                <span className="wg-stat-top">{stat.topLabel}</span>
                <span className="wg-stat-number tabular-nums">{stat.value}</span>
                <span className="wg-stat-bottom">{stat.bottomLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
