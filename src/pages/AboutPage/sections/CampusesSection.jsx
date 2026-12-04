import React from 'react';
import { CardSpaceStarfield } from '../../../components/ui';
import './CampusesSection.css';

const CAMPUSES = [
  { name: 'Nazimabad Campus', city: 'Karachi', tag: 'CAMPUS 01' },
  { name: 'Maymar Campus', city: 'Karachi', tag: 'CAMPUS 02' },
];

export const CampusesSection = () => {
  return (
    <section id="campuses" className="campuses-section-root">
      <div className="campuses-ambient-glow" aria-hidden="true" />

      <div className="campuses-container">
        {/* Section Header */}
        <div className="campuses-header">
          <div className="campuses-eyebrow-pill liquid-glass-dark">
            <span className="campuses-eyebrow-text">
              The Next School &bull; Campuses
            </span>
          </div>

          <h2 className="campuses-title">
            Our <span className="campuses-title-accent">Campuses</span>
          </h2>

          <p className="campuses-subtitle">
            Participating campuses uniting student innovators and STEAM projects at Odyssey 2027.
          </p>
        </div>

        {/* Campuses Grid (2 Columns Centered) */}
        <div className="campuses-grid">
          {CAMPUSES.map((campus) => (
            <div key={campus.name} className="campus-card">
              <CardSpaceStarfield />
              <div className="campus-card-inner">
                <div className="campus-card-top">
                  <div className="campus-icon-box liquid-glass-dark" aria-hidden="true">
                    <i className="bi bi-buildings"></i>
                  </div>
                  <span className="campus-tag-pill liquid-glass-dark">{campus.tag}</span>
                </div>

                <div className="campus-card-body">
                  <h3 className="campus-card-name">{campus.name}</h3>
                  <span className="campus-card-city">
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                    <span>{campus.city}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
