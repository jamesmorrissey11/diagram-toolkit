// Every registered layout must ship its reference doc (with the sections the skill and critic rely on), a worked
// example and a golden-tested fixture, and the skill's docs must not link to missing files. No browser needed.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat, cp, rm, mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SKILL = path.join(HERE, "../skills/diagram");
const { LAYOUTS } = await import(`${SKILL}/engine/lib/layouts/index.mjs`);
const SECTIONS = ["Use when", "Fields", "Composition", "Reads well when", "Example"];
const LINK = /\[[^\]]*\]\(([^)\s]+)\)/g;

const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };
const layoutOf = (spec) => spec.layout || "grid";
const readJson = async (p) => JSON.parse(await readFile(p, "utf8"));
const jsonIn = async (dir) => (await readdir(dir)).filter((f) => f.endsWith(".json")).sort();
const withoutCode = (md) => md.replace(/^```[\s\S]*?^```/gm, "");
const localLinks = (md) => [...withoutCode(md).matchAll(LINK)].map((m) => m[1]).filter((t) => !/^[a-z]+:|^#/i.test(t)).map((t) => t.split("#")[0]);

/** "## Heading" -> body text up to the next "## " heading. */
function sections(md) {
  const out = {};
  for (const part of md.split(/^## /m).slice(1)) { const nl = part.indexOf("\n"); out[part.slice(0, nl).trim()] = part.slice(nl + 1); }
  return out;
}

async function markdownFiles(dir) {
  const out = [];
  for (const d of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) out.push(...(await markdownFiles(p))); else if (d.name.endsWith(".md")) out.push(p);
  }
  return out;
}

/** Problems as strings; [] when every layout is documented, exemplified and golden-tested. */
export async function docProblems({ skill = SKILL, fixtures = path.join(HERE, "fixtures"), goldens = path.join(HERE, "goldens") } = {}) {
  const p = [];
  const skillMd = await readFile(path.join(skill, "SKILL.md"), "utf8");
  const fixtureSpecs = await Promise.all((await jsonIn(fixtures)).map(async (f) => ({ f, spec: await readJson(path.join(fixtures, f)) })));
  for (const name of Object.keys(LAYOUTS)) {
    const rel = `references/layouts/${name}.md`, doc = path.join(skill, rel);
    if (!skillMd.includes(`(${rel})`)) p.push(`${name}: no SKILL.md layout-table row links ${rel}`);
    const fx = fixtureSpecs.filter((x) => layoutOf(x.spec) === name);
    if (!fx.length) p.push(`${name}: no test/fixtures/*.json uses this layout`);
    else if (!(await Promise.all(fx.map((x) => exists(path.join(goldens, x.f))))).some(Boolean)) p.push(`${name}: no fixture for this layout has a golden`);
    if (!(await exists(doc))) { p.push(`${name}: missing ${rel}`); continue; }
    const md = await readFile(doc, "utf8"), s = sections(md);
    for (const h of SECTIONS) if (!(h in s)) p.push(`${name}.md: missing "## ${h}" section`);
    if ("Reads well when" in s && !/^- \S/m.test(s["Reads well when"])) p.push(`${name}.md: "Reads well when" needs at least one bullet`);
    if (!localLinks(s.Example ?? "").some((t) => t.endsWith(".json"))) p.push(`${name}.md: "Example" links no example spec`);
    for (const t of localLinks(md).filter((x) => x.endsWith(".json"))) {
      const target = path.resolve(path.dirname(doc), t);
      if ((await exists(target)) && layoutOf(await readJson(target)) !== name) p.push(`${name}.md: example ${t} uses layout ${layoutOf(await readJson(target))}`);
    }
  }
  for (const file of [path.join(skill, "SKILL.md"), ...(await markdownFiles(path.join(skill, "references")))])
    for (const t of localLinks(await readFile(file, "utf8")))
      if (!(await exists(path.resolve(path.dirname(file), t)))) p.push(`${path.relative(skill, file)}: broken link ${t}`);
  return p;
}

describe("skill docs", () => {
  test("every layout ships a reference doc, a matching example and a golden-tested fixture; doc links resolve", async () => {
    assert.deepEqual(await docProblems(), []);
  });

  test("a layout without its reference doc is reported, and the dangling table link with it", async () => {
    const tmp = await mkdtemp(path.join(os.tmpdir(), "dt-docs-"));
    await cp(path.join(SKILL, "SKILL.md"), path.join(tmp, "SKILL.md"));
    await cp(path.join(SKILL, "references"), path.join(tmp, "references"), { recursive: true });
    await rm(path.join(tmp, "references/layouts/plot.md"));
    const problems = await docProblems({ skill: tmp });
    assert.ok(problems.includes("plot: missing references/layouts/plot.md"), problems.join("\n"));
    assert.ok(problems.includes("SKILL.md: broken link references/layouts/plot.md"), problems.join("\n"));
  });
});
