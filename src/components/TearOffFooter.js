import React, { useState } from "react";
import htm from "htm";
import { TEAR_OFF_STRIPS } from "../data/portfolioData.js?v=73";

const html = htm.bind(React.createElement);

/**
 * Footer — "Take What You Need" Tear-Off Paper Flyer.
 * Hovering curls the perforated vertical paper strip; clicking triggers a playful tear-off snap.
 */
export function TearOffFooter({ onBackToTop }) {
  const [tornIds, setTornIds] = useState([]);
  const [toast, setToast] = useState("");

  const handleTear = (strip) => {
    if (!tornIds.includes(strip.id)) {
      setTornIds((prev) => [...prev, strip.id]);
    }

    if (strip.actionType === "copy" && navigator.clipboard) {
      navigator.clipboard.writeText(strip.value).catch(() => {});
    }

    setToast(strip.toastText);
    window.setTimeout(() => setToast(""), 3200);
  };

  const handleResetStrips = () => {
    setTornIds([]);
    setToast("Fresh flyer pinned back up!");
    window.setTimeout(() => setToast(""), 2000);
  };

  return html`
    <footer id="contact" className="room-section room-footer">
      <div className="tear-flyer">
        <div className="tear-flyer__poster">
          <h2 className="tear-flyer__headline">
            Take what<br />you need
          </h2>
          <p className="tear-flyer__sub">
            Resume, contact details and a few other places to find me. Select below.
          </p>

          ${toast
            ? html`<div className="tear-toast" role="status">✦ ${toast}</div>`
            : html`<p className="tear-flyer__hint">
                ↓ Hover to curl a strip, click to tear it off
              </p>`}
        </div>

        <!-- Perforated Tear-Off Strips -->
        <div className="tear-strips-row">
          ${TEAR_OFF_STRIPS.map((strip) => {
            const isTorn = tornIds.includes(strip.id);
            return html`
              <div key=${strip.id} className=${`tear-slot ${isTorn ? "is-torn" : ""}`}>
                <div className="tear-stub" aria-hidden="true">
                  <span>TAKEN ✓</span>
                </div>
                ${strip.actionType === "link" && strip.href
                  ? html`
                      <a
                        href=${strip.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className=${`tear-strip ${strip.isDark ? "is-dark" : ""}`}
                        style=${{ "--strip-bg": strip.tone, textDecoration: "none" }}
                        onClick=${() => handleTear(strip)}
                        aria-label=${strip.label}
                      >
                        <span className="tear-strip__label">${strip.label}</span>
                      </a>
                    `
                  : html`
                      <button
                        type="button"
                        className=${`tear-strip ${strip.isDark ? "is-dark" : ""}`}
                        style=${{ "--strip-bg": strip.tone }}
                        onClick=${() => handleTear(strip)}
                        aria-label=${strip.label}
                      >
                        <span className="tear-strip__label">${strip.label}</span>
                      </button>
                    `}
              </div>
            `;
          })}
        </div>
      </div>

      <div className="footer-colophon">
        <div className="footer-colophon__right">
          ${tornIds.length > 0
            ? html`<button type="button" className="footer-btn" onClick=${handleResetStrips}>
                Restore Flyer Tabs ↺
              </button>`
            : null}
          <button type="button" className="footer-btn footer-btn--primary" onClick=${onBackToTop}>
            Back to Fortune Teller ↑
          </button>
        </div>
      </div>
    </footer>
  `;
}
