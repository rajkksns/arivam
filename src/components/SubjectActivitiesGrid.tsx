import React, { useMemo, useState } from 'react';
import { SUBJECT_CARDS } from '../data/waygroundData';
import { ArivamSubjectPreview } from './ArivamFeatureVisuals';
import { ArrowRightIcon, ArrowUpRightIcon, SearchIcon } from './Icons';
import type { ModalType } from './InteractiveModal';
import './SubjectActivitiesGrid.css';

interface SubjectActivitiesGridProps {
  onOpenModal: (type: ModalType, initialQuery?: string) => void;
}

export const SubjectActivitiesGrid: React.FC<SubjectActivitiesGridProps> = ({ onOpenModal }) => {
  const [query, setQuery] = useState('');

  const filteredSubjects = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return SUBJECT_CARDS;
    return SUBJECT_CARDS.filter(
      (s) =>
        s.title.toLowerCase().includes(clean) || s.boardTag.toLowerCase().includes(clean),
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenModal('search', query.trim() || 'Science');
  };

  return (
    <section id="subjects" className="section-dark wg-subjects-section">
      <div className="container-large">
        <div className="wg-subjects-header">
          <h2 className="display-section wg-subjects-title">
            Activities for every subject &amp; Indian board
          </h2>

          <form className="wg-search-form" onSubmit={handleSubmit} role="search">
            <label htmlFor="subject-search-input" className="sr-only">
              Search NCERT chapter, CBSE/State Board topic, or skill
            </label>
            <span className="wg-search-icon" aria-hidden="true">
              <SearchIcon size={19} />
            </span>
            <input
              id="subject-search-input"
              type="search"
              className="wg-search-input"
              placeholder="Search NCERT chapter, CBSE/State Board topic, or skill..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="submit"
              className="wg-search-submit"
              aria-label="Search activities"
            >
              <ArrowRightIcon size={19} />
            </button>
          </form>
        </div>

        {filteredSubjects.length === 0 ? (
          <div className="wg-subjects-empty">
            <p>
              No subject tile matched &ldquo;{query}&rdquo;. Search the full Arivam library or reset
              filters.
            </p>
            <div className="wg-subjects-empty-actions">
              <button
                type="button"
                className="btn-magenta"
                onClick={() => onOpenModal('search', query.trim())}
              >
                Search Arivam Library
              </button>
              <button type="button" className="btn-oat" onClick={() => setQuery('')}>
                Show all subjects
              </button>
            </div>
          </div>
        ) : (
          <div className={`wg-subjects-grid ${query.trim() ? 'is-filtered' : ''}`}>
            {filteredSubjects.map((subject) => (
              <button
                key={subject.id}
                type="button"
                className={`wg-subject-card wg-subject-btn ${
                  subject.span === 2 ? 'span-2' : 'span-1'
                }`}
                style={{ backgroundColor: subject.bgColor }}
                onClick={() => onOpenModal('search', subject.title)}
              >
                <div className="wg-subject-media">
                  <ArivamSubjectPreview
                    visualKey={subject.visualKey}
                    boardTag={subject.boardTag}
                  />
                </div>
                <div className="wg-subject-footer">
                  <span className="wg-subject-name">{subject.title}</span>
                  <span className="wg-subject-arrow" aria-hidden="true">
                    {subject.arrowType === 'right' ? (
                      <ArrowRightIcon size={20} />
                    ) : (
                      <ArrowUpRightIcon size={20} />
                    )}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
