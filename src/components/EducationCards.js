import React, { useRef, useState } from "react";
import htm from "htm";
import { EDUCATION_CARDS } from "../data/portfolioData.js?v=54";
import { RoughHighlight } from "./RoughPrimitives.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Room 03 — Education: Physical Index-Card / Flashcard Stack.
 * Click the top card (or Prev/Next buttons) to peel & shuffle through ruled studio study cards.
 */
export function EducationCards() {
  const [order, setOrder] = useState(EDUCATION_CARDS.map((c) => c.id));
  const [isAnimating, setIsAnimating] = useState(false);
  const topCardRef = useRef(null);

  const cycleCard = (direction = "next") => {
    if (isAnimating) return;
    const gsap = window.gsap;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!gsap || !topCardRef.current || prefersReduced) {
      setOrder((prev) =>
        direction === "next"
          ? [...prev.slice(1), prev[0]]
          : [prev[prev.length - 1], ...prev.slice(0, -1)]
      );
      return;
    }

    setIsAnimating(true);
    const xOut = direction === "next" ? 190 : -190;
    const rotOut = direction === "next" ? 9 : -9;

    gsap.to(topCardRef.current, {
      x: xOut,
      y: -18,
      rotate: rotOut,
      opacity: 0.25,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setOrder((prev) =>
          direction === "next"
            ? [...prev.slice(1), prev[0]]
            : [prev[prev.length - 1], ...prev.slice(0, -1)]
        );
        gsap.set(topCardRef.current, { x: 0, y: 0, rotate: 0, opacity: 1 });
        setIsAnimating(false);
      },
    });
  };

  const activeId = order[0];
  const activeIdx = EDUCATION_CARDS.findIndex((c) => c.id === activeId);

  return html`
    <section id="education" className="room-section room-education">
      <div className="section-header section-header--edu">
        <span className="mono-label">03 / EDUCATION — INDEX-CARD STACK</span>
        <div className="section-header-row">
          <h2 className="section-title">Education</h2>
          <p className="section-lead">Tap on the cards!</p>
        </div>
      </div>

      <div className="flashcard-stage">
        <div className="flashcard-deck">
          ${order.map((cardId, stackPosition) => {
            const card = EDUCATION_CARDS.find((c) => c.id === cardId);
            const isTop = stackPosition === 0;
            // Subtle organic physical stack fan for 3 cards
            const offsets = [
              { x: 0, y: 0, r: -0.8, s: 1 },
              { x: 8, y: 12, r: 1.6, s: 0.985 },
              { x: -8, y: 22, r: -1.8, s: 0.97 },
            ];
            const pose = offsets[stackPosition] || offsets[offsets.length - 1];

            return html`
              <article
                key=${card.id}
                ref=${isTop ? topCardRef : null}
                className=${`index-card ${isTop ? "is-top" : ""}`}
                style=${{
                  zIndex: order.length - stackPosition,
                  transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.r}deg) scale(${pose.s})`,
                }}
                onClick=${() => isTop && cycleCard("next")}
                role=${isTop ? "button" : undefined}
                tabIndex=${isTop ? 0 : -1}
                aria-label=${isTop ? `${card.title} — click to flip to next card` : undefined}
                onKeyDown=${(e) => {
                  if (isTop && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    cycleCard("next");
                  }
                }}
              >
                <div className="index-card__ruled-header">
                  <span className="mono-chip mono-chip--tiny">${card.index}</span>
                  <span className="index-card__era">${card.era}</span>
                </div>

                <div className="index-card__body">
                  <h3 className="index-card__title">${card.title}</h3>
                  ${card.subtitle ? html`<p className="index-card__sub">${card.subtitle}</p>` : null}

                  ${card.highlights && card.highlights.length > 0
                    ? html`
                        <ul className="index-card__list">
                          ${card.highlights.map((item, idx) => {
                            const parts = item.split(" · ");
                            if (parts.length > 1) {
                              return html`
                                <li key=${idx}>
                                  <strong>${parts[0]}</strong>
                                  <span> · ${parts.slice(1).join(" · ")}</span>
                                </li>
                              `;
                            }
                            return html`<li key=${idx}>${item}</li>`;
                          })}
                        </ul>
                      `
                    : null}
                </div>

                <div className="index-card__footer">
                  ${card.doodleNote
                    ? html`<span className="hand-note">✎ ${card.doodleNote}</span>`
                    : html`<span></span>`}
                  ${isTop
                    ? html`<span className="index-card__cue">Tap card to flip →</span>`
                    : null}
                </div>
              </article>
            `;
          })}
        </div>

        <!-- Deck Controls + Card Jump Dots -->
        <div className="flashcard-controls">
          <button
            type="button"
            className="btn-paper"
            onClick=${() => cycleCard("prev")}
            aria-label="Previous education card"
          >
            ← Prev Card
          </button>

          <div className="flashcard-dots" aria-label="Card progress">
            ${EDUCATION_CARDS.map(
              (c, idx) => html`
                <span
                  key=${c.id}
                  className=${`flashcard-dot ${idx === activeIdx ? "is-active" : ""}`}
                ></span>
              `
            )}
          </div>

          <button
            type="button"
            className="btn-paper btn-paper--ink"
            onClick=${() => cycleCard("next")}
            aria-label="Next education card"
          >
            Flip Next →
          </button>
        </div>
      </div>
    </section>
  `;
}
