import { triggerHaptic } from './haptics';
import { getLenis } from './smoothScroll';

/**
 * Returns active route identifier based on current window location
 * Supports clean paths: '/', '/about', '/events', '/gallery'
 * Also supports backward compatibility for legacy hash links: '#about', '#events', '#gallery'
 */
export const getActiveRoute = () => {
  if (typeof window === 'undefined') return 'home';
  const path = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  const hash = (window.location.hash || '').toLowerCase();

  if (path.endsWith('/about') || hash === '#about' || hash.startsWith('#about') || hash.startsWith('#/about')) {
    return 'about';
  }
  if (path.endsWith('/events') || hash === '#events' || hash.startsWith('#events') || hash.startsWith('#/events')) {
    return 'events';
  }
  if (path.endsWith('/gallery') || hash === '#gallery' || hash.startsWith('#gallery') || hash.startsWith('#/gallery') || path.includes('/gallery')) {
    return 'gallery';
  }
  if (
    path.endsWith('/register') ||
    path.endsWith('/application') ||
    path.includes('/register') ||
    path.includes('/application') ||
    hash === '#register' ||
    hash.startsWith('#register') ||
    hash.startsWith('#/register')
  ) {
    return 'register';
  }
  return 'home';
};

/**
 * Seamless client-side navigation using the HTML5 History API.
 * Ensures clean paths ('/', '/about', '/events') and eliminates broken paths like '/about#events'.
 * Handles anchor scrolling within the Home page or cross-page seamlessly.
 */
export const navigateTo = (target) => {
  if (typeof window === 'undefined') return;

  triggerHaptic('selection');
  const lenis = getLenis();

  // If target is an in-page anchor (e.g. '#participation', '#competitions', '#highlights')
  if (target.startsWith('#')) {
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

    if (currentPath !== '/' && currentPath !== '') {
      // Coming from /about or /events: transition to home page with the hash
      window.history.pushState({}, '', '/' + target);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      // Already on home page: update hash cleanly and smooth scroll to section
      if (window.location.hash !== target) {
        window.history.pushState({}, '', target);
      }
      const el = document.querySelector(target);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: -40, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    return;
  }

  // Target is a clean path (optionally with hash anchor, e.g. '/register#application-form')
  const [rawPath, rawHash] = target.split('#');
  const cleanPath = !rawPath || rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  const nextHash = rawHash ? `#${rawHash}` : '';
  const nextUrl = `${cleanPath}${nextHash}`;

  if (window.location.pathname !== cleanPath || window.location.hash !== nextHash) {
    window.history.pushState({}, '', nextUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  // If navigating with a target section hash, scroll straight there; otherwise reset to top
  if (nextHash) {
    setTimeout(() => {
      const el = document.querySelector(nextHash);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: -40, duration: 0.9 });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 90);
    return;
  }

  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
};

