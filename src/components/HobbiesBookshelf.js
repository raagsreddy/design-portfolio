import React, { useEffect, useRef, useState } from "react";
import htm from "htm";
import { BOOKSHELF_ITEMS } from "../data/portfolioData.js?v=54";
import { RoughHighlight } from "./RoughPrimitives.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Room 04 — Hobbies & About Me: Interactive Bookshelf ("The Personal Curation").
 * - Horizontal row of varied-height tactile book spines.
 * - Clicking pulls out a book:
 *   - Left page: Just the hobby title in big font (secondary font).
 *   - Right page: Description narrative (primary font).
 */
export function HobbiesBookshelf() {
  const [openSlug, setOpenSlug] = useState(BOOKSHELF_ITEMS[0].slug);
  const spreadRef = useRef(null);

  const openBook = BOOKSHELF_ITEMS.find((b) => b.slug === openSlug) || BOOKSHELF_ITEMS[0];

  useEffect(() => {
    const gsap = window.gsap;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gsap || !spreadRef.current || prefersReduced) return;

    gsap.fromTo(
      spreadRef.current,
      { y: 14, opacity: 0.4, rotateX: 8 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.42, ease: "power3.out", clearProps: "transform" }
    );
  }, [openSlug]);

  return html`
    <section id="hobbies" className="room-section room-hobbies">
      <div className="section-header section-header--level">
        <span className="mono-label">04 / HOBBIES & ABOUT ME — THE PERSONAL CURATION</span>
        <div className="section-header-row">
          <h2 className="section-title">Hobbies</h2>
          <p className="section-lead">Select a title</p>
        </div>
      </div>

      <!-- Horizontal Bookshelf Spine Row -->
      <div className="bookshelf-wrap">
        <div className="bookshelf-track" role="tablist" aria-label="Hobbies and About Me books">
          ${BOOKSHELF_ITEMS.map((book) => {
            const isOpen = book.slug === openSlug;
            return html`
              <button
                key=${book.slug}
                type="button"
                role="tab"
                aria-selected=${isOpen}
                className=${`book-spine ${isOpen ? "is-pulled" : ""} ${book.isDark ? "is-dark" : ""}`}
                style=${{
                  "--book-h": `${book.height}px`,
                  "--book-w": `${book.width}px`,
                  "--book-bg": book.tone,
                }}
                onClick=${() => setOpenSlug(book.slug)}
              >
                <span className="book-spine__band book-spine__band--top" aria-hidden="true"></span>
                <span className="book-spine__num">${book.spineTag}</span>
                <span className="book-spine__title">${book.spineTitle}</span>
                <span className="book-spine__band book-spine__band--bottom" aria-hidden="true"></span>
              </button>
            `;
          })}
        </div>
        <div className="bookshelf-ledge" aria-hidden="true">
          <span className="bookshelf-ledge__grain"></span>
        </div>
      </div>

      <!-- Open Two-Page Illustrated Book Spread -->
      <article ref=${spreadRef} className="book-spread" role="tabpanel">
        <!-- Left Page: Just the Hobby in Big Font -->
        <div className="book-spread__page book-spread__page--left">
          <h3 className="book-spread__title">${openBook.spreadTitle}</h3>
        </div>

        <div className="book-spread__gutter" aria-hidden="true"></div>

        <!-- Right Page: Descriptions in Primary Font -->
        <div className="book-spread__page book-spread__page--right">
          <div className="book-spread__top">
            <span className="mono-label">DESCRIPTION</span>
          </div>
          ${(openBook.paragraphs || [openBook.leftBody || openBook.description]).filter(Boolean).map(
            (para, idx) => html`
              <p key=${idx} className="book-spread__body">${para}</p>
            `
          )}
        </div>
      </article>
    </section>
  `;
}
