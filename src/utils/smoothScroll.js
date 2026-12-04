import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

/**
 * Initializes GSAP-synchronized Lenis smooth scrolling across the website.
 * Tuned for 120fps fluid response with intelligent frame-drop compensation.
 * @returns {Function} cleanup function to destroy smooth scroll instance
 */
export const initSmoothScroll = () => {
  if (typeof window === 'undefined') return;

  // Prevent multiple duplicate instances
  if (lenisInstance) {
    lenisInstance.destroy();
  }

  const lenis = new Lenis({
    lerp: 0.16,
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.25,
  });

  lenisInstance = lenis;

  // Synchronize Lenis scroll position with GSAP ScrollTrigger updates
  lenis.on('scroll', ScrollTrigger.update);

  // Drive Lenis tick via GSAP ticker for crisp frame synchronization without sluggish lag catch-up
  const tickerCallback = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // Return cleanup function
  return () => {
    gsap.ticker.remove(tickerCallback);
    lenis.destroy();
    lenisInstance = null;
  };
};

/**
 * Get current active Lenis instance
 */
export const getLenis = () => lenisInstance;
