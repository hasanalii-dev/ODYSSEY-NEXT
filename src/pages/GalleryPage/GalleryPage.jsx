import React, { useEffect } from 'react';
import {
  GalleryHeroSection,
  ThemeKvSection,
  GalleryGridSection,
  GalleryClosingSection,
} from './sections';
import './GalleryPage.css';

export const GalleryPage = ({ onOpenMenu }) => {
  // Ensure page starts at top upon mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="gallery-page-main">
      {/* Section 1: Page Hero & Section 2: Introduction */}
      <GalleryHeroSection onOpenMenu={onOpenMenu} />

      {/* Section 3: Odyssey All 3 Theme Key Visuals (KVs) */}
      <ThemeKvSection />

      {/* Section 4: Gallery Pictures & Videos Archive */}
      <GalleryGridSection />

      {/* Section 5: Closing Statement & Archival Notice */}
      <GalleryClosingSection />
    </main>
  );
};

