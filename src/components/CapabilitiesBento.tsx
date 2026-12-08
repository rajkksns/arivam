import React from 'react';
import { CAPABILITY_CARDS, INDIA_IMPACT_IMAGE } from '../data/waygroundData';
import { ArivamBentoVisual, ArivamEvidenceSeal } from './ArivamFeatureVisuals';
import { ArrowRightIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './CapabilitiesBento.css';

interface CapabilitiesBentoProps {
  onOpenModal: (type: ModalType, initialQuery?: string) => void;
}

export const CapabilitiesBento: React.FC<CapabilitiesBentoProps> = ({ onOpenModal }) => {
  return (
    <section id="capabilities" className="section-light wg-bento-section">
      <div className="container-large">
        <h2 className="display-section wg-bento-heading">
          Daily concept checks, Paper Scan,
          <br />
          and board readiness—in one flow
        </h2>

        <div className="wg-bento-rows">
          {/* Row 1: 2 cols */}
          <div className="wg-bento-grid-2">
            {CAPABILITY_CARDS.row1.map((card) => (
              <article key={card.title} className="wg-bento-card">
                <div className="wg-bento-copy">
                  <h3 className="heading-card">{card.title}</h3>
                  <p>{card.description}</p>
                </div>
                <div className="wg-bento-media">
                  <ArivamBentoVisual visualKey={card.visualKey} />
                </div>
              </article>
            ))}
          </div>

          {/* Row 2: 2 cols */}
          <div className="wg-bento-grid-2">
            {CAPABILITY_CARDS.row2.map((card) => (
              <article key={card.title} className="wg-bento-card">
                <div className="wg-bento-copy">
                  <h3 className="heading-card">{card.title}</h3>
                  <p>{card.description}</p>
                  {'hasLearnMore' in card && card.hasLearnMore && (
                    <a
                      href="#platform-tools"
                      className="learn-more-link learn-more-link--dark"
                    >
                      <span className="underline-text">Explore Paper Scan workflow</span>
                      <ArrowRightIcon size={15} />
                    </a>
                  )}
                </div>
                <div className="wg-bento-media">
                  <ArivamBentoVisual visualKey={card.visualKey} />
                </div>
              </article>
            ))}
          </div>

          {/* Row 3: Full-width horizontal split */}
          <article className="wg-bento-card wg-bento-card--wide">
            <div className="wg-bento-copy wg-bento-copy--wide">
              <h3 className="heading-card">{CAPABILITY_CARDS.row3.title}</h3>
              <p>{CAPABILITY_CARDS.row3.description}</p>
              <a
                href="#evidence"
                className="learn-more-link learn-more-link--dark"
              >
                <span className="underline-text">See NEP &amp; PARAKH alignment</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
            <div className="wg-bento-media wg-bento-media--wide">
              <ArivamBentoVisual visualKey={CAPABILITY_CARDS.row3.visualKey} />
            </div>
          </article>

          {/* Row 4: 2 cols (Custom Arivam Curriculum Banks + Principal/WhatsApp Reports) */}
          <div className="wg-bento-grid-2">
            <article className="wg-bento-card">
              <div className="wg-bento-copy">
                <h3 className="heading-card">{CAPABILITY_CARDS.row4[0].title}</h3>
                <p>{CAPABILITY_CARDS.row4[0].description}</p>
                <button
                  type="button"
                  className="learn-more-link learn-more-link--dark wg-btn-as-link"
                  onClick={() => onOpenModal('search', 'Science')}
                >
                  <span className="underline-text">Browse question banks</span>
                  <ArrowRightIcon size={15} />
                </button>
              </div>
              <div className="wg-bento-media">
                <ArivamBentoVisual visualKey={CAPABILITY_CARDS.row4[0].visualKey} />
              </div>
            </article>

            <article className="wg-bento-card">
              <div className="wg-bento-copy">
                <h3 className="heading-card">{CAPABILITY_CARDS.row4[1].title}</h3>
                <p>{CAPABILITY_CARDS.row4[1].description}</p>
              </div>
              <div className="wg-bento-media">
                <ArivamBentoVisual visualKey={CAPABILITY_CARDS.row4[1].visualKey} />
              </div>
            </article>
          </div>
        </div>

        {/* Evidence Dark Midnight Indigo Feature Card */}
        <div id="evidence" className="wg-evidence-block">
          <div className="wg-evidence-top">
            <div className="wg-evidence-badge-box">
              <ArivamEvidenceSeal />
            </div>

            <div className="wg-evidence-copy">
              <h2 className="display-section wg-evidence-title">
                The evidence is in daily bodha
              </h2>
              <p>
                NEP 2020, NCF-SE 2023, and PARAKH frameworks all highlight the same truth: frequent,
                low-stakes formative retrieval builds stronger science and math reasoning than high-stress
                end-of-term cramming—especially with 30+ quick concept checks a week across sections.
              </p>
              <p>
                Arivam makes daily conceptual practice effortless in 22 regional languages and English,
                so understanding deepens steadily well before Pre-Boards arrive.
              </p>
              <a href="#what-sets-apart" className="learn-more-link">
                <span className="underline-text">Explore the methodology</span>
                <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          {/* Indian Classroom Impact Case Study */}
          <article className="case-study-card wg-sam-case-study">
            <div className="case-study-content">
              <span className="case-study-overline">Case Study</span>
              <h3 className="case-study-title">
                From Rote Memorization to Concept Mastery: How Tamil Nadu &amp; Karnataka Schools
                Transformed Daily Assessment with Arivam
              </h3>
              <button
                type="button"
                className="learn-more-link learn-more-link--dark wg-btn-as-link"
                onClick={() => onOpenModal('demo')}
              >
                <span className="underline-text">Request school case study</span>
                <ArrowRightIcon size={15} />
              </button>
            </div>
            <div className="case-study-media">
              <img
                src={INDIA_IMPACT_IMAGE}
                alt="Indian teacher scanning a printed worksheet with a mobile phone while students collaborate around colorful mastery tiles"
              />
            </div>
          </article>
        </div>

        {/* Bottom CTA Row */}
        <div className="wg-bento-cta-wrap">
          <div className="inline-cta-bar">
            <button type="button" className="btn-magenta" onClick={() => onOpenModal('demo')}>
              Book a demo
            </button>
            <span className="inline-cta-divider" aria-hidden="true" />
            <p className="inline-cta-text">
              See how teachers across your campus or education trust can launch Arivam in 48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
