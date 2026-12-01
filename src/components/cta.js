import { ctaEntries } from "../data/cta.js";
import { escapeHtml as e } from "../lib/html.js";

const copy = (en, de) =>
  `<span data-copy-en="${e(en)}" data-copy-de="${e(de)}">${e(en)}</span>`;

export function ctaAtlas({ root = "./", ids, id = "cta-atlas" } = {}) {
  const entries = ids
    ? ctaEntries.filter((entry) => ids.includes(entry.id))
    : ctaEntries;
  return /* HTML */ `<section class="container section cta-atlas" id="${e(id)}" aria-labelledby="${e(id)}-heading">
    <header class="cta-heading">
      <p class="eyebrow">CRYO / ULTRA FUSION · ACCESS GRID</p>
      <h2 id="${e(id)}-heading">${copy("Choose your next exploration.", "Wähle deine nächste Entdeckung.")}</h2>
      <p>${copy("Direct access to projects, technology, research and public evidence.", "Direkter Zugang zu Projekten, Technologie, Forschung und öffentlichen Nachweisen.")}</p>
    </header>
    <div class="cta-grid">
      ${entries
        .map((entry) => {
          const href = entry.href.startsWith("https://")
            ? entry.href
            : root + entry.href;
          return /* HTML */ `<a class="cta-tile" data-cta="${e(entry.id)}" href="${e(href)}">
            <img src="${e(root)}assets/cta/${e(entry.id)}.svg" width="480" height="200" alt="" loading="lazy" decoding="async" />
            <span class="cta-caption">
              <strong>${copy(entry.en, entry.de)}</strong>
              <span aria-hidden="true">↗</span>
            </span>
          </a>`;
        })
        .join("")}
    </div>
  </section>`;
}
