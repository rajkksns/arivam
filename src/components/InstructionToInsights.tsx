import React from 'react';
import { INSIGHT_STEPS } from '../data/waygroundData';
import './InstructionToInsights.css';

export const InstructionToInsights: React.FC = () => {
  return (
    <section className="section-light wg-insights-section">
      <div className="container-large">
        <h2 className="display-section wg-insights-heading">
          From everyday instruction to
          <br />
          <em>school-wide insights</em>
        </h2>

        <div className="wg-insights-grid">
          {INSIGHT_STEPS.map((step) => (
            <article key={step.number} className="wg-insight-card">
              <div className="wg-insight-kolam-accent" aria-hidden="true" />
              <p className="wg-insight-text">
                <strong>{step.lead}</strong>
                {step.rest}
              </p>
              <span className="wg-insight-numeral" aria-hidden="true">
                {step.number}
              </span>
            </article>
          ))}
        </div>

        <div className="wg-insights-callout">
          <p>
            Teachers, principals, and school trusts work from the same shared roster—with automated
            WhatsApp parent summaries built in, so nobody spends Friday evening reconciling mark
            registers.
          </p>
        </div>

        <div className="wg-insights-rule" aria-hidden="true" />
      </div>
    </section>
  );
};
