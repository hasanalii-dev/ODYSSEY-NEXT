import { useEffect } from "react";

// General-purpose lens for buttons, cards, icons, and compact controls.
const MAP = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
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
        <feGaussianBlur stdDeviation="9"/>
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
      x="24"
      y="24"
      width="152"
      height="152"
      rx="34"
      fill="#808000"
      filter="url(#b)"
    />
  </svg>`,
)}`;

// A flatter lens for wide elements such as navbars and docks.
const MAP_BAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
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
        <feGaussianBlur stdDeviation="8"/>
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
      x="16"
      y="48"
      width="168"
      height="104"
      rx="22"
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
          scale="44"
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
          scale="32"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
