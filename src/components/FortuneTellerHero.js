import React, { useEffect, useRef, useState } from "react";
import htm from "htm";
import { PILLARS } from "../data/portfolioData.js?v=54";

const html = htm.bind(React.createElement);

const FLAP_DEFS = {
  portfolio: {
    id: "portfolio",
    num: "01",
    label: "Portfolio",
    color: "#F4D4A6",
    img: "./public/art/fortune-teller/flap-tl.png?v=40",
    poly: "250,230 100,290 90,320 110,380 140,440 180,500 220,560 260,606 380,560 482,504 460,430 450,370 435,310 400,250 350,224",
    scrubClass: "origami-petal-scrub--tl",
    dirClass: "origami-petal--tl",
    vector: { x: -16, y: -16, rotate: -2.5, scale: 1.05 },
    ariaLabel: "Open Portfolio — stacked work folders",
  },
  experience: {
    id: "experience",
    num: "02",
    label: "Experience",
    color: "#8C0610",
    img: "./public/art/fortune-teller/flap-tr.png?v=40",
    poly: "630,50 510,130 440,210 428,240 440,300 470,380 495,460 520,520 700,440 768,360 760,280 735,190 710,110 680,42",
    scrubClass: "origami-petal-scrub--tr",
    dirClass: "origami-petal--tr",
    vector: { x: 16, y: -16, rotate: 2.5, scale: 1.05 },
    ariaLabel: "Open Experience — interactive text chain",
  },
  education: {
    id: "education",
    num: "03",
    label: "Education",
    color: "#66140E",
    img: "./public/art/fortune-teller/flap-bl.png?v=40",
    poly: "468,536 340,580 274,612 285,690 305,770 320,850 350,940 366,962 430,920 530,840 614,732 590,670 540,590",
    scrubClass: "origami-petal-scrub--bl",
    dirClass: "origami-petal--bl",
    vector: { x: -16, y: 16, rotate: 2.5, scale: 1.05 },
    ariaLabel: "Open Education — index card stack",
  },
  hobbies: {
    id: "hobbies",
    num: "04",
    label: "Hobbies",
    color: "#F4D4A6",
    img: "./public/art/fortune-teller/flap-br.png?v=40",
    poly: "772,418 640,470 520,530 512,545 540,610 575,670 620,725 740,772 880,760 942,710 910,630 875,565 840,505 800,450",
    scrubClass: "origami-petal-scrub--br",
    dirClass: "origami-petal--br",
    vector: { x: 16, y: 16, rotate: -2.5, scale: 1.05 },
    ariaLabel: "Open Hobbies and About Me — interactive bookshelf",
  },
};

/**
 * Stage 1 — Full-Screen Paper Fortune Teller Landing Page
 * Directly powered by Raaga's 4 hand-drawn Procreate PNG layers:
 *  - flap-tl.png (01 Portfolio)
 *  - flap-tr.png (02 Experience)
 *  - flap-bl.png (03 Education)
 *  - flap-br.png (04 Hobbies)
 *
 * Tactile Paper Mechanics:
 *  - Hand-drawn paper shapes naturally overlap at central creases.
 *  - Realistic Edge Drop-Shadows: each flap casts a soft paper drop-shadow along its exact hand-drawn contours onto neighbor flaps.
 *  - Chosen / Hover State: lifts out, scales up, tilts outward, and deepens shadow so it visibly "stands out" above the stack.
 *  - Click / Navigate: crisp tactile paper pop feedback and direct smooth scroll to the chosen room.
 */
export function FortuneTellerHero({ onNavigate }) {
  const runwayRef = useRef(null);
  const chatterRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [flapOrder, setFlapOrder] = useState(["education", "hobbies", "experience", "portfolio"]);

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger || !runwayRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // Layer A: Clean arrival on dedicated entrance wrappers
      gsap.from(".ft-entrance-item", {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".origami-entrance-wrap", {
        scale: 0.9,
        opacity: 0,
        duration: 0.78,
        delay: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Layer B: Full-screen flap peel-open scrubbed directly to scroll position (0 <-> 1)
      const scrubTl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: runwayRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      scrubTl
        .fromTo(".ft-headline-scrub", { y: 0, opacity: 1 }, { y: -42, opacity: 0, duration: 0.32 }, 0)
        .fromTo(".ft-chrome-scrub", { opacity: 1 }, { opacity: 0, duration: 0.24 }, 0)
        .fromTo(".origami-stage-tilt", { scale: 1 }, { scale: 1.76, duration: 0.94 }, 0.03)
        .fromTo(
          ".origami-petal-scrub--tl",
          { x: 0, y: 0, rotate: 0, opacity: 1 },
          { x: -380, y: -360, rotate: -22, opacity: 0, duration: 0.88 },
          0.07
        )
        .fromTo(
          ".origami-petal-scrub--tr",
          { x: 0, y: 0, rotate: 0, opacity: 1 },
          { x: 380, y: -360, rotate: 22, opacity: 0, duration: 0.88 },
          0.07
        )
        .fromTo(
          ".origami-petal-scrub--bl",
          { x: 0, y: 0, rotate: 0, opacity: 1 },
          { x: -380, y: 360, rotate: 22, opacity: 0, duration: 0.88 },
          0.07
        )
        .fromTo(
          ".origami-petal-scrub--br",
          { x: 0, y: 0, rotate: 0, opacity: 1 },
          { x: 380, y: 360, rotate: -22, opacity: 0, duration: 0.88 },
          0.07
        )
        .fromTo(".ft-reveal-veil", { opacity: 0 }, { opacity: 1, duration: 0.38 }, 0.58);
    }, runwayRef);

    return () => ctx.revert();
  }, []);

  // Hover: lifts & tilts the chosen flap so it visibly stands out above the others
  const handlePetalEnter = (id) => {
    setHoveredId(id);
    // Bring hovered flap to top of DOM order so its shadow falls over others
    setFlapOrder((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((x) => x !== id), id];
    });

    const gsap = window.gsap;
    if (!gsap || !chatterRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Reset other flaps smoothly
    Object.keys(FLAP_DEFS).forEach((otherId) => {
      if (otherId !== id) {
        const otherEl = chatterRef.current.querySelector(`.origami-petal--${otherId}`);
        if (otherEl) {
          gsap.to(otherEl, { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" });
        }
      }
    });

    // Animate chosen flap outward and slightly elevated
    const def = FLAP_DEFS[id];
    const el = chatterRef.current.querySelector(`.origami-petal--${id}`);
    if (el && def) {
      gsap.to(el, {
        x: def.vector.x,
        y: def.vector.y,
        rotate: def.vector.rotate,
        scale: def.vector.scale,
        duration: 0.28,
        ease: "back.out(1.5)",
        overwrite: "auto",
      });
    }
  };

  const handlePetalLeave = (id) => {
    setHoveredId((curr) => (curr === id ? null : curr));
    const gsap = window.gsap;
    if (!gsap || !chatterRef.current) return;
    const el = chatterRef.current.querySelector(`.origami-petal--${id}`);
    if (el) {
      gsap.to(el, {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  // Click: Tactile Paper Pop & Direct Navigation
  const handlePetalClick = (pillarId) => {
    setHoveredId(pillarId);
    setFlapOrder((prev) => [...prev.filter((x) => x !== pillarId), pillarId]);

    const gsap = window.gsap;
    const el = chatterRef.current?.querySelector(`.origami-petal--${pillarId}`);

    if (gsap && el) {
      gsap.timeline({
        onComplete: () => {
          onNavigate(pillarId);
        },
      })
      .to(el, { scale: 1.08, duration: 0.12, ease: "power2.out" })
      .to(el, { scale: 1.02, duration: 0.12, ease: "power2.inOut" });
    } else {
      onNavigate(pillarId);
    }
  };

  const hoveredPillar = PILLARS.find((p) => p.id === hoveredId);

  return html`
    <div className="landing-wrapper">
      <!-- ================================================================
           NATIVE STICKY RUNWAY (178svh) -> 100VW × 100SVH FULL-SCREEN STAGE
           ================================================================ -->
      <div id="hero" ref=${runwayRef} className="ft-scroll-runway">
        <section className="ft-fullscreen-stage" aria-label="Interactive Paper Fortune Teller">
          <!-- Soft Off-White Veil that parts cleanly into the portfolio world -->
          <div className="ft-reveal-veil" aria-hidden="true"></div>

          <!-- Whisper-Quiet Top Signature Bar -->
          <header className="ft-topbar ft-chrome-scrub ft-entrance-item">
            <span className="ft-signature">RAAGA VIJAY KUMAR REDDY</span>
            <span className="ft-signature-role">Industrial Design Portfolio</span>
          </header>

          <!-- Compact, Bold Display Headline -->
          <div className="ft-headline-scrub">
            <div className="ft-hero-headline ft-entrance-item">
              <h1 className="ft-headline-display">A jack of all trades is a master of none...</h1>
              <p
                className=${`ft-headline-whisper ${hoveredPillar ? "is-hovered" : ""}`}
                style=${hoveredId && FLAP_DEFS[hoveredId] ? { color: FLAP_DEFS[hoveredId].color } : undefined}
                aria-live="polite"
              >
                ${hoveredPillar
                  ? hoveredPillar.label
                  : "Tap a paper pocket, or scroll to unfold"}
              </p>
            </div>
          </div>

          <!-- RAAGA'S HAND-DRAWN PROCREATE ORIGAMI FORTUNE TELLER -->
          <div className="origami-canvas">
            <div className="origami-entrance-wrap">
              <div className="origami-stage-tilt">
                <svg
                  className="origami-svg"
                  viewBox="40 10 940 980"
                  role="group"
                  aria-label="Hand-drawn paper fortune teller with four sections: Portfolio, Experience, Education, and Hobbies"
                >
                  <g ref=${chatterRef} className="origami-chatter-rig">
                    ${flapOrder.map((id) => {
                      const def = FLAP_DEFS[id];
                      const isChosen = hoveredId === id;
                      return html`
                        <g key=${id} className=${`origami-petal-scrub ${def.scrubClass}`}>
                          <g
                            className=${`origami-petal origami-petal--${id} ${def.dirClass} ${
                              isChosen ? "is-chosen" : ""
                            }`}
                            tabIndex="0"
                            role="button"
                            aria-label=${def.ariaLabel}
                            onMouseEnter=${() => handlePetalEnter(id)}
                            onMouseLeave=${() => handlePetalLeave(id)}
                            onFocus=${() => handlePetalEnter(id)}
                            onBlur=${() => handlePetalLeave(id)}
                            onClick=${() => handlePetalClick(id)}
                            onKeyDown=${(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handlePetalClick(id);
                              }
                            }}
                          >
                            <!-- Procreate Hand-Drawn PNG Layer -->
                            <image
                              href=${def.img}
                              x="0"
                              y="0"
                              width="1024"
                              height="1024"
                              preserveAspectRatio="none"
                              className="procreate-flap-img"
                              style=${{ pointerEvents: "none" }}
                            />

                            <!-- Interactive Hit-Area Polygon covering the full flap paper -->
                            <polygon
                              points=${def.poly}
                              className="petal-hit-target"
                              fill="rgba(255, 255, 255, 0.001)"
                              style=${{ cursor: "pointer", pointerEvents: "all" }}
                            />
                          </g>
                        </g>
                      `;
                    })}

                  </g>
                </svg>
              </div>
            </div>
          </div>

          <!-- Subtle Bottom Scroll Cue -->
          <button
            type="button"
            className="ft-bottom-cue ft-chrome-scrub ft-entrance-item"
            onClick=${() => handlePetalClick("portfolio")}
          >
            <span>scroll to unfold</span>
            <span className="ft-bottom-cue__arrow" aria-hidden="true">↓</span>
          </button>
        </section>
      </div>

      <!-- ================================================================
           CLEAN ZINE CUTOUT INTRO STRIP
           ================================================================ -->
      <section className="zine-welcome-strip" aria-label="Introduction">
        <div className="zine-welcome-inner">
          <div className="zine-welcome-copy">
            <span className="zine-welcome-kicker">Industrial Designer</span>
            <h2 className="zine-welcome-script boil-ink">Portfolio</h2>
            <p className="zine-welcome-saying">
              "...but oftentimes better than a master of one."
            </p>
            <p className="zine-welcome-bio">
              Hi, I'm <strong>Raaga</strong>! I'm a product designer who likes making things,
              exploring ideas, and seeing where they go. I work across physical and digital design,
              with an interest in materials, form, functionality, and the little details that make a
              difference.
            </p>
          </div>

          <div className="zine-welcome-cutout">
            <img
              src="./public/art/raaga-cutout.png"
              alt="Raaga Reddy cutout portrait with hand-drawn Procreate outline"
              className="zine-cutout-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  `;
}
