import React, { useCallback, useEffect, useRef, useState } from "react";
import htm from "htm";
import Lenis from "lenis";

import { PROJECTS } from "./data/portfolioData.js?v=54";
import { LineBoilFilter } from "./components/LineBoilFilter.js?v=55";
import { SideTabs } from "./components/SideTabs.js?v=54";
import { FortuneTellerHero } from "./components/FortuneTellerHero.js?v=63";
import { PortfolioFolders } from "./components/PortfolioFolders.js?v=54";
import { CaseStudyOverlay } from "./components/CaseStudyOverlay.js?v=54";
import { ExperienceChat } from "./components/ExperienceChat.js?v=54";
import { EducationCards } from "./components/EducationCards.js?v=54";
import { HobbiesBookshelf } from "./components/HobbiesBookshelf.js?v=54";
import { TearOffFooter } from "./components/TearOffFooter.js?v=54";

const html = htm.bind(React.createElement);

export function App() {
  const lenisRef = useRef(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [activeProject, setActiveProject] = useState(null);
  const [originRect, setOriginRect] = useState(null);

  // Register GSAP plugins once + initialize Lenis synced cleanly to gsap.ticker
  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const Flip = window.Flip;

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger, ...(Flip ? [Flip] : []));
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tickerFn = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      if (gsap && ScrollTrigger) {
        lenis.on("scroll", ScrollTrigger.update);
        tickerFn = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    // Track active room for Persistent Side File-Tabs (with clean reverse back to hero)
    const sectionIds = ["hero", "portfolio", "experience", "education", "hobbies"];
    const triggers = [];
    const timer = window.setTimeout(() => {
      if (!ScrollTrigger) return;
      ScrollTrigger.refresh();
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const st = ScrollTrigger.create({
          trigger: el,
          start: id === "hero" ? "top top" : "top 48%",
          end: id === "hero" ? "bottom 25%" : "bottom 48%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
        triggers.push(st);
      });
    }, 100);

    return () => {
      window.clearTimeout(timer);
      triggers.forEach((t) => t.kill());
      if (gsap && tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Support shareable case-study hash URLs (/#project/<slug>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash || "";
      if (hash.startsWith("#project/")) {
        const slug = hash.replace("#project/", "");
        const match = PROJECTS.find((p) => p.slug === slug);
        if (match) {
          setOriginRect(null);
          setActiveProject(match);
        }
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Pause smooth scroll when case-study sheet is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }
  }, [activeProject]);

  const handleNavigate = useCallback((sectionId) => {
    if (sectionId === "hero") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -12, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleOpenProject = useCallback((project, rect) => {
    setOriginRect(rect || null);
    setActiveProject(project);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#project/${project.slug}`);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    setOriginRect(null);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  return html`
    <div className="studio-shell">
      <${LineBoilFilter} />
      <${SideTabs} activeSection=${activeSection} onNavigate=${handleNavigate} />

      <!-- Full-Bleed 100vw × 100svh Paper Fortune Teller Landing + Clean Zine Intro -->
      <${FortuneTellerHero} onNavigate=${handleNavigate} />

      <!-- Interior Rooms -->
      <main className="studio-main">
        <${PortfolioFolders} onOpenProject=${handleOpenProject} />
        <${ExperienceChat} />
        <${EducationCards} />
        <${HobbiesBookshelf} />
        <${TearOffFooter} onBackToTop=${() => handleNavigate("hero")} />
      </main>

      <${CaseStudyOverlay}
        project=${activeProject}
        originRect=${originRect}
        onClose=${handleCloseProject}
      />
    </div>
  `;
}
