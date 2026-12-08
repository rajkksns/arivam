import React from 'react';
import { INDIAN_SCHOOL_NETWORKS } from '../data/waygroundData';
import { IndianSchoolBadge } from './ArivamBrandGraphics';
import './DistrictMarquee.css';

export const DistrictMarquee: React.FC = () => {
  const renderTrack = (trackIndex: number) => (
    <div key={trackIndex} className="wg-marquee-track" aria-hidden={trackIndex === 1}>
      {INDIAN_SCHOOL_NETWORKS.map((school) => (
        <div key={`${trackIndex}-${school.name}`} className="wg-marquee-tile" title={school.name}>
          <IndianSchoolBadge
            name={school.name}
            shortCode={school.shortCode}
            accent={school.accent}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className="section-light wg-marquee-section" aria-label="Partner Indian school networks">
      <div className="wg-marquee-viewport">
        <div className="wg-marquee-fade wg-marquee-fade--left" aria-hidden="true" />
        <div className="wg-marquee-fade wg-marquee-fade--right" aria-hidden="true" />
        <div className="wg-marquee-scroller">
          {renderTrack(0)}
          {renderTrack(1)}
        </div>
      </div>
    </section>
  );
};
