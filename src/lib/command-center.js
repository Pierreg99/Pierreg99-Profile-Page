export function portfolioMetrics(projects) {
  return {
    total: projects.length,
    originals: projects.filter((project) => !project.fork).length,
    forks: projects.filter((project) => project.fork).length,
    archived: projects.filter((project) => project.archived).length,
    languages: new Set(
      projects.map((project) => project.language).filter(Boolean),
    ).size,
  };
}

export function projectGroups(projects) {
  const groups = new Map();
  for (const project of projects) {
    const domain = project.domain || "systems";
    groups.set(domain, (groups.get(domain) ?? 0) + 1);
  }
  return [...groups].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
}

export function sourceUrl(project) {
  const name = String(project.name ?? "");
  if (!/^[\w.-]+$/.test(name) || name === "." || name === "..") return "";
  return `https://github.com/Pierreg99/${name}`;
}
