import React from "react";
import htm from "htm";

const html = htm.bind(React.createElement);

/**
 * Bespoke hand-drawn ink SVG illustrations for project cards (Procreate placeholder style).
 * Each sketch stays lightweight (~0.4KB) and gets subtle stop-motion wobble on hover.
 */
export function ProjectSketch({ type = "product" }) {
  switch (type) {
    case "vehicle":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <path d="M36 138 Q160 144 286 136" stroke="#66140E" strokeWidth="1.4" strokeDasharray="5 5" opacity="0.45" />
          <path d="M64 122 C74 86, 114 64, 174 64 C216 64, 248 84, 260 112 L264 124 L58 124 Z" stroke="#66140E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="#F4D4A6" />
          <path d="M108 106 C118 82, 146 74, 186 76 C206 77, 224 88, 232 104 Z" stroke="#66140E" strokeWidth="1.7" fill="#B1A56B" />
          <circle cx="104" cy="128" r="21" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" />
          <circle cx="104" cy="128" r="8" stroke="#8C0610" strokeWidth="1.8" />
          <circle cx="222" cy="128" r="21" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" />
          <circle cx="222" cy="128" r="8" stroke="#8C0610" strokeWidth="1.8" />
          <path d="M248 96 L264 94" stroke="#B1A56B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M34 92 L58 92 M24 104 L48 104" stroke="#8C0610" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        </svg>
      `;
    case "ui":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <rect x="74" y="24" width="102" height="146" rx="14" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" transform="rotate(-3 125 97)" />
          <rect x="148" y="34" width="102" height="136" rx="14" fill="#B1A56B" stroke="#66140E" strokeWidth="2.2" transform="rotate(3 199 102)" />
          <line x1="92" y1="54" x2="152" y2="51" stroke="#66140E" strokeWidth="2" strokeLinecap="round" />
          <rect x="92" y="68" width="62" height="36" rx="6" stroke="#66140E" strokeWidth="1.6" fill="#B36C60" opacity="0.45" />
          <circle cx="182" cy="76" r="16" stroke="#8C0610" strokeWidth="1.9" fill="#F4D4A6" />
          <path d="M176 76 L181 81 L190 71" stroke="#8C0610" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="168" y1="114" x2="230" y2="118" stroke="#66140E" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="168" y1="128" x2="214" y2="131" stroke="#66140E" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        </svg>
      `;
    case "ai":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <rect x="52" y="34" width="216" height="122" rx="12" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.1" />
          <path d="M106 72 L114 54 L122 72 L140 80 L122 88 L114 106 L106 88 L88 80 Z" fill="#B1A56B" stroke="#66140E" strokeWidth="1.9" />
          <path d="M156 76 Q188 64 218 82 Q232 92 224 114 Q212 132 178 126" stroke="#66140E" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
          <circle cx="176" cy="126" r="6" fill="#8C0610" />
          <line x1="76" y1="132" x2="144" y2="132" stroke="#66140E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      `;
    case "mech":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <rect x="86" y="54" width="148" height="94" rx="16" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" />
          <circle cx="136" cy="101" r="24" fill="#B1A56B" stroke="#66140E" strokeWidth="2" />
          <circle cx="136" cy="101" r="8" fill="#8C0610" />
          <rect x="180" y="76" width="34" height="50" rx="8" fill="#F4D4A6" stroke="#66140E" strokeWidth="1.8" />
          <circle cx="197" cy="92" r="5" fill="#B36C60" />
          <path d="M160 54 L160 32 M146 36 Q160 22 174 36" stroke="#8C0610" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      `;
    case "game":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <rect x="64" y="42" width="76" height="106" rx="8" fill="#F4D4A6" stroke="#66140E" strokeWidth="2" transform="rotate(-10 102 95)" />
          <rect x="126" y="36" width="76" height="106" rx="8" fill="#B36C60" stroke="#66140E" strokeWidth="2" transform="rotate(4 164 89)" />
          <rect x="184" y="54" width="66" height="66" rx="12" fill="#B1A56B" stroke="#66140E" strokeWidth="2.1" transform="rotate(11 217 87)" />
          <circle cx="204" cy="76" r="4" fill="#66140E" />
          <circle cx="226" cy="98" r="4" fill="#66140E" />
          <circle cx="215" cy="87" r="4" fill="#8C0610" />
          <path d="M150 74 L174 74 L162 98 Z" stroke="#8C0610" strokeWidth="1.9" fill="#F4D4A6" />
        </svg>
      `;
    case "ceramics":
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <path d="M98 148 C82 114, 88 76, 108 54 L148 54 C168 76, 174 114, 158 148 Z" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="128" cy="54" rx="20" ry="6" fill="#B1A56B" stroke="#66140E" strokeWidth="1.9" />
          <path d="M188 148 C176 126, 178 100, 194 88 L228 88 C244 100, 246 126, 234 148 Z" fill="#B36C60" stroke="#66140E" strokeWidth="2.1" />
          <path d="M92 110 Q128 122 164 108" stroke="#8C0610" strokeWidth="1.6" strokeDasharray="4 4" />
        </svg>
      `;
    default:
      return html`
        <svg viewBox="0 0 320 190" fill="none" className="project-sketch-svg">
          <rect x="68" y="38" width="184" height="114" rx="8" fill="#F4D4A6" stroke="#66140E" strokeWidth="2" />
          <path d="M68 64 L252 64" stroke="#66140E" strokeWidth="1.6" />
          <circle cx="118" cy="108" r="22" fill="#B1A56B" stroke="#66140E" strokeWidth="1.8" />
          <rect x="158" y="88" width="66" height="40" rx="5" stroke="#8C0610" strokeWidth="1.8" fill="#B36C60" opacity="0.35" />
          <path d="M92 152 L228 152" stroke="#66140E" strokeWidth="1.4" strokeDasharray="5 5" />
        </svg>
      `;
  }
}

/**
 * Tiny Procreate-style reaction sticker doodles for the Experience Text Chain.
 */
export function ChatSticker({ kind = "sketchbook" }) {
  if (kind === "cookie") {
    return html`
      <svg viewBox="0 0 64 64" fill="none" className="chat-sticker-svg boil-ink" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.2" />
        <circle cx="23" cy="24" r="3" fill="#8C0610" />
        <circle cx="39" cy="22" r="2.6" fill="#66140E" />
        <circle cx="34" cy="36" r="3.2" fill="#8C0610" />
        <circle cx="22" cy="40" r="2.4" fill="#66140E" />
        <circle cx="44" cy="38" r="2.5" fill="#8C0610" />
      </svg>
    `;
  }
  if (kind === "calipers") {
    return html`
      <svg viewBox="0 0 64 64" fill="none" className="chat-sticker-svg boil-ink" aria-hidden="true">
        <path d="M12 22 L52 22 M18 14 L18 46 L26 38 M40 14 L40 46 L32 38" stroke="#66140E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="29" cy="22" r="3" fill="#8C0610" />
      </svg>
    `;
  }
  if (kind === "pencil") {
    return html`
      <svg viewBox="0 0 64 64" fill="none" className="chat-sticker-svg boil-ink" aria-hidden="true">
        <path d="M16 48 L22 30 L42 10 L52 20 L32 40 Z" fill="#B1A56B" stroke="#66140E" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M37 15 L47 25 M16 48 L24 44" stroke="#8C0610" strokeWidth="2" />
      </svg>
    `;
  }
  return html`
    <svg viewBox="0 0 64 64" fill="none" className="chat-sticker-svg boil-ink" aria-hidden="true">
      <rect x="14" y="12" width="36" height="40" rx="4" fill="#F4D4A6" stroke="#66140E" strokeWidth="2.1" />
      <path d="M22 24 L42 24 M22 33 L38 33 M22 42 L34 42" stroke="#66140E" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="14" cy="22" r="2.5" fill="#8C0610" />
      <circle cx="14" cy="32" r="2.5" fill="#8C0610" />
      <circle cx="14" cy="42" r="2.5" fill="#8C0610" />
    </svg>
  `;
}
