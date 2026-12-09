import React, { useEffect, useRef, useState } from "react";
import htm from "htm";
import { CHAT_PROMPTS } from "../data/portfolioData.js?v=54";
import { ChatSticker } from "./SketchIllustrations.js?v=54";
import { RoughHighlight } from "./RoughPrimitives.js?v=54";

const html = htm.bind(React.createElement);

/**
 * Room 02 — Experience: Pre-Written Two-Person Text Chain ("tap a prompt to chat").
 * Lets visitors pick ready-to-send questions and watch Raaga's replies + hand-drawn doodles pop in.
 */
export function ExperienceChat() {
  const [messages, setMessages] = useState([
    {
      id: "intro-0",
      sender: "raaga",
      text: "Hey! Welcome to Experience. Tap a message below for a quick look at my journey- minus the résumé jargon.",
      marginNote: "Or click 'Read all' if you're speed-scanning!",
      sticker: null,
    },
  ]);
  const [askedIds, setAskedIds] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const feedRef = useRef(null);

  const remainingPrompts = CHAT_PROMPTS.filter((p) => !askedIds.includes(p.id));

  useEffect(() => {
    if (!feedRef.current) return;
    const last = feedRef.current.lastElementChild;
    const gsap = window.gsap;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (gsap && last && !prefersReduced) {
      gsap.fromTo(
        last,
        { y: 14, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: "back.out(1.4)" }
      );
    }
  }, [messages.length, isTyping]);

  const handleSendPrompt = (prompt) => {
    if (isTyping || askedIds.includes(prompt.id)) return;
    setAskedIds((prev) => [...prev, prompt.id]);
    setMessages((prev) => [
      ...prev,
      { id: `q-${prompt.id}`, sender: "visitor", text: prompt.question },
    ]);
    setIsTyping(true);

    window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${prompt.id}`,
          sender: "raaga",
          text: prompt.reply,
          experiences: prompt.experiences,
          skills: prompt.skills,
          marginNote: prompt.marginNote,
          sticker: prompt.sticker,
        },
      ]);
    }, 420);
  };

  const handleExpandAll = () => {
    if (isTyping) return;
    const unasked = CHAT_PROMPTS.filter((p) => !askedIds.includes(p.id));
    if (!unasked.length) return;
    const appended = unasked.flatMap((p) => [
      { id: `q-${p.id}`, sender: "visitor", text: p.question },
      {
        id: `a-${p.id}`,
        sender: "raaga",
        text: p.reply,
        experiences: p.experiences,
        skills: p.skills,
        marginNote: p.marginNote,
        sticker: p.sticker,
      },
    ]);
    setAskedIds(CHAT_PROMPTS.map((p) => p.id));
    setMessages((prev) => [...prev, ...appended]);
  };

  const handleReset = () => {
    setAskedIds([]);
    setIsTyping(false);
    setMessages([messages[0]]);
    requestAnimationFrame(() => {
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return html`
    <section id="experience" className="room-section room-experience">
      <div className="section-header">
        <div className="section-header__meta">
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="section-header__tools">
          ${askedIds.length > 0
            ? html`<button type="button" className="btn-paper btn-paper--sm" onClick=${handleReset}>
                Replay Chat ↺
              </button>`
            : null}
        </div>
      </div>

      <div className="chat-studio-layout">
        <!-- Tactile Chat Window -->
        <div className="chat-sheet">
          <div className="chat-sheet__header">
            <div className="chat-avatar boil-ink">R</div>
            <div className="chat-contact-name">Raaga</div>
          </div>

          <div ref=${feedRef} className="chat-feed" aria-live="polite">
            ${messages.map(
              (msg) => html`
                <div key=${msg.id} className=${`chat-row chat-row--${msg.sender}`}>
                  <div className=${`chat-bubble chat-bubble--${msg.sender} ${msg.experiences ? "chat-bubble--experiences" : ""}`}>
                    ${msg.experiences
                      ? html`
                          <div className="chat-experience-card">
                            ${msg.experiences.map(
                              (exp, i) => html`
                                <div key=${i} className="chat-exp-entry">
                                  <div className="chat-exp-top">
                                    <span className="chat-exp-role">${exp.role}</span>
                                    ${exp.dates ? html`<span className="chat-exp-dates">${exp.dates}</span>` : null}
                                  </div>
                                  ${exp.company ? html`<div className="chat-exp-company">${exp.company}</div>` : null}
                                  <ul className="chat-exp-bullets">
                                    ${exp.bullets.map((bullet, bi) => html`<li key=${bi}>${bullet}</li>`)}
                                  </ul>
                                </div>
                              `
                            )}
                          </div>
                        `
                      : msg.skills
                      ? html`
                          <ul className="chat-skills-list">
                            ${msg.skills.map((s, si) => html`<li key=${si}>${s}</li>`)}
                          </ul>
                        `
                      : html`<p>${msg.text}</p>`}
                    ${msg.marginNote && !msg.experiences
                      ? html`<span className="chat-bubble__note">✎ ${msg.marginNote}</span>`
                      : null}
                  </div>
                </div>
              `
            )}

            ${isTyping
              ? html`
                  <div className="chat-row chat-row--raaga">
                    <div className="chat-bubble chat-bubble--raaga chat-bubble--typing">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                `
              : null}
          </div>

          <!-- Ready-to-Send Prompt Chips -->
          ${remainingPrompts.length > 0
            ? html`
                <div className="chat-composer">
                  <div className="chat-composer__header">
                    <span className="mono-label">TAP A READY-TO-SEND TEXT:</span>
                    <button
                      type="button"
                      className="btn-read-all"
                      onClick=${handleExpandAll}
                    >
                      Read All Answers
                    </button>
                  </div>
                  <div className="chat-chips">
                    ${remainingPrompts.map(
                      (prompt) => html`
                        <button
                          key=${prompt.id}
                          type="button"
                          className="chat-chip"
                          onClick=${() => handleSendPrompt(prompt)}
                        >
                          <span>"${prompt.question}"</span>
                          <span className="chat-chip__send" aria-hidden="true">↑</span>
                        </button>
                      `
                    )}
                  </div>
                </div>
              `
            : null}

          <div className="chat-sheet__footer">
            <button type="button" className="btn-paper btn-paper--sm" onClick=${handleReset}>
              ↺ Replay Chat
            </button>
          </div>
        </div>

        <!-- Tools & Software Card -->
        <aside className="exp-quick-card">
          <h3 className="exp-tools-card__title">TOOLS  AND  SOFTWARE</h3>
          <ul className="exp-tools-list">
            <li className="exp-tool-item">Figma</li>
            <li className="exp-tool-item">Photoshop</li>
            <li className="exp-tool-item">Illustrator</li>
            <li className="exp-tool-item">Procreate</li>
            <li className="exp-tool-item">Fusion 360</li>
            <li className="exp-tool-item">SolidWorks</li>
            <li className="exp-tool-item">Adobe After Effects</li>
          </ul>
        </aside>
      </div>
    </section>
  `;
}
