import React from 'react';
import {
  HeroSection,
  SponsorMarqueeSection,
  TextRevealSection,
  EventOverviewSection,
  EventHighlightsSection,
  ParticipationRegistrationSection,
} from './sections';
import './HomePage.css';

export const HomePage = ({ isLoaded, onOpenMenu }) => {
  return (
    <main className="homepage-main">
      {/* 1. Hero: iOS Blur Fade Up Single Hero */}
      <HeroSection isLoaded={isLoaded} onOpenMenu={onOpenMenu} />

      {/* 2. Official Sponsors Infinite Marquee Ribbon */}
      <SponsorMarqueeSection />

      {/* 3. Text Reveal Section: Only text with scroll reveal animation */}
      <TextRevealSection />

      {/* 4. Event Overview */}
      <EventOverviewSection />

      {/* 5. Event Highlights & Flagship Experiences */}
      <EventHighlightsSection />

      {/* 6. Participation and Registrations */}
      <ParticipationRegistrationSection />
    </main>
  );
};
