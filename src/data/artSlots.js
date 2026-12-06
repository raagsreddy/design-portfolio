/**
 * Procreate Artwork Swap-In Registry
 * Set `enabled: true` after exporting your Procreate WebP/PNG into `/public/art/`.
 * While `enabled: false`, each component renders its lightweight hand-drawn SVG/Rough.js fallback.
 */
export const ART_SLOTS = {
  fortuneTeller: {
    enabled: true,
    useProcreateFlaps: true,
    flaps: {
      tl: "./public/art/fortune-teller/flap-tl.png",
      tr: "./public/art/fortune-teller/flap-tr.png",
      bl: "./public/art/fortune-teller/flap-bl.png",
      br: "./public/art/fortune-teller/flap-br.png",
    },
    alt: "Hand-drawn Procreate paper fortune teller navigation",
  },
  zinePortrait: {
    enabled: true,
    src: "./public/art/raaga-cutout.png",
    alt: "Raaga Reddy cutout photo with hand-drawn Procreate outline",
  },
  chatSticker: {
    enabled: false,
    src: "./public/art/chat-doodle-1.webp",
    alt: "Hand-drawn studio doodle sticker",
  },
};
