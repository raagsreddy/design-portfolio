import React from "react";
import htm from "htm";
import { PILLARS } from "../data/portfolioData.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Persistent Side File-Tabs.
 * Stays cleanly hidden during the pure 100vh Paper Fortune Teller hero,
 * then slides softly into view once you unfold into the rooms below.
 */
export function SideTabs({ activeSection, onNavigate }) {
  const isHiddenOnHero = activeSection === "hero";

  return html`
    <nav
      className=${`side-tabs-rail ${isHiddenOnHero ? "is-hidden" : "is-visible"}`}
      aria-label="Portfolio sections"
      aria-hidden=${isHiddenOnHero}
    >
      <button
        type="button"
        className=${`side-tab side-tab--hub ${activeSection === "hero" ? "is-active" : ""}`}
        onClick=${() => onNavigate("hero")}
        aria-label="Back to Fortune Teller"
        title="Back to Fortune Teller"
      >
        <span className="side-tab__num">✦</span>
        <span className="side-tab__label">Fold</span>
      </button>

      ${PILLARS.map(
        (pillar) => html`
          <button
            key=${pillar.id}
            type="button"
            className=${`side-tab side-tab--${pillar.id} ${
              activeSection === pillar.id ? "is-active" : ""
            }`}
            onClick=${() => onNavigate(pillar.id)}
            aria-current=${activeSection === pillar.id ? "location" : undefined}
          >
            <span className="side-tab__num">${pillar.index}</span>
            <span className="side-tab__label">${pillar.label}</span>
          </button>
        `
      )}
    </nav>
  `;
}
