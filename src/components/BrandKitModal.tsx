import React, { useEffect, useRef } from 'react';
import {
  ARIVAM_PALETTE_SWATCHES,
  BRAND_POSTER_IMAGE,
  CANVA_DECK_URL,
} from '../data/waygroundData';
import { ARIVAM_STANDALONE_SVG, ArivamLogo } from './ArivamBrandGraphics';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import './BrandKitModal.css';

interface BrandKitModalProps {
  open: boolean;
  onClose: () => void;
}

export const BrandKitModal: React.FC<BrandKitModalProps> = ({ open, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadSvg = () => {
    const blob = new Blob([ARIVAM_STANDALONE_SVG], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'arivam-logo.svg';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="wg-brandkit-overlay"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="wg-brandkit-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wg-brandkit-title"
      >
        <div className="wg-brandkit-header">
          <div>
            <h2 id="wg-brandkit-title">Arivam Brand Studio</h2>
            <p className="wg-brandkit-etymology">
              Tamil <strong>அறிவு</strong> (<em>Arivu</em> — wisdom &amp; knowing) + Sanskrit/Tamil{' '}
              <strong>-अम्</strong> (<em>-am</em>) = <strong>ARIVAM</strong>
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="wg-brandkit-close"
            aria-label="Close Brand Studio"
            onClick={onClose}
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="wg-brandkit-body">
          {/* Logo Anatomy Lockups */}
          <div className="wg-brandkit-lockups">
            <div className="wg-lockup-card is-dark">
              <ArivamLogo variant="brandkit-dark" showIndicBadge />
              <span className="wg-lockup-meta">Midnight Mysore Indigo • Primary Lockup</span>
            </div>
            <div className="wg-lockup-card is-light">
              <ArivamLogo variant="brandkit-light" showIndicBadge />
              <span className="wg-lockup-meta">Palm-Leaf Sandstone • Editorial Lockup</span>
            </div>
          </div>

          {/* 3-Layer Graphic System & Artwork Poster */}
          <div className="wg-brandkit-split">
            <div className="wg-anatomy-panel">
              <h3>Kolam-Flame Emblem Anatomy</h3>
              <ul className="wg-anatomy-list">
                <li>
                  <span className="wg-dot is-teal" aria-hidden="true" />
                  <div>
                    <strong>1. Pulli-Kolam Grid</strong>
                    <p>Four corner nodes symbolize connected teachers, students, parents &amp; schools.</p>
                  </div>
                </li>
                <li>
                  <span className="wg-dot is-saffron" aria-hidden="true" />
                  <div>
                    <strong>2. Architectural &lsquo;A&rsquo; Peak</strong>
                    <p>Rising Kumkum-Saffron gateway uniting daily classroom practice with mastery.</p>
                  </div>
                </li>
                <li>
                  <span className="wg-dot is-gold" aria-hidden="true" />
                  <div>
                    <strong>3. Flame of Oli (ஒளி)</strong>
                    <p>Turmeric-gold Bindu lamp crowning the emblem: curiosity lit in every learner.</p>
                  </div>
                </li>
              </ul>

              <div className="wg-palette-row" aria-label="Arivam brand color palette">
                {ARIVAM_PALETTE_SWATCHES.map((swatch) => (
                  <div key={swatch.hex} className="wg-swatch-item">
                    <span
                      className="wg-swatch-chip"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="wg-swatch-info">
                      <strong>{swatch.name}</strong>
                      <span>{swatch.hex}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="wg-poster-panel">
              <img
                src={BRAND_POSTER_IMAGE}
                alt="Arivam Neo-Indic geometric Kolam-Flame poster artwork"
              />
            </div>
          </div>

          <div className="wg-brandkit-actions">
            <button type="button" className="btn-magenta" onClick={handleDownloadSvg}>
              Download SVG Logo
            </button>
            {CANVA_DECK_URL && (
              <a
                href={CANVA_DECK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-oat wg-canva-btn"
              >
                <span>Open Brand Deck in Canva</span>
                <ArrowUpRightIcon size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
