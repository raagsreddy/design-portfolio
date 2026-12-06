import React from "react";
import { createRoot } from "react-dom/client";
import htm from "htm";
import { App } from "./App.js?v=63";

// Register GSAP plugins synchronously BEFORE React mounts any child ScrollTrigger effects
if (window.gsap) {
  const plugins = [window.ScrollTrigger, window.Flip].filter(Boolean);
  if (plugins.length) {
    window.gsap.registerPlugin(...plugins);
  }
}

const html = htm.bind(React.createElement);

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(html`<${App} />`);
}
