import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { triggerHaptic } from '../../../utils/haptics';
import { CardSpaceStarfield } from '../../../components/ui';
import './ThemeKvSection.css';

/**
 * All 3 Odyssey Theme Key Visuals (KVs)
 */
const ODYSSEY_THEMES = [
  {
    id: 'theme-innovate-sustainable-future',
    edition: 'ODYSSEY THEME 01',
    name: 'Innovate For A Sustainable Future',
    tagline: 'Designing scalable engineering and STEAM solutions for a resilient tomorrow.',
    accentVariant: 'blue',
    kvImageUrl:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385151/Innovate_For_A_Sustainable_Future_xso9o0.jpg',
    pictureLink:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385151/Innovate_For_A_Sustainable_Future_xso9o0.jpg',
  },
  {
    id: 'theme-explore-create-innovate',
    edition: 'ODYSSEY THEME 02',
    name: 'Explore. Create. Innovate.',
    tagline: 'Sparking scientific curiosity, hands-on experimentation, and bold ideation.',
    accentVariant: 'orange',
    kvImageUrl:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385150/Explore_Create_Innovate_a0mat3.jpg',
    pictureLink:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385150/Explore_Create_Innovate_a0mat3.jpg',
  },
  {
    id: 'theme-echoes-of-nature',
    edition: 'ODYSSEY THEME 03',
    name: 'Echoes Of Nature',
    tagline: 'Biomimicry, environmental harmony, and nature-inspired design thinking.',
    accentVariant: 'crimson',
    kvImageUrl:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385150/Echoes_Of_Nature_kgdpze.jpg',
    pictureLink:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385150/Echoes_Of_Nature_kgdpze.jpg',
  },
];

export const ThemeKvSection = () => {
  const [selectedKv, setSelectedKv] = useState(null);

  return (
    <section className="theme-kv-section" id="theme-kvs">
      <div className="theme-kv-ambient-glow" aria-hidden="true" />

      <div className="theme-kv-container">
        {/* Section Header */}
        <div className="theme-kv-header">
          <div className="theme-kv-eyebrow liquid-glass-dark">
            <span>OFFICIAL EDITION IDENTITY &bull; KEY VISUALS</span>
          </div>

          <h2 className="theme-kv-title">
            Odyssey 3 Theme <span className="theme-kv-title-accent">Key Visuals</span>
          </h2>

          <p className="theme-kv-subtitle">
            Official theme identity posters and Key Visual (KV) artworks across all three chapters of The Next School&apos;s flagship Odyssey journey.
          </p>
        </div>

        {/* 3 Theme KV Cards Grid */}
        <div className="theme-kv-grid">
          {ODYSSEY_THEMES.map((theme) => (
            <article key={theme.id} className={`theme-kv-card theme-accent-${theme.accentVariant}`}>
              <CardSpaceStarfield variant={theme.accentVariant} />

              <div className="theme-kv-card-inner">
                {/* Visual KV Frame */}
                <div
                  className={`theme-kv-stage ${theme.kvImageUrl ? 'has-image' : 'is-placeholder'}`}
                  onClick={() => {
                    if (theme.kvImageUrl) {
                      triggerHaptic('pop');
                      setSelectedKv(theme);
                    }
                  }}
                >
                  {theme.kvImageUrl ? (
                    <>
                      <img
                        src={theme.kvImageUrl}
                        alt={`${theme.name} Key Visual`}
                        className="theme-kv-img"
                        loading="lazy"
                      />
                      <div className="theme-kv-zoom-pill" aria-hidden="true">
                        <Maximize2 size={15} />
                      </div>
                    </>
                  ) : (
                    <div className="theme-kv-placeholder-box">
                      <div className="theme-kv-placeholder-icon" aria-hidden="true">
                        <ImageIcon size={26} />
                      </div>
                      <span className="theme-kv-placeholder-label">THEME KV PLACEHOLDER</span>
                      <span className="theme-kv-placeholder-hint">
                        Ready for Key Visual Picture Upload
                      </span>
                    </div>
                  )}
                </div>

                {/* Metadata & Picture Link */}
                <div className="theme-kv-body">
                  <span className="theme-kv-edition-pill liquid-glass-dark">{theme.edition}</span>
                  <h3 className="theme-kv-name">{theme.name}</h3>
                  <p className="theme-kv-tagline">{theme.tagline}</p>

                  <div className="theme-kv-footer">
                    {theme.pictureLink ? (
                      <a
                        href={theme.pictureLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="theme-kv-link-btn liquid-glass-dark press"
                        onClick={() => triggerHaptic('selection')}
                      >
                        <span>View High-Res KV Picture</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="theme-kv-link-placeholder">
                        <i className="bi bi-link-45deg" aria-hidden="true"></i>
                        <span>Picture Link Placeholder</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox if a KV image is uploaded and clicked */}
      <AnimatePresence>
        {selectedKv && (
          <motion.div
            className="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedKv(null)}
          >
            <motion.div
              className="gallery-lightbox-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="gallery-lightbox-close"
                onClick={() => setSelectedKv(null)}
                aria-label="Close Key Visual view"
              >
                <X size={20} />
              </button>
              <div className="gallery-lightbox-stage">
                <img
                  src={selectedKv.kvImageUrl}
                  alt={selectedKv.name}
                  className="gallery-lightbox-img"
                />
              </div>
              <div className="gallery-lightbox-meta">
                <div className="gallery-lightbox-tags">
                  <span className="gallery-lightbox-category">{selectedKv.edition}</span>
                </div>
                <h3 className="gallery-lightbox-title">{selectedKv.name}</h3>
                <p className="gallery-lightbox-subtitle">{selectedKv.tagline}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
