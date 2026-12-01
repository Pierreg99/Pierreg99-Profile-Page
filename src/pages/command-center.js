import { layout } from "../components/layout.js";
import { escapeHtml as e } from "../lib/html.js";
import {
  portfolioMetrics,
  projectGroups,
  sourceUrl,
} from "../lib/command-center.js";

const copy = (en, de) =>
  `<span data-copy-en="${e(en)}" data-copy-de="${e(de)}">${e(en)}</span>`;

export function commandCenter({ projects, snapshot }) {
  const metrics = portfolioMetrics(projects);
  const groups = projectGroups(projects);
  const items = projects.filter((project) => sourceUrl(project));
  const options = items
    .map(
      (project) =>
        `<option value="${e(project.name)}">${e(project.title)}</option>`,
    )
    .join("");
  const content = /* HTML */ `<div class="container page-content command-center">
    <header class="command-hero">
      <p class="eyebrow">CRYO / ULTRA FUSION · 01</p>
      <h1>Portfolio Command Center</h1>
      <p class="page-lead">
        ${copy("Explore the ecosystem, compare projects and inspect the underlying public evidence.", "Erkunde das Ökosystem, vergleiche Projekte und prüfe die zugrunde liegenden öffentlichen Belege.")}
      </p>
      <p class="mono">
        ${copy("Versioned snapshot", "Versionierter Datenstand")} ·
        <time datetime="${e(snapshot.updatedAt)}"
          >${e(snapshot.updatedAt.slice(0, 10))}</time
        >
      </p>
      <div class="hero-actions">
        <a class="button primary" href="#command-catalog"
          >${copy("Explore projects", "Projekte erkunden")} →</a
        >
        <a class="button secondary" href="../assets/sync/public-repositories.json"
          >${copy("Public source data", "Öffentliche Quelldaten")}</a
        >
      </div>
    </header>
    <section aria-labelledby="command-metrics">
      <h2 id="command-metrics">${copy("Ecosystem at a glance", "Ökosystem im Überblick")}</h2>
      <dl class="command-metrics">
        ${[
          [metrics.total, "Repositories", "Repositories"],
          [metrics.originals, "Originals", "Originale"],
          [metrics.forks, "Forks", "Forks"],
          [metrics.archived, "Archived", "Archiviert"],
          [metrics.languages, "Reported languages", "Gemeldete Sprachen"],
        ]
          .map(
            ([value, en, de]) =>
              `<div><dt>${copy(en, de)}</dt><dd>${value}</dd></div>`,
          )
          .join("")}
      </dl>
      <p class="caption">
        ${copy("Archived repositories can also be originals or forks. Counts describe the snapshot, not live activity or skill levels.", "Archivierte Repositories können zugleich Originale oder Forks sein. Die Zahlen beschreiben den Datenstand, keine Live-Aktivität oder Kompetenzstufen.")}
      </p>
    </section>
    <section aria-labelledby="command-domains">
      <h2 id="command-domains">${copy("Domain map", "Domänenkarte")}</h2>
      <div class="command-domains">
        ${groups
          .map(
            ([domain, count]) =>
              `<div><strong>${e(domain)}</strong><span>${count}</span><meter min="0" max="${Math.max(metrics.total, 1)}" value="${count}" aria-label="${e(domain)}"></meter></div>`,
          )
          .join("")}
      </div>
    </section>
    <section id="command-catalog" aria-labelledby="command-catalog-title">
      <h2 id="command-catalog-title">${copy("Project intelligence", "Projektübersicht")}</h2>
      <div class="command-controls" data-command-controls hidden>
        <label>
          ${copy("Search", "Suche")}
          <input type="search" data-command-search autocomplete="off" />
        </label>
        <label>
          ${copy("Repository type", "Repository-Typ")}
          <select data-command-scope>
            <option value="all">${"All / Alle"}</option>
            <option value="original">Original</option>
            <option value="fork">Fork</option>
            <option value="archived">Archived / Archiviert</option>
          </select>
        </label>
        <label>
          ${copy("Domain", "Domäne")}
          <select data-command-domain>
            <option value="all">All / Alle</option>
            ${groups.map(([domain]) => `<option value="${e(domain)}">${e(domain)}</option>`).join("")}
          </select>
        </label>
        <button type="button" class="button secondary" data-command-reset>
          ${copy("Reset", "Zurücksetzen")}
        </button>
      </div>
      <p data-command-count role="status">${items.length} repositories</p>
      <div class="command-cards">
        ${items
          .map(
            (project) => /* HTML */ `<article
              data-command-project="${e(project.name)}"
              data-domain="${e(project.domain || "systems")}"
              data-kind="${project.fork ? "fork" : "original"}"
              data-archived="${Boolean(project.archived)}"
              data-search="${e([project.name, project.title, project.description, project.descriptionDe, project.language, project.domain, ...(project.topics ?? [])].join(" "))}"
            >
              <p class="mono">${e(project.domain || "systems")}</p>
              <h3>${e(project.title)}</h3>
              <p>${copy(project.description, project.descriptionDe)}</p>
              <dl class="command-facts">
                <div><dt>${copy("Language", "Sprache")}</dt><dd>${e(project.language || "Unreported")}</dd></div>
                <div><dt>${copy("Origin", "Herkunft")}</dt><dd>${project.fork ? "Fork" : "Original"}</dd></div>
                <div><dt>${copy("Archive", "Archiv")}</dt><dd>${project.archived ? copy("Yes", "Ja") : copy("No", "Nein")}</dd></div>
              </dl>
              <a class="text-link" href="${sourceUrl(project)}"
                >${copy("View source", "Quellcode ansehen")} ↗</a
              >
            </article>`,
          )
          .join("")}
      </div>
    </section>
    <section data-command-compare hidden aria-labelledby="command-compare-title">
      <h2 id="command-compare-title">${copy("Compare projects", "Projekte vergleichen")}</h2>
      <p>${copy("Compare declared repository facts, not maturity or quality scores.", "Vergleiche Repository-Fakten, keine Reifegrad- oder Qualitätsbewertungen.")}</p>
      <div class="command-controls">
        ${[1, 2]
          .map(
            (slot) => `<label>Project / Projekt ${slot}<select data-command-pick><option value="">—</option>${options}</select></label>`,
          )
          .join("")}
      </div>
      <div class="command-cards" data-command-result aria-live="polite"></div>
    </section>
    <section aria-labelledby="command-evidence">
      <h2 id="command-evidence">${copy("Evidence & next steps", "Nachweise & nächste Schritte")}</h2>
      <div class="command-links">
        <a class="button secondary" href="../index.html#stack">Technology Atlas</a>
        <a class="button secondary" href="../docs/animation-gallery.html">Visual Lab</a>
        <a class="button secondary" href="../dashboard/index.html">Research Archive</a>
        <a class="button secondary" href="../docs/en/ULTRA-FUSION-EN.html">EN · Release guide</a>
        <a class="button secondary" href="../docs/de/ULTRA-FUSION-DE.html">DE · Release-Leitfaden</a>
      </div>
    </section>
  </div>`;
  return layout({
    route: "command-center/index.html",
    title: "Portfolio Command Center — CRYO",
    description: "Explore and compare public CRYO repositories.",
    content,
    active: "projects",
  });
}
