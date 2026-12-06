import React, { useEffect, useRef } from "react";
import htm from "htm";

const html = htm.bind(React.createElement);

/**
 * Global SVG Filters:
 * - #procreate-boil: Authentic 5.5 fps stop-motion hand-drawn jitter ("on threes")
 * - #procreate-brush: Static dry-brush gouache texture for painted swatches on origami paper
 * - Subtle tactile paper grain overlay
 */
export function LineBoilFilter() {
  const turbRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !turbRef.current) return;

    const seeds = [3, 11, 21];
    let idx = 0;

    const timer = window.setInterval(() => {
      if (document.hidden || !turbRef.current) return;
      idx = (idx + 1) % seeds.length;
      turbRef.current.setAttribute("seed", String(seeds[idx]));
    }, 185);

    return () => window.clearInterval(timer);
  }, []);

  return html`
    <div className="svg-defs-host" aria-hidden="true">
      <svg width="0" height="0" focusable="false">
        <defs>
          <!-- 5.5fps Stop-Motion Line Boil -->
          <filter id="procreate-boil" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref=${turbRef}
              type="fractalNoise"
              baseFrequency="0.02"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <!-- Procreate Dry-Brush / Gouache Paint Swatch Texture -->
          <filter id="procreate-brush" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.065 0.14"
              numOctaves="3"
              seed="8"
              result="brushNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="brushNoise"
              scale="4.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <!-- Soft Sculpted Origami Drop Shadow -->
          <filter id="origami-shadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#66140E" floodOpacity="0.28" />
          </filter>
        </defs>
      </svg>
      <div className="paper-grain-overlay"></div>
    </div>
  `;
}
