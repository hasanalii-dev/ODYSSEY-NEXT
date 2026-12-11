import React, { useState, useEffect, useRef } from 'react';
import { FractalGlassBg } from './FractalGlassBg';
import { navigateTo } from '../../../utils/navigation';
import './HeroSection.css';

const BANNER_SLIDES = [
  {
    id: 'slide-1',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/v1796987147/The_Big_Fix_Is_On_Odyssey_Banner_wac1ie.png',
    alt: 'Odyssey 2027 — The Big Fix Is On',
  },
  {
    id: 'slide-2',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/v1796987147/Six_Steps_Odyssey_Infographic_hdr8vv.png',
    alt: 'Odyssey 2027 — Six Steps Innovation Process',
  },
  {
    id: 'slide-3',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/v1796987146/Next_Odyssey_Innovation_Challenge_Banner_cqwahd.png',
    alt: 'Odyssey 2027 — Next Odyssey Innovation Challenge',
  },
  {
    id: 'slide-4',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/v1796987506/Next_School_Odyssey_Promotional_Banner_wdhokp.png',
    alt: 'Odyssey 2027 — Next School Odyssey Registration',
  },
];

export const HeroSection = ({ isLoaded = false, onOpenMenu }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState({});
  const touchStartX = useRef(null);
  const imgRefs = useRef([]);

  // Check if any cached images are already complete on mount
  useEffect(() => {
    const initialLoaded = {};
    imgRefs.current.forEach((imgEl, idx) => {
      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        initialLoaded[idx] = true;
      }
    });
    if (Object.keys(initialLoaded).length > 0) {
      setLoadedSlides((prev) => ({ ...prev, ...initialLoaded }));
    }
  }, []);

  // Auto-change slides every 4.5s (resets on manual interaction)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, activeSlide]);

  const markSlideLoaded = (idx) => {
    setLoadedSlides((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  const goToPrevSlide = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setActiveSlide((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const goToNextSlide = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
    }
    touchStartX.current = null;
  };

  const isActiveSlideLoaded = Boolean(loadedSlides[activeSlide]);

  return (
    <header className={`hero-root ${isLoaded ? 'hero-loaded' : 'hero-primed'}`} id="hero">
      {/* Fractal Fluted Glass Refraction Background (FluxEdit style) */}
      <FractalGlassBg isLoaded={isLoaded} />

      {/* Subtle Noise Texture */}
      <div className="hero-noise-overlay" aria-hidden="true" />

      {/* =========================================================
          1. TOP NAVBAR (Transparent, no body / capsule container)
          Links: about, events, gallery, register button
          ========================================================= */}
      <nav className="hero-nav" aria-label="Main Navigation">
        {/* Left: Next School Logo + Divider + Odyssey Brand (NOT CURVED) */}
        <div className="hero-nav-left">
          <a
            href="https://thenextschool.edu.pk/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-next-box"
            title="The Next School"
          >
            <img
              src="/img/next-school.png"
              alt="The Next School"
              className="hero-next-img"
            />
          </a>

          <div className="hero-nav-divider" />

          <a
            href="/"
            className="hero-nav-brand"
            title="Odyssey 2027"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
          >
            <img
              src="/img/odessey-logo2.png"
              alt="Odyssey Logo"
              className="hero-nav-wheel"
            />
            <span className="hero-nav-brand-text">ODYSSEY &apos;27</span>
          </a>
        </div>

        {/* Center Links: about, events, gallery */}
        <div className="hero-nav-links">
          <a
            href="/about"
            className="hero-nav-link"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/about');
            }}
          >
            about
          </a>
          <a
            href="/events"
            className="hero-nav-link"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/events');
            }}
          >
            events
          </a>
          <a
            href="/gallery"
            className="hero-nav-link"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/gallery');
            }}
          >
            gallery
          </a>
        </div>

        {/* Right: Register Button & Mobile Toggle */}
        <div className="hero-nav-right">
          <a
            href="/register"
            className="island-register-btn"
            title="Register for Odyssey 2027"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/register');
            }}
          >
            <span>Register</span>
          </a>

          <button
            onClick={() => onOpenMenu?.()}
            className="hero-nav-mobile-btn liquid-glass-dark press"
            aria-label="Open navigation menu"
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </nav>

      {/* =========================================================
          2. HERO CONTENT + CLICKABLE BANNER CAROUSEL
          Desktop: 14:5 Banner ABOVE Hero Content
          Mobile: Hero Content ABOVE Curved 16:9 Banner
          ========================================================= */}
      <div className="hero-main-container">
        <div className="hero-banner-layout">
          {/* CLICKABLE BANNER CAROUSEL + SKELETON + ARROWS + iOS WIDGETS */}
          <div
            className="hero-banner-stage"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="hero-banner-ambient" aria-hidden="true" />

            {/* Clickable Banner -> Event Registration Form */}
            <a
              href="/register#application-form"
              className={`hero-banner-link press ${isLoaded ? 'banner-animate-load' : ''}`}
              aria-label="Open Odyssey 2027 Event Registration Form"
              title="Click to register for Odyssey 2027"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/register#application-form');
              }}
            >
              {/* Shimmer Skeleton Loader shown until active slide finishes loading */}
              {!isActiveSlideLoaded && (
                <div className="hero-banner-skeleton" aria-hidden="true">
                  <div className="hero-skeleton-shimmer" />
                </div>
              )}

              <div className="hero-carousel-slides">
                {BANNER_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlide;
                  const isReady = Boolean(loadedSlides[idx]);
                  return (
                    <img
                      key={slide.id}
                      ref={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      src={slide.src}
                      alt={slide.alt}
                      onLoad={() => markSlideLoaded(idx)}
                      onError={() => markSlideLoaded(idx)}
                      className={`hero-banner-image ${isCurrent && isReady ? 'is-active' : ''
                        }`}
                      loading={idx === 0 ? 'eager' : 'eager'}
                    />
                  );
                })}
              </div>
            </a>

            {/* Manual Navigation Arrows (Prev / Next) */}
            <button
              type="button"
              onClick={goToPrevSlide}
              className="hero-carousel-arrow hero-arrow-prev liquid-glass-dark press"
              aria-label="Previous banner slide"
              title="Previous slide"
            >
              <i className="bi bi-chevron-left" aria-hidden="true"></i>
            </button>

            <button
              type="button"
              onClick={goToNextSlide}
              className="hero-carousel-arrow hero-arrow-next liquid-glass-dark press"
              aria-label="Next banner slide"
              title="Next slide"
            >
              <i className="bi bi-chevron-right" aria-hidden="true"></i>
            </button>

            {/* Pagination Dots */}
            <div className="hero-carousel-dots" role="tablist" aria-label="Banner slides">
              {BANNER_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1}`}
                  className={`hero-carousel-dot ${idx === activeSlide ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveSlide(idx);
                  }}
                />
              ))}
            </div>

            {/* iOS Widget 1: Biomimicry (Top-Left) */}
            <div className="hero-ios-widget widget-biomimicry liquid-glass-dark press">
              <div className="widget-icon-box box-biomimicry">
                <i className="bi bi-flower1" aria-hidden="true"></i>
              </div>
              <div className="widget-text-col">
                <span className="widget-title">BIOMIMICRY</span>
                <span className="widget-subtitle">Nature Inspired</span>
              </div>
              <div className="widget-indicator ind-biomimicry" />
            </div>

            {/* iOS Widget 2: Math (Middle-Right) */}
            <div className="hero-ios-widget widget-math liquid-glass-dark press">
              <div className="widget-icon-box box-math">
                <i className="bi bi-infinity" aria-hidden="true"></i>
              </div>
              <div className="widget-text-col">
                <span className="widget-title">MATHEMATICS</span>
                <span className="widget-subtitle">Core Patterns</span>
              </div>
              <div className="widget-indicator ind-math" />
            </div>

            {/* iOS Widget 3: Robotics (Bottom-Left) */}
            <div className="hero-ios-widget widget-robotics liquid-glass-dark press">
              <div className="widget-icon-box box-robotics">
                <i className="bi bi-cpu" aria-hidden="true"></i>
              </div>
              <div className="widget-text-col">
                <span className="widget-title">ROBOTICS</span>
                <span className="widget-subtitle">Autonomous Tech</span>
              </div>
              <div className="widget-indicator ind-robotics" />
            </div>
          </div>

          {/* HERO CONTENT (Original Copy & CTAs Untouched) */}
          <div className="hero-header-row">
            <div className="hero-content-col">
              {/* Sleek Micro Glass Pill Badge */}
              <div className="hero-eyebrow-pill liquid-glass-dark">
                <span className="hero-eyebrow-text">A NEXT SCHOOL INITIATIVE</span>
                <span className="hero-eyebrow-sep" aria-hidden="true">&bull;</span>
                <span className="hero-eyebrow-edition">ODYSSEY 2027</span>
              </div>

              {/* 1-Line Bold Headline */}
              <h1 className="hero-headline">
                <span className="hero-hl-white">THE</span>
                <span className="hero-hl-teal">BIG</span>
                <span className="hero-hl-white">FIX.</span>
              </h1>
            </div>

            <div className="hero-sub-col">
              {/* Sub-heading / Tagline */}
              <p className="hero-tagline">
                The Big Fix. Big Problems. Bold Solutions.
              </p>

              {/* iOS Style CTA Button Group */}
              <div className="hero-cta-group">
                <a href="#theme-story" className="hero-btn-primary">
                  <span>Explore The Theme</span>
                  <i className="bi bi-arrow-right hero-btn-arrow" aria-hidden="true"></i>
                </a>

                <a
                  href="/register"
                  className="hero-btn-secondary liquid-glass-dark press"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/register');
                  }}
                >
                  <span>Register Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};