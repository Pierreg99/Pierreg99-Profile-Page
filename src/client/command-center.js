import { currentLocale } from "./i18n.js";

export function initCommandCenter() {
  const root = document.querySelector(".command-center");
  if (!root) return;
  const cards = [...root.querySelectorAll("[data-command-project]")];
  const search = root.querySelector("[data-command-search]");
  const scope = root.querySelector("[data-command-scope]");
  const domain = root.querySelector("[data-command-domain]");
  const count = root.querySelector("[data-command-count]");
  const picks = [...root.querySelectorAll("[data-command-pick]")];
  const result = root.querySelector("[data-command-result]");
  const byName = new Map(
    cards.map((card) => [card.dataset.commandProject, card]),
  );

  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    let visible = 0;
    for (const card of cards) {
      const match =
        words.every((word) => card.dataset.search.toLowerCase().includes(word)) &&
        (domain.value === "all" || domain.value === card.dataset.domain) &&
        (scope.value === "all" ||
          scope.value === card.dataset.kind ||
          (scope.value === "archived" && card.dataset.archived === "true"));
      card.hidden = !match;
      if (match) visible++;
    }
    count.textContent = `${visible} / ${cards.length} ${currentLocale() === "de" ? "Repositories" : "repositories"}`;
  }

  function compare() {
    result.replaceChildren();
    const names = new Set(picks.map((pick) => pick.value).filter(Boolean));
    for (const name of names) {
      const original = byName.get(name);
      if (!original) continue;
      const clone = original.cloneNode(true);
      clone.hidden = false;
      clone.removeAttribute("data-command-project");
      result.append(clone);
    }
  }

  for (const field of [search, scope, domain])
    field.addEventListener("input", filter);
  for (const pick of picks) pick.addEventListener("change", compare);
  root.querySelector("[data-command-reset]").addEventListener("click", () => {
    search.value = "";
    scope.value = "all";
    domain.value = "all";
    filter();
    search.focus();
  });
  document.addEventListener("localechange", () => {
    filter();
    compare();
  });
  root.querySelector("[data-command-controls]").hidden = false;
  root.querySelector("[data-command-compare]").hidden = false;
  filter();
}
