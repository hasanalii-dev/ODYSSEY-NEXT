import { useEffect } from "react";

// General-purpose lens for buttons, cards, icons, and compact controls.
const MAP = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="r" x1="0" x2="1">
        <stop offset="0" stop-color="#000"/>
        <stop offset="1" stop-color="#f00"/>
      </linearGradient>

      <linearGradient id="g" y1="0" y2="1" x1="0" x2="0">
        <stop offset="0" stop-color="#000"/>
        <stop offset="1" stop-color="#0f0"/>
      </linearGradient>

      <filter id="b">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <rect width="200" height="200" fill="url(#r)"/>
    <rect
      width="200"
      height="200"
      fill="url(#g)"
      style="mix-blend-mode:screen"
    />

    <rect
      x="20"
      y="20"
      width="160"
      height="160"
      rx="30"
      fill="#808000"
      filter="url(#b)"
    />
  </svg>`,
)}`;

// A flatter lens for wide elements such as navbars and docks.
const MAP_BAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="r" x1="0" x2="1">
        <stop offset="0" stop-color="#000"/>
        <stop offset="1" stop-color="#f00"/>
      </linearGradient>

      <linearGradient id="g" y1="0" y2="1" x1="0" x2="0">
        <stop offset="0" stop-color="#000"/>
        <stop offset="1" stop-color="#0f0"/>
      </linearGradient>

      <filter id="b">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <rect width="200" height="200" fill="url(#r)"/>
    <rect
      width="200"
      height="200"
      fill="url(#g)"
      style="mix-blend-mode:screen"
    />

    <rect
      x="14"
      y="52"
      width="172"
      height="96"
      rx="18"
      fill="#808000"
      filter="url(#b)"
    />
  </svg>`,
)}`;

export function LiquidLens() {
  useEffect(() => {
    const ua = (
      navigator as Navigator & {
        userAgentData?: {
          brands: { brand: string }[];
        };
      }
    ).userAgentData;

    // Chromium gives the most reliable SVG backdrop refraction (support both userAgentData and UA fallback).
    const supportsLens =
      ua?.brands?.some((browser) =>
        /Chromium|Google Chrome|Microsoft Edge/.test(browser.brand),
      ) ||
      (/Chrome|Chromium|Edg/.test(navigator.userAgent) &&
        !/Firefox/i.test(navigator.userAgent));

    if (supportsLens) {
      document.documentElement.classList.add("lens");
    }
  }, []);

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <filter
        id="liquid-lens"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={MAP}
          preserveAspectRatio="none"
          result="map"
        />

        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="24"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      <filter
        id="liquid-lens-bar"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={MAP_BAR}
          preserveAspectRatio="none"
          result="map"
        />

        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="18"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
