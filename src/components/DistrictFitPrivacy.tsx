import React from 'react';
import {
  ArivamEnablementVisual,
  ArivamIntegrationsVisual,
  ArivamPrivacyShieldVisual,
  ArivamTrustBadgesStrip,
} from './ArivamFeatureVisuals';
import { ArrowRightIcon } from './Icons';
import './DistrictFitPrivacy.css';

export const DistrictFitPrivacy: React.FC = () => {
  return (
    <section id="trust-impact" className="section-dark wg-fit-section">
      <div className="container-large">
        <h2 className="display-section wg-fit-heading">
          Made to fit Indian schools &amp; trusts
        </h2>

        <div className="wg-fit-grid">
          <article className="wg-fit-card">
            <div className="wg-fit-copy">
              <h3 className="heading-feature">NEP 2020 faculty enablement &amp; CPD</h3>
              <p>
                Equip departments with 50-hour NEP 2020 competency workshops, bilingual staffroom
                guides, and a dedicated academic partner across every campus.
              </p>
              <a href="#footer-cta" className="learn-more-link learn-more-link--dark">
                <span className="underline-text">Explore workshops</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
            <div className="wg-fit-media">
              <ArivamEnablementVisual />
            </div>
          </article>

          <article className="wg-fit-card">
            <div className="wg-fit-copy">
              <h3 className="heading-feature">DIKSHA, WhatsApp &amp; Classroom sync</h3>
              <p>
                Sync UDISE+ CSV rosters, link DIKSHA competencies, post assignments to Google
                Classroom or Microsoft Teams, and send automated WhatsApp parent summaries.
              </p>
              <a href="#footer-cta" className="learn-more-link learn-more-link--dark">
                <span className="underline-text">See integrations</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
            <div className="wg-fit-media">
              <ArivamIntegrationsVisual />
            </div>
          </article>
        </div>

        <div className="wg-fit-divider" aria-hidden="true" />

        {/* Privacy Section */}
        <div id="privacy" className="wg-privacy-split">
          <div className="wg-privacy-copy">
            <h2 className="display-section wg-privacy-title">Built for India’s DPDP Act 2023</h2>
            <p>
              We&apos;re committed to responsible classroom AI that puts student dignity and privacy
              first. With Indian data residency in Mumbai &amp; Hyderabad, ISO/IEC 27001 controls,
              and transparent trust agreements, your institution’s records always remain yours.
            </p>
            <p>Student profiles and responses are never sold and never used to train AI models.</p>
            <a href="#footer-cta" className="learn-more-link">
              <span className="underline-text">Read DPDP privacy commitments</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>

          <div className="wg-privacy-visual">
            <ArivamPrivacyShieldVisual />
          </div>
        </div>

        {/* Indian Trust & Security Strip */}
        <ArivamTrustBadgesStrip />
      </div>
    </section>
  );
};
