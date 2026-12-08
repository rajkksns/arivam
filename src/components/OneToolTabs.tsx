import React, { useState } from 'react';
import { INDIA_IMPACT_IMAGE, PLATFORM_TABS } from '../data/waygroundData';
import { ArivamPlatformTabVisual } from './ArivamFeatureVisuals';
import { ArrowRightIcon, TabIcon } from './Icons';
import './OneToolTabs.css';

export const OneToolTabs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = PLATFORM_TABS[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % PLATFORM_TABS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + PLATFORM_TABS.length) % PLATFORM_TABS.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(PLATFORM_TABS.length - 1);
    }
  };

  return (
    <section id="platform-tools" className="section-light wg-onetool-section">
      <div className="container-large">
        <h2 className="display-section wg-onetool-heading">
          <em className="wg-magenta-em">One platform.</em> Every Indian classroom workflow.
        </h2>

        {/* Pill Tab Bar */}
        <div className="wg-tabs-bar" role="tablist" aria-label="Arivam platform capabilities">
          {PLATFORM_TABS.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`wg-tab-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <TabIcon id={tab.id} active={isActive} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 2-Row Bento Tab Panel */}
        <div
          id={`panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTab.id}`}
          className="wg-tab-panel"
        >
          <div className="wg-tab-row wg-tab-row--top">
            {currentTab.cards.slice(0, 2).map((card) => (
              <article key={card.caption} className="wg-tab-card">
                <h3 className="wg-tab-caption">{card.caption}</h3>
                <div className="wg-tab-visual" aria-label={card.alt}>
                  <ArivamPlatformTabVisual visualKey={card.visualKey} />
                </div>
              </article>
            ))}
          </div>

          <div className="wg-tab-row wg-tab-row--bottom">
            {currentTab.cards.slice(2, 4).map((card) => (
              <article key={card.caption} className="wg-tab-card">
                <h3 className="wg-tab-caption">{card.caption}</h3>
                <div className="wg-tab-visual" aria-label={card.alt}>
                  <ArivamPlatformTabVisual visualKey={card.visualKey} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* School Trust Consolidation Case Study */}
        <div className="wg-trust-case-wrap">
          <article className="case-study-card">
            <div className="case-study-content">
              <span className="case-study-overline">Case Study</span>
              <h3 className="case-study-title">
                How Multi-Campus School Trusts Consolidated Daily Quizzes, Presentations &amp; Paper
                Grading with Arivam
              </h3>
              <a href="#trust-impact" className="learn-more-link learn-more-link--dark">
                <span className="underline-text">Explore trust rollout</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
            <div className="case-study-media">
              <img
                src={INDIA_IMPACT_IMAGE}
                alt="Arivam classroom collaboration and mobile worksheet scanning"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
