import React, { useEffect, useRef } from "react";
import htm from "htm";
import rough from "roughjs";
import { annotate } from "rough-notation";

const html = htm.bind(React.createElement);

/**
 * Animated hand-drawn Rough Notation accent (underline, highlight, circle, box, bracket).
 * Triggers gracefully when entering the viewport.
 */
export function RoughHighlight({
  children,
  type = "highlight",
  color = "#B1A56B",
  strokeWidth = 1.6,
  padding = 3,
  delay = 220,
  multiline = true,
}) {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    let cancelled = false;
    let annotation = null;
    let observer = null;
    let timer = null;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

    ready.then(() => {
      if (cancelled || !elRef.current) return;
      annotation = annotate(elRef.current, {
        type,
        color,
        strokeWidth,
        padding,
        multiline,
        animate: !prefersReduced,
        animationDuration: prefersReduced ? 0 : 650,
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              timer = window.setTimeout(() => annotation && annotation.show(), delay);
              observer.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );

      observer.observe(elRef.current);
    });

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      if (observer) observer.disconnect();
      if (annotation) annotation.remove();
    };
  }, [type, color, strokeWidth, padding, delay, multiline]);

  return html`<span ref=${elRef} className="rough-highlight-wrap">${children}</span>`;
}

/**
 * Lightweight Rough.js hand-drawn SVG border frame that adapts to its container size.
 */
export function RoughBorder({
  roughness = 1.65,
  bowing = 1.4,
  stroke = "#66140E",
  strokeWidth = 1.25,
  seed = 7,
  className = "",
}) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const draw = () => {
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const rc = rough.svg(svg);
      const node = rc.rectangle(3, 3, Math.max(10, rect.width - 6), Math.max(10, rect.height - 6), {
        roughness,
        bowing,
        stroke,
        strokeWidth,
        seed,
      });
      svg.appendChild(node);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(svg);
    return () => ro.disconnect();
  }, [roughness, bowing, stroke, strokeWidth, seed]);

  return html`<svg ref=${svgRef} className=${`rough-border-svg ${className}`} aria-hidden="true"></svg>`;
}
