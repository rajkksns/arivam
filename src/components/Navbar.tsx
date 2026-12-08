import React, { useEffect, useRef, useState } from 'react';
import {
  AI_GENERATOR_NESTED,
  EDUCATOR_DROPDOWN,
  NavColumn,
  RESOURCES_DROPDOWN,
  SCHOOLS_DROPDOWN,
} from '../data/waygroundData';
import { ArivamLogo } from './ArivamBrandGraphics';
import { ChevronDownIcon, ChevronRightIcon, CloseIcon, HamburgerIcon, SparkleIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './Navbar.css';

interface NavbarProps {
  onOpenModal: (type: ModalType) => void;
  onOpenBrandStudio: () => void;
}

type DropdownKey = 'educators' | 'schools' | 'resources' | null;

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal, onOpenBrandStudio }) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [aiNestedOpen, setAiNestedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const cancelClose = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
      setAiNestedOpen(false);
    }, 160);
  };

  const handleOpenDropdown = (key: DropdownKey) => {
    cancelClose();
    setOpenDropdown(key);
    if (key !== 'educators') {
      setAiNestedOpen(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setAiNestedOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setAiNestedOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      cancelClose();
    };
  }, []);

  const renderColumn = (col: NavColumn, idx: number, showNestedTrigger = false) => (
    <div key={`${col.overline}-${idx}`} className="nav-dd-col">
      <div className="nav-dd-overline">{col.overline}</div>
      <ul className="nav-dd-list">
        {col.items.map((item) => {
          if (item.hasNested && showNestedTrigger) {
            return (
              <li key={item.label}>
                <button
                  type="button"
                  className={`nav-dd-item nav-dd-nested-trigger ${aiNestedOpen ? 'is-active' : ''}`}
                  aria-expanded={aiNestedOpen}
                  onMouseEnter={() => setAiNestedOpen(true)}
                  onClick={() => setAiNestedOpen(true)}
                >
                  <span>{item.label}</span>
                  <ChevronRightIcon size={15} />
                </button>
              </li>
            );
          }
          return (
            <li key={item.label}>
              <a
                href={item.href}
                className="nav-dd-item"
                onClick={() => setOpenDropdown(null)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>

      {col.secondaryOverline && col.secondaryItems && (
        <>
          <div className="nav-dd-divider" />
          <div className="nav-dd-overline">{col.secondaryOverline}</div>
          <ul className="nav-dd-list">
            {col.secondaryItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="nav-dd-item"
                  onClick={() => setOpenDropdown(null)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      {col.footerLink && (
        <>
          <div className="nav-dd-divider" />
          <a
            href={col.footerLink.href}
            className="nav-dd-item"
            onClick={() => setOpenDropdown(null)}
          >
            {col.footerLink.label}
          </a>
        </>
      )}
    </div>
  );

  return (
    <>
      <header className="wg-navbar" ref={navRef}>
        <div className="container-large wg-navbar-inner">
          <div className="wg-nav-left">
            <a href="#top" className="wg-brand-link" aria-label="Arivam Home">
              <ArivamLogo variant="navbar" />
            </a>

            <nav className="wg-desktop-nav" aria-label="Primary navigation">
              {/* For educators */}
              <div
                className="wg-nav-dd-wrapper"
                onMouseEnter={() => handleOpenDropdown('educators')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={`wg-nav-trigger ${openDropdown === 'educators' ? 'is-open' : ''}`}
                  aria-expanded={openDropdown === 'educators'}
                  onClick={() =>
                    openDropdown === 'educators'
                      ? setOpenDropdown(null)
                      : handleOpenDropdown('educators')
                  }
                >
                  <span>For educators</span>
                  <ChevronDownIcon
                    size={13}
                    className={`wg-chevron ${openDropdown === 'educators' ? 'is-rotated' : ''}`}
                  />
                </button>

                {openDropdown === 'educators' && (
                  <div
                    className={`wg-dd-panel ${aiNestedOpen ? 'has-nested' : ''}`}
                    role="region"
                    aria-label="For educators menu"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="wg-dd-grid">
                      {EDUCATOR_DROPDOWN.map((col, idx) => renderColumn(col, idx, true))}
                      {aiNestedOpen && renderColumn(AI_GENERATOR_NESTED, 2, false)}
                    </div>
                  </div>
                )}
              </div>

              {/* For schools & trusts */}
              <div
                className="wg-nav-dd-wrapper"
                onMouseEnter={() => handleOpenDropdown('schools')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={`wg-nav-trigger ${openDropdown === 'schools' ? 'is-open' : ''}`}
                  aria-expanded={openDropdown === 'schools'}
                  onClick={() =>
                    openDropdown === 'schools'
                      ? setOpenDropdown(null)
                      : handleOpenDropdown('schools')
                  }
                >
                  <span>For schools &amp; trusts</span>
                  <ChevronDownIcon
                    size={13}
                    className={`wg-chevron ${openDropdown === 'schools' ? 'is-rotated' : ''}`}
                  />
                </button>

                {openDropdown === 'schools' && (
                  <div
                    className="wg-dd-panel wg-dd-panel--wide"
                    role="region"
                    aria-label="For schools and trusts menu"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="wg-dd-grid wg-dd-grid--3">
                      {SCHOOLS_DROPDOWN.map((col, idx) => renderColumn(col, idx))}
                    </div>
                  </div>
                )}
              </div>

              <a href="#platform-tools" className="wg-nav-link">
                Plans
              </a>

              {/* Resources */}
              <div
                className="wg-nav-dd-wrapper"
                onMouseEnter={() => handleOpenDropdown('resources')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={`wg-nav-trigger ${openDropdown === 'resources' ? 'is-open' : ''}`}
                  aria-expanded={openDropdown === 'resources'}
                  onClick={() =>
                    openDropdown === 'resources'
                      ? setOpenDropdown(null)
                      : handleOpenDropdown('resources')
                  }
                >
                  <span>Resources</span>
                  <ChevronDownIcon
                    size={13}
                    className={`wg-chevron ${openDropdown === 'resources' ? 'is-rotated' : ''}`}
                  />
                </button>

                {openDropdown === 'resources' && (
                  <div
                    className="wg-dd-panel"
                    role="region"
                    aria-label="Resources menu"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="wg-dd-grid">
                      {RESOURCES_DROPDOWN.map((col, idx) => renderColumn(col, idx))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="wg-nav-brand-studio-btn"
                onClick={onOpenBrandStudio}
              >
                <SparkleIcon size={13} />
                <span>Brand Studio</span>
              </button>
            </nav>
          </div>

          <div className="wg-nav-right">
            <button
              type="button"
              className="wg-nav-action-link"
              onClick={() => onOpenModal('enter-code')}
            >
              Enter code
            </button>
            <button
              type="button"
              className="wg-nav-action-link wg-hide-tablet"
              onClick={() => onOpenModal('login')}
            >
              Log in
            </button>
            <span className="wg-nav-sep wg-hide-tablet" aria-hidden="true" />
            <button
              type="button"
              className="btn-oat wg-nav-cta wg-hide-tablet"
              onClick={() => onOpenModal('signup')}
            >
              Sign up free
            </button>
            <button
              type="button"
              className="btn-magenta wg-nav-cta wg-hide-tablet"
              onClick={() => onOpenModal('demo')}
            >
              Book a demo
            </button>

            <button
              type="button"
              className="wg-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <CloseIcon size={22} /> : <HamburgerIcon size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="wg-mobile-drawer" role="region" aria-label="Mobile menu">
            <div className="wg-mobile-links">
              <div className="wg-mobile-acc">
                <button
                  type="button"
                  className="wg-mobile-acc-btn"
                  aria-expanded={mobileSection === 'educators'}
                  onClick={() =>
                    setMobileSection(mobileSection === 'educators' ? null : 'educators')
                  }
                >
                  <span>For educators</span>
                  <ChevronDownIcon size={16} />
                </button>
                {mobileSection === 'educators' && (
                  <div className="wg-mobile-acc-body">
                    {EDUCATOR_DROPDOWN.flatMap((c) => [
                      ...c.items,
                      ...(c.secondaryItems ?? []),
                      ...(c.footerLink ? [c.footerLink] : []),
                    ]).map((item) => (
                      <a
                        key={item.label}
                        href={item.hasNested ? '#platform-tools' : item.href}
                        className="wg-mobile-sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="wg-mobile-acc">
                <button
                  type="button"
                  className="wg-mobile-acc-btn"
                  aria-expanded={mobileSection === 'schools'}
                  onClick={() =>
                    setMobileSection(mobileSection === 'schools' ? null : 'schools')
                  }
                >
                  <span>For schools &amp; trusts</span>
                  <ChevronDownIcon size={16} />
                </button>
                {mobileSection === 'schools' && (
                  <div className="wg-mobile-acc-body">
                    {SCHOOLS_DROPDOWN.flatMap((c) => c.items).map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="wg-mobile-sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#platform-tools"
                className="wg-mobile-direct-link"
                onClick={() => setMobileOpen(false)}
              >
                Plans
              </a>

              <div className="wg-mobile-acc">
                <button
                  type="button"
                  className="wg-mobile-acc-btn"
                  aria-expanded={mobileSection === 'resources'}
                  onClick={() =>
                    setMobileSection(mobileSection === 'resources' ? null : 'resources')
                  }
                >
                  <span>Resources</span>
                  <ChevronDownIcon size={16} />
                </button>
                {mobileSection === 'resources' && (
                  <div className="wg-mobile-acc-body">
                    {RESOURCES_DROPDOWN.flatMap((c) => c.items).map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="wg-mobile-sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="wg-mobile-direct-link"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBrandStudio();
                }}
              >
                <span>Brand Studio</span>
                <SparkleIcon size={15} />
              </button>
            </div>

            <div className="wg-mobile-cta-group">
              <button
                type="button"
                className="btn-oat"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('login');
                }}
              >
                Log in
              </button>
              <button
                type="button"
                className="btn-oat"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('signup');
                }}
              >
                Sign up free
              </button>
              <button
                type="button"
                className="btn-magenta"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('demo');
                }}
              >
                Book a demo
              </button>
            </div>
          </div>
        )}
      </header>

      {openDropdown !== null && (
        <div
          className="wg-nav-backdrop"
          aria-hidden="true"
          onClick={() => {
            setOpenDropdown(null);
            setAiNestedOpen(false);
          }}
        />
      )}
    </>
  );
};
