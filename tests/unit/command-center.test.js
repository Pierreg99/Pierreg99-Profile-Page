import test from "node:test";
import assert from "node:assert/strict";
import {
  portfolioMetrics,
  projectGroups,
  sourceUrl,
} from "../../src/lib/command-center.js";

const projects = [
  { domain: "ai", language: "JavaScript", fork: false, archived: true },
  { domain: "ai", language: "JavaScript", fork: true },
  { domain: "games", language: null, fork: false },
];

test("metrics count overlapping archive status and distinct languages", () => {
  assert.deepEqual(portfolioMetrics(projects), {
    total: 3,
    originals: 2,
    forks: 1,
    archived: 1,
    languages: 1,
  });
  assert.equal(portfolioMetrics([]).total, 0);
});

test("domain groups are deterministic and handle empty snapshots", () => {
  assert.deepEqual(projectGroups(projects), [
    ["ai", 2],
    ["games", 1],
  ]);
  assert.deepEqual(projectGroups([]), []);
});

test("source URLs remain within the public owner namespace", () => {
  assert.equal(
    sourceUrl({ name: "Cryo-Project" }),
    "https://github.com/Pierreg99/Cryo-Project",
  );
  for (const name of ["../private", ".", "..", "javascript:alert(1)", ""])
    assert.equal(sourceUrl({ name }), "");
});
