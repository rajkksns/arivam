import React, { useState } from 'react';
import { STUDENT_NOTES } from '../data/waygroundData';
import { ArivamStudentNoteCard } from './ArivamFeatureVisuals';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import './StudentTestimonials.css';

export const StudentTestimonials: React.FC = () => {
  // Start centered on Ananya K. (index 1)
  const [activeIndex, setActiveIndex] = useState(1);

  const prev = () => {
    setActiveIndex((curr) => (curr - 1 + STUDENT_NOTES.length) % STUDENT_NOTES.length);
  };

  const next = () => {
    setActiveIndex((curr) => (curr + 1) % STUDENT_NOTES.length);
  };

  // Order slots: [leftIdx, centerIdx, rightIdx]
  const leftIdx = (activeIndex - 1 + STUDENT_NOTES.length) % STUDENT_NOTES.length;
  const rightIdx = (activeIndex + 1) % STUDENT_NOTES.length;
  const orderedSlots = [
    { note: STUDENT_NOTES[leftIdx], pos: 'left' as const },
    { note: STUDENT_NOTES[activeIndex], pos: 'center' as const },
    { note: STUDENT_NOTES[rightIdx], pos: 'right' as const },
  ];

  return (
    <section className="section-light wg-students-section">
      <div className="container-large">
        <h2 className="display-section wg-students-heading">
          Hear it from the <em>desks</em>
          <br />
          that matter
        </h2>
      </div>

      <div className="wg-students-carousel" role="region" aria-label="Student notes carousel">
        <div className="wg-students-fade wg-students-fade--left" aria-hidden="true" />
        <div className="wg-students-fade wg-students-fade--right" aria-hidden="true" />

        <div className="wg-students-track">
          {orderedSlots.map(({ note, pos }) => (
            <figure key={`${note.name}-${pos}`} className={`wg-student-slide is-${pos}`}>
              <ArivamStudentNoteCard note={note} isCenter={pos === 'center'} />
              <figcaption className="sr-only">
                {note.name} ({note.meta}): {note.quote}
              </figcaption>
            </figure>
          ))}
        </div>

        <button
          type="button"
          className="wg-carousel-arrow wg-carousel-arrow--left"
          aria-label="Previous student note"
          onClick={prev}
        >
          <ArrowLeftIcon size={18} />
        </button>
        <button
          type="button"
          className="wg-carousel-arrow wg-carousel-arrow--right"
          aria-label="Next student note"
          onClick={next}
        >
          <ArrowRightIcon size={18} />
        </button>
      </div>
    </section>
  );
};
