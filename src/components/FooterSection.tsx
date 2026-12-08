import React from 'react';
import { FOOTER_COLUMNS } from '../data/waygroundData';
import { ArivamLogo } from './ArivamBrandGraphics';
import { ArivamStoreBadges } from './ArivamFeatureVisuals';
import { AccessibilityEmblem, SocialIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './FooterSection.css';

interface FooterSectionProps {
  onOpenModal: (type: ModalType) => void;
  onOpenBrandStudio: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenModal,
  onOpenBrandStudio,
}) => {
  return (
    <div id="footer-cta" className="section-light wg-footer-wrapper">
      {/* Pre-Footer CTA */}
      <section className="wg-prefooter-cta" aria-label="Get started">
        <div className="container-large wg-prefooter-inner">
          <h2 className="wg-prefooter-title">
            Find your path to <strong><em>Arivam</em></strong>
          </h2>

          <div className="wg-prefooter-buttons">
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
              className="role-card-btn role-card-btn--blackberry"
              onClick={() => onOpenModal('signup')}
            >
              <span className="role-card-overline">Teachers</span>
              <span className="role-card-label">Sign up free</span>
            </button>
          </div>
        </div>
      </section>

      {/* Slanted-Top Dark Midnight Indigo Footer Card */}
      <footer className="wg-footer-outer">
        <div className="container-large">
          <div className="wg-footer-shell">
            {/* Upward-slanted top bevel with crisp rounded top corners */}
            <svg
              className="wg-footer-slant-cap"
              viewBox="0 0 1280 56"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 56 V48 Q0 34 14 33 L1266 0 Q1280 0 1280 14 V56 Z"
                fill="#0E1A2B"
              />
            </svg>

            <div className="wg-footer-card">
              <div className="wg-footer-grid">
                {/* Col 1: Arivam Logo & Accessibility */}
                <div className="wg-footer-brand-col">
                  <a href="#top" className="wg-footer-logo-link" aria-label="Arivam Home">
                    <ArivamLogo variant="footer" showIndicBadge />
                  </a>

                  <a href="#privacy" className="wg-accessibility-link">
                    <AccessibilityEmblem />
                    <span>Accessibility (WCAG 2.1 AA)</span>
                  </a>
                </div>

                {/* Col 2: Links 1 */}
                <ul className="wg-footer-links">
                  {FOOTER_COLUMNS.col1.map((item) => (
                    <li key={item.label}>
                      {item.href === '#brand-studio' ? (
                        <button
                          type="button"
                          className="wg-footer-link-btn"
                          onClick={onOpenBrandStudio}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <a href={item.href}>{item.label}</a>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Col 3: Links 2 */}
                <ul className="wg-footer-links">
                  {FOOTER_COLUMNS.col2.map((item) => (
                    <li key={item.label}>
                      {item.href === '#brand-studio' ? (
                        <button
                          type="button"
                          className="wg-footer-link-btn"
                          onClick={onOpenBrandStudio}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <a href={item.href}>{item.label}</a>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Col 4: Store Badges */}
                <div className="wg-footer-stores">
                  <ArivamStoreBadges />
                </div>
              </div>

              <div className="wg-footer-divider" aria-hidden="true" />

              <div className="wg-footer-bottom">
                <p className="wg-footer-copyright">
                  &copy; 2026 Arivam Learning Pvt. Ltd. &bull; Crafted in India
                </p>

                <div className="wg-footer-socials">
                  <a
                    href="https://www.pinterest.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arivam on Pinterest"
                  >
                    <SocialIcon network="pinterest" />
                  </a>
                  <a
                    href="https://x.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arivam on X"
                  >
                    <SocialIcon network="x" />
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arivam on Facebook"
                  >
                    <SocialIcon network="facebook" />
                  </a>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arivam on Instagram"
                  >
                    <SocialIcon network="instagram" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
