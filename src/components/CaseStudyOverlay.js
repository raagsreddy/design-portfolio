import React, { useEffect, useRef, useState } from "react";
import htm from "htm";
import { ProjectSketch } from "./SketchIllustrations.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Fullscreen Zoomed Case-Study Sheet ("Graphically comes closer and fills the screen with that work").
 * Expands from the clicked project card's exact viewport rect using GSAP FLIP math.
 */
export function CaseStudyOverlay({ project, originRect, onClose }) {
  const backdropRef = useRef(null);
  const sheetRef = useRef(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!project || !sheetRef.current) return;

    const gsap = window.gsap;
    const sheet = sheetRef.current;
    const backdrop = backdropRef.current;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (gsap && !prefersReduced) {
      const targetRect = sheet.getBoundingClientRect();
      if (originRect) {
        const dx = originRect.left + originRect.width / 2 - (targetRect.left + targetRect.width / 2);
        const dy = originRect.top + originRect.height / 2 - (targetRect.top + targetRect.height / 2);
        const sx = Math.max(0.28, originRect.width / targetRect.width);
        const sy = Math.max(0.22, originRect.height / targetRect.height);

        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
        gsap.fromTo(
          sheet,
          { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.6, borderRadius: 16 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            borderRadius: 12,
            duration: 0.58,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo(
          sheet,
          { y: 36, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }
        );
      }
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project]);

  const handleClose = () => {
    const gsap = window.gsap;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (gsap && sheetRef.current && backdropRef.current && !prefersReduced) {
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, ease: "power2.in" });
      gsap.to(sheetRef.current, {
        scale: 0.93,
        y: 20,
        opacity: 0,
        duration: 0.26,
        ease: "power2.in",
        onComplete: onClose,
      });
    } else {
      onClose();
    }
  };

  const handleCopyShareLink = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  if (!project) return null;

  return html`
    <div
      className="case-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-overlay-title"
      data-lenis-prevent
    >
      <div ref=${backdropRef} className="case-overlay__backdrop" onClick=${handleClose}></div>

      <article ref=${sheetRef} className="case-sheet" data-lenis-prevent>
        <!-- Top Sticky Case-Study Bar -->
        <header className="case-sheet__bar">
          <div className="case-sheet__crumbs">
            <span className="mono-chip mono-chip--tiny">${project.semester}</span>
            <span className="mono-chip mono-chip--tiny">${project.subject}</span>
            <span className="mono-chip mono-chip--tiny">${project.duration}</span>
          </div>

          <div className="case-sheet__actions">
            <button type="button" className="btn-paper btn-paper--sm" onClick=${handleCopyShareLink}>
              ${copiedUrl ? "Link Copied ✓" : "Copy Share URL"}
            </button>
            <button
              type="button"
              className="btn-paper btn-paper--ink btn-paper--sm"
              onClick=${handleClose}
            >
              Close Sheet ✕
            </button>
          </div>
        </header>

        <!-- Scrollable Case-Study Story -->
        <div className="case-sheet__scroll">
          <div className="case-sheet__hero">
            <p className="hand-note">↳ ${project.role}</p>
            <h2 id="case-overlay-title" className="case-sheet__title">${project.title}</h2>
            <p className="case-sheet__tagline">${project.tagline}</p>

            <div className="case-sheet__cover">
              <${ProjectSketch} type=${project.sketchType} />
              <span className="case-sheet__slot-note">
                HERO ART / PHOTO SLOT — Drop final case cover into public/art/projects/${project.slug}.webp
              </span>
            </div>
          </div>

          <!-- Metadata & External Deck Links -->
          <div className="case-sheet__meta-grid">
            <div className="case-meta-box">
              <span className="mono-label">TOOLS & CRAFT</span>
              <div className="case-tools-list">
                ${project.tools.map((t) => html`<span key=${t} className="tool-pill">${t}</span>`)}
              </div>
            </div>

            <div className="case-meta-box">
              <span className="mono-label">ATTACHED FILES & DECKS</span>
              <div className="case-links-list">
                ${project.externalLinks.map(
                  (link) => html`
                    <a
                      key=${link.label}
                      href=${link.href}
                      className="btn-paper btn-paper--sm"
                      onClick=${(e) => {
                        if (link.href.startsWith("#")) e.preventDefault();
                      }}
                    >
                      ${link.kind === "pdf" ? "📄" : "✦"} ${link.label}
                    </a>
                  `
                )}
              </div>
            </div>
          </div>

          <!-- Narrative Blocks: Overview -> Problem -> Process -> Outcome -->
          <div className="case-sheet__story">
            <div className="story-block">
              <span className="mono-label">01 / OVERVIEW</span>
              <p>${project.overview}</p>
            </div>

            <div className="story-block">
              <span className="mono-label">02 / THE PROBLEM</span>
              <p>${project.problem}</p>
            </div>

            <div className="story-block">
              <span className="mono-label">03 / PROCESS & ITERATION</span>
              <ol className="process-steps">
                ${project.process.map((step, idx) => html`<li key=${idx}>${step}</li>`)}
              </ol>
            </div>

            <div className="story-block story-block--highlight">
              <span className="mono-label">04 / OUTCOME</span>
              <p>${project.outcome}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
}
