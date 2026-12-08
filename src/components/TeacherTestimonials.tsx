import React, { useState } from 'react';
import { TEACHER_QUOTES } from '../data/waygroundData';
import { ArivamEducatorPortrait } from './ArivamFeatureVisuals';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import './TeacherTestimonials.css';

export const TeacherTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((curr) => (curr - 1 + TEACHER_QUOTES.length) % TEACHER_QUOTES.length);
  };

  const next = () => {
    setActiveIndex((curr) => (curr + 1) % TEACHER_QUOTES.length);
  };

  const nextIndex = (activeIndex + 1) % TEACHER_QUOTES.length;
  const activeQuote = TEACHER_QUOTES[activeIndex];
  const peekQuote = TEACHER_QUOTES[nextIndex];

  return (
    <section className="section-dark wg-teachers-section">
      <div className="container-large">
        <h2 className="display-section wg-teachers-heading">
          And the <em>teachers</em> who
          <br />
          make it happen
        </h2>
      </div>

      <div className="wg-teachers-carousel" role="region" aria-label="Teacher testimonials carousel">
        <div className="wg-teachers-fade-right" aria-hidden="true" />

        <div className="container-large wg-teachers-stage">
          {/* Active wide split card */}
          <article className="wg-teacher-card wg-teacher-card--active">
            <div className="wg-teacher-photo">
              <ArivamEducatorPortrait educator={activeQuote} />
            </div>
            <div className="wg-teacher-quote-panel">
              <blockquote className="wg-teacher-quote">{activeQuote.quote}</blockquote>
              <div className="wg-teacher-author">
                <strong>{activeQuote.name}</strong>
                <span>{activeQuote.role}</span>
              </div>
            </div>
          </article>

          {/* Peeking next card */}
          <article
            className="wg-teacher-card wg-teacher-card--peek"
            aria-hidden="true"
            onClick={next}
          >
            <div className="wg-teacher-photo">
              <ArivamEducatorPortrait educator={peekQuote} />
            </div>
            <div className="wg-teacher-quote-panel">
              <blockquote className="wg-teacher-quote">{peekQuote.quote}</blockquote>
              <div className="wg-teacher-author">
                <strong>{peekQuote.name}</strong>
                <span>{peekQuote.role}</span>
              </div>
            </div>
          </article>
        </div>

        <button
          type="button"
          className="wg-carousel-arrow wg-carousel-arrow--left"
          aria-label="Previous teacher testimonial"
          onClick={prev}
        >
          <ArrowLeftIcon size={18} />
        </button>
        <button
          type="button"
          className="wg-carousel-arrow wg-carousel-arrow--right"
          aria-label="Next teacher testimonial"
          onClick={next}
        >
          <ArrowRightIcon size={18} />
        </button>
      </div>
    </section>
  );
};
