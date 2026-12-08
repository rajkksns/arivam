import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LIBRARY_SAMPLE_ACTIVITIES, LibraryActivitySample } from '../data/waygroundData';
import { ArrowRightIcon, CheckIcon, CloseIcon, SearchIcon, SparkleIcon } from './Icons';
import './InteractiveModal.css';

export type ModalType = 'demo' | 'signup' | 'login' | 'enter-code' | 'search' | null;

interface InteractiveModalProps {
  modalType: ModalType;
  initialQuery?: string;
  onClose: () => void;
}

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  modalType,
  initialQuery = '',
  onClose,
}) => {
  const [inputValue, setInputValue] = useState(initialQuery);
  const [secondaryValue, setSecondaryValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [previewedActivity, setPreviewedActivity] = useState<LibraryActivitySample | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(modalType === 'search' ? initialQuery : '');
    setSecondaryValue('');
    setSubmitted(false);
    setPreviewedActivity(null);
  }, [modalType, initialQuery]);

  useEffect(() => {
    if (!modalType) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalType, onClose]);

  const matchedActivities = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return LIBRARY_SAMPLE_ACTIVITIES;
    return LIBRARY_SAMPLE_ACTIVITIES.filter((item) =>
      `${item.title} ${item.board} ${item.classLevel} ${item.subject} ${item.formatTag} ${item.languages}`
        .toLowerCase()
        .includes(q),
    );
  }, [inputValue]);

  if (!modalType) return null;

  if (modalType === 'search') {
    return (
      <div
        className="wg-modal-overlay"
        role="presentation"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="wg-modal-dialog wg-modal-dialog--wide"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wg-modal-heading"
        >
          <button
            type="button"
            className="wg-modal-close"
            aria-label="Close library explorer"
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>

          {previewedActivity ? (
            <div className="wg-modal-done">
              <span className="wg-lib-pill-top">
                <SparkleIcon size={13} />
                <span>{previewedActivity.board} &bull; {previewedActivity.classLevel}</span>
              </span>
              <h2 id="wg-modal-heading">{previewedActivity.title}</h2>
              <p>
                {previewedActivity.questionCount} interactive &amp; Paper-Scan items ready in{' '}
                <strong>{previewedActivity.languages}</strong> ({previewedActivity.formatTag}).
              </p>
              <div className="wg-lib-preview-actions">
                <button
                  type="button"
                  className="btn-oat"
                  onClick={() => setPreviewedActivity(null)}
                >
                  Back to search results
                </button>
                <button type="button" className="btn-magenta" onClick={onClose}>
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div className="wg-lib-explorer">
              <div className="wg-lib-header">
                <h2 id="wg-modal-heading">Arivam Curriculum Library</h2>
                <p className="wg-modal-sub">
                  Verified NCERT, CBSE, ICSE, State SCERT, and NIPUN Bharat resources with 22-language
                  Bhasha AI and optional Paper Scan sheets.
                </p>
              </div>

              <div className="wg-lib-searchbar">
                <label htmlFor="wg-modal-input-1" className="sr-only">
                  Filter Arivam Curriculum Library
                </label>
                <span className="wg-lib-search-icon" aria-hidden="true">
                  <SearchIcon size={17} />
                </span>
                <input
                  ref={inputRef}
                  id="wg-modal-input-1"
                  type="search"
                  placeholder="Filter by NCERT, CBSE, Class 10, Tamil, Physics, NIPUN..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                {inputValue && (
                  <button
                    type="button"
                    className="wg-lib-clear-btn"
                    onClick={() => setInputValue('')}
                  >
                    All
                  </button>
                )}
              </div>

              <div className="wg-lib-meta-row">
                <span>
                  Showing <strong>{matchedActivities.length}</strong> curated{' '}
                  {matchedActivities.length === 1 ? 'activity' : 'activities'}
                </span>
                <div className="wg-lib-quick-chips">
                  {['Science', 'Mathematics', 'Tamil', 'Board Exam Prep', 'NIPUN'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      className={`wg-lib-chip ${
                        inputValue.toLowerCase() === chip.toLowerCase() ? 'is-active' : ''
                      }`}
                      onClick={() => setInputValue(chip)}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              {matchedActivities.length === 0 ? (
                <div className="wg-lib-empty">
                  <p>
                    No sample bank matched &ldquo;{inputValue}&rdquo;. Try searching CBSE, Tamil,
                    Science, Math, or reset to view all chapters.
                  </p>
                  <button type="button" className="btn-magenta" onClick={() => setInputValue('')}>
                    Show all curriculum banks
                  </button>
                </div>
              ) : (
                <div className="wg-lib-results">
                  {matchedActivities.map((item) => (
                    <article key={item.id} className="wg-lib-card">
                      <div className="wg-lib-card-main">
                        <div className="wg-lib-card-tags">
                          <span className="wg-lib-board">{item.board}</span>
                          <span className="wg-lib-class">{item.classLevel}</span>
                          {item.supportsPaperScan && (
                            <span className="wg-lib-scan">
                              <CheckIcon size={12} /> Paper Scan
                            </span>
                          )}
                        </div>
                        <h3>{item.title}</h3>
                        <p className="wg-lib-card-meta">
                          {item.formatTag} &bull; {item.questionCount} questions &bull;{' '}
                          {item.languages}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="wg-lib-launch-btn"
                        onClick={() => setPreviewedActivity(item)}
                      >
                        <span>Preview</span>
                        <ArrowRightIcon size={14} />
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  const config = {
    demo: {
      title: 'Book a school & trust demo',
      subtitle:
        'See how Arivam unites daily bilingual classroom practice, Paper Scan grading, and school-wide NEP 2020 competency insights.',
      label1: 'Work or school email',
      placeholder1: 'principal@school.edu.in',
      type1: 'email',
      label2: 'School or trust name',
      placeholder2: 'e.g. PSBB Chennai / DPS Bengaluru',
      cta: 'Request demo',
      doneTitle: 'Demo request received',
      doneBody:
        'Thank you! Our Indian schools partnership team will reach out shortly with a tailored walkthrough for your campuses.',
    },
    signup: {
      title: 'Sign up free for teachers',
      subtitle:
        'Turn any NCERT PDF, worksheet, slide deck, or DIKSHA video into an accessible, bilingual activity in seconds.',
      label1: 'Teacher email',
      placeholder1: 'teacher@school.edu.in',
      type1: 'email',
      label2: 'Classes & subject taught',
      placeholder2: 'e.g. Class 7 Science (CBSE)',
      cta: 'Create free teacher account',
      doneTitle: 'Teacher workspace ready',
      doneBody:
        'Your Arivam educator workspace is ready. Launch live games, bilingual lessons, or printable auto-scan worksheets anytime.',
    },
    login: {
      title: 'Log in to Arivam',
      subtitle: 'Access your classes, Common Assessments, and competency mastery reports.',
      label1: 'Email or phone number',
      placeholder1: 'you@school.edu.in',
      type1: 'text',
      label2: '',
      placeholder2: '',
      cta: 'Continue',
      doneTitle: 'Signed in (Preview)',
      doneBody: 'Session verified for your Arivam interactive preview.',
    },
    'enter-code': {
      title: 'Join an Arivam activity',
      subtitle: 'Enter the 6-digit join code from your teacher to begin.',
      label1: 'Join code',
      placeholder1: 'e.g. 482 910',
      type1: 'text',
      label2: 'Your name',
      placeholder2: 'First name',
      cta: 'Join class',
      doneTitle: 'Joining classroom lobby...',
      doneBody:
        'Connected with built-in read-aloud, Tamil/Hindi/regional translation, and dyslexia-friendly display options.',
    },
  }[modalType];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="wg-modal-overlay"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="wg-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wg-modal-heading"
      >
        <button
          type="button"
          className="wg-modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <CloseIcon size={18} />
        </button>

        {submitted ? (
          <div className="wg-modal-done">
            <h2 id="wg-modal-heading">{config.doneTitle}</h2>
            <p>{config.doneBody}</p>
            <button type="button" className="btn-magenta" onClick={onClose}>
              Back to page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="wg-modal-form">
            <h2 id="wg-modal-heading">{config.title}</h2>
            <p className="wg-modal-sub">{config.subtitle}</p>

            <div className="wg-modal-field">
              <label htmlFor="wg-modal-input-1">{config.label1}</label>
              <input
                ref={inputRef}
                id="wg-modal-input-1"
                type={config.type1}
                placeholder={config.placeholder1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                required
              />
            </div>

            {config.label2 && (
              <div className="wg-modal-field">
                <label htmlFor="wg-modal-input-2">{config.label2}</label>
                <input
                  id="wg-modal-input-2"
                  type="text"
                  placeholder={config.placeholder2}
                  value={secondaryValue}
                  onChange={(e) => setSecondaryValue(e.target.value)}
                />
              </div>
            )}

            <div className="wg-modal-actions">
              <button type="submit" className="btn-magenta" style={{ width: '100%' }}>
                {config.cta}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
