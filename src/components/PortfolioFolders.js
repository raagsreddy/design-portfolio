import React, { useEffect, useRef, useState } from "react";
import htm from "htm";
import { DISCIPLINES, PROJECTS } from "../data/portfolioData.js?v=65";
import { ProjectSketch } from "./SketchIllustrations.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Stage 2 — Portfolio: Stacked Die-Cut Manila Folders ("the full offering" Figma Reference)
 * - 5 overlapping physical cardstock folders stacked front-to-back with alternating S-curve
 *   trapezoidal tabs, subtle fibrous paper texture, and realistic cast depth shadows.
 * - Hovering any folder gently slides that cardstock sheet upward out of the stack.
 * - Clicking any folder tab smoothly parts the drawer open right inside the stack to reveal
 *   tactile paper project sheets; clicking a sheet zooms it fullscreen into the Case Study view.
 */
export function PortfolioFolders({ onOpenProject }) {
  const sectionRef = useRef(null);
  const [openFolderId, setOpenFolderId] = useState(null);

  // Subtle physical stack-in entrance on scroll
  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger || !sectionRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".offering-folder", {
        y: 46,
        opacity: 0,
        duration: 0.62,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".offering-stack",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Crisp paper-slide stagger whenever a folder drawer parts open
  useEffect(() => {
    if (!openFolderId || !sectionRef.current) return;
    const gsap = window.gsap;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gsap || prefersReduced) return;

    const openEl = sectionRef.current.querySelector(`.offering-folder--${openFolderId}`);
    if (!openEl) return;
    const cards = openEl.querySelectorAll(".sheet-card");
    gsap.fromTo(
      cards,
      { y: 22, opacity: 0, rotate: -0.6 },
      {
        y: 0,
        opacity: 1,
        rotate: 0,
        duration: 0.44,
        stagger: 0.06,
        delay: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [openFolderId]);

  const getProjectsForDiscipline = (discId) => {
    if (discId === "featured") return PROJECTS.filter((p) => p.featured);
    return PROJECTS.filter((p) => p.discipline === discId);
  };

  const handleToggleFolder = (discId) => {
    setOpenFolderId((curr) => (curr === discId ? null : discId));
  };

  const handleCardClick = (project, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onOpenProject(project, rect);
  };

  return html`
    <section id="portfolio" ref=${sectionRef} className="offering-section">
      <!-- Clean Centered Header echoing "My Portfolio / View work" -->
      <header className="offering-header">
        <h2 className="offering-title boil-ink">My Portfolio</h2>
        <p className="offering-hint">
          ${openFolderId
            ? "Click any project sheet to zoom fullscreen — or click another folder tab."
            : "View work"}
        </p>
      </header>

      <!-- Overlapping Vertical Stack of Die-Cut Cardstock Folders -->
      <div className="offering-stack" role="region" aria-label="Portfolio manila folders">
        ${DISCIPLINES.map((disc, idx) => {
          const isOpen = openFolderId === disc.id;
          const folderProjects = getProjectsForDiscipline(disc.id);

          return html`
            <article
              key=${disc.id}
              className=${`offering-folder offering-folder--${disc.id} ${
                isOpen ? "is-open" : ""
              } ${disc.isDark ? "is-dark" : ""}`}
              style=${{
                "--folder-bg": disc.tone,
                "--tab-x": disc.tabPos,
                "--inset-left": disc.insetLeft,
                zIndex: idx + 1,
              }}
            >
              <!-- Die-Cut S-Curve Trapezoidal Manila Tab -->
              <div className="offering-tab-row">
                <button
                  type="button"
                  className="offering-tab-btn"
                  aria-expanded=${isOpen}
                  aria-controls=${`folder-drawer-${disc.id}`}
                  onClick=${() => handleToggleFolder(disc.id)}
                >
                  <svg
                    className="offering-tab-svg"
                    viewBox="0 0 340 78"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 78 C 24 78, 32 66, 40 38 L 46 18 C 51 6, 60 0, 74 0 L 266 0 C 280 0, 289 6, 294 18 L 300 38 C 308 66, 316 78, 340 78 Z"
                      fill="var(--folder-bg)"
                    />
                  </svg>
                  <span className="offering-tab-label">
                    ${disc.tabLines.map((line, i) => html`<span key=${i}>${line}</span>`)}
                  </span>
                </button>
              </div>

              <!-- Physical Cardstock Folder Body -->
              <div
                id=${`folder-drawer-${disc.id}`}
                className="offering-body"
                onClick=${(e) => {
                  // Clicking the exposed top strip of a collapsed folder also opens it
                  if (!isOpen && e.target === e.currentTarget) {
                    handleToggleFolder(disc.id);
                  }
                }}
              >
                <!-- Subtle tactile top-strip clickable surface when collapsed -->
                <div
                  className="offering-lip"
                  onClick=${() => !isOpen && handleToggleFolder(disc.id)}
                  aria-hidden=${isOpen}
                >
                  <span className="offering-lip__count">
                    ${folderProjects.length} ${folderProjects.length === 1 ? "file" : "files"}
                  </span>
                </div>

                <!-- Smooth Accordion Drawer Content (Reveals cleanly when folder is pulled open) -->
                <div className="offering-drawer">
                  <div className="offering-drawer__inner">
                    <div className="offering-drawer__head">
                      <div>
                        <span className="offering-drawer__label">${disc.label}</span>
                        <p className="offering-drawer__note">✎ ${disc.marginNote}</p>
                      </div>
                      <button
                        type="button"
                        className="offering-close-btn"
                        onClick=${() => setOpenFolderId(null)}
                      >
                        Close folder ↑
                      </button>
                    </div>

                    <div className="offering-grid">
                      ${folderProjects.map(
                        (project, pIdx) => html`
                          <div
                            key=${project.slug}
                            className="sheet-card"
                            tabIndex=${isOpen ? 0 : -1}
                            role="button"
                            aria-label=${`Open case study: ${project.title}`}
                            onClick=${(e) => handleCardClick(project, e)}
                            onKeyDown=${(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleCardClick(project, e);
                              }
                            }}
                          >
                            <div className="sheet-card__meta">
                              <span>${project.semester}</span>
                              <span>${project.subject}</span>
                            </div>

                            <div className="sheet-card__art">
                              <${ProjectSketch} type=${project.sketchType} />
                              <span className="sheet-card__zoom">Zoom in ↗</span>
                            </div>

                            <h3 className="sheet-card__title">${project.title}</h3>
                            <p className="sheet-card__tagline">${project.tagline}</p>

                            <div className="sheet-card__foot">
                              <span>0${pIdx + 1}</span>
                              <span>Open sheet →</span>
                            </div>
                          </div>
                        `
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })}
      </div>
    </section>
  `;
}
