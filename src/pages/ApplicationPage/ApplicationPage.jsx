import React, { useEffect } from 'react';
import {
  ApplicationHeroSection,
  ApplicationStepsSection,
  ProposalTemplateSection,
  ApplicationFormSection,
  ApplicationClosingSection,
} from './sections';
import './ApplicationPage.css';

export const ApplicationPage = ({ onOpenMenu }) => {
  // Scroll to target anchor (e.g. #application-form) if provided, else top on mount
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="app-page-main">
      {/* Section 1: Page Hero & Internal Portal Introduction */}
      <ApplicationHeroSection onOpenMenu={onOpenMenu} />

      {/* Section 4: Submission Process (How to Apply) */}
      <ApplicationStepsSection />

      {/* Section 3: Proposal Template (.DOCX Download) */}
      <ProposalTemplateSection />

      {/* Section 2: Application Form (Internal Student Form + External Participant Form) */}
      <ApplicationFormSection />

      {/* Section 5: Ethos Closing Statement */}
      <ApplicationClosingSection />
    </main>
  );
};

