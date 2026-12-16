# diagram-toolkit

A GitHub Copilot CLI plugin for publication-quality Excalidraw diagrams for software work: architectures and pipelines, workflows and loops, capability maps and layer stacks, comparisons, hierarchies, and the anatomy of an artifact. Use them in docs, plans, notes, blogs and slides. Copilot writes a semantic **spec** (what exists and how it relates). The engine owns everything visual:
- nine layout archetypes (grid, cycle, lanes, hub, stack, matrix, plot, tree, card)
- orthogonal and curved routing
- an annotation layer (subtitle, source, numbered badges, callouts, legend, status chips)
- one of three frozen presets
- official icons
- a headless render
- lint gates
- a vision critic loop

The output is an editable `.excalidraw` file plus PNG and SVG.

**The model:** a **layout** is a shape, a **preset** is a look, and the `diagram` skill is the workflow that drives both. A new kind of diagram is a new layout, not a new skill.

One diagram per layout, all from the [agentic delivery catalog](docs/catalog/agentic-delivery/README.md):

| | | |
|---|---|---|
| [![Component map (grid)](docs/catalog/agentic-delivery/v03-component-map.png)](docs/catalog/agentic-delivery/v03-component-map.png) | [![Inner build loop (cycle)](docs/catalog/agentic-delivery/v02-inner-loop.png)](docs/catalog/agentic-delivery/v02-inner-loop.png) | [![Delivery lifecycle (lanes)](docs/catalog/agentic-delivery/v01-lifecycle.png)](docs/catalog/agentic-delivery/v01-lifecycle.png) |
| **`grid`** · Systems | **`cycle`** · Processes | **`lanes`** · Processes |
| [![Surface map (hub)](docs/catalog/agentic-delivery/v04-surfaces.png)](docs/catalog/agentic-delivery/v04-surfaces.png) | [![Defense in depth (stack)](docs/catalog/agentic-delivery/v08-defense.png)](docs/catalog/agentic-delivery/v08-defense.png) | [![Repo files (tree)](docs/catalog/agentic-delivery/v06-repo-files.png)](docs/catalog/agentic-delivery/v06-repo-files.png) |
| **`hub`** · Maps | **`stack`** · Structure | **`tree`** · Structure |
| [![Story anatomy (card)](docs/catalog/agentic-delivery/v12-story.png)](docs/catalog/agentic-delivery/v12-story.png) | [![Platform matrix (matrix)](docs/catalog/agentic-delivery/v14-platform-matrix.png)](docs/catalog/agentic-delivery/v14-platform-matrix.png) | [![Autonomy plot (plot)](docs/catalog/agentic-delivery/v07-autonomy.png)](docs/catalog/agentic-delivery/v07-autonomy.png) |
| **`card`** · Structure | **`matrix`** · Comparison | **`plot`** · Comparison |

## Install

```bash
copilot plugin install jamesmorrissey11/diagram-toolkit
```

**Requirements:**
- Node.js 22 or newer.
- A local Chrome, Edge, Chromium or Brave. Set `DIAGRAM_CHROME_PATH` to use a specific one.

There is no `npm install`: the runtime has no dependencies, and everything it needs is vendored.

**Check the setup:**

```bash
node ~/.copilot/installed-plugins/*/*diagram-toolkit*/skills/diagram/engine/cli.mjs doctor
```

**Official cloud icons (optional).** These are recommended for the reference preset. Download the [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/), accepting Microsoft's terms, then import them:

```bash
node <engine>/cli.mjs icons import azure ~/Downloads/Azure_Public_Service_Icons_V25.zip
```

Imported packs live in `~/.diagram-toolkit` (override with `DIAGRAM_TOOLKIT_HOME`) and are never committed. Without a pack, the generic icons and the AI/infra logos still work. Draft builds show a visible `?` placeholder for an unknown icon, and `--publish` builds refuse to ship one.

## Use

Ask Copilot for a diagram in plain words. The `diagram` skill picks the layout from the shape of the content, for example:
- "Draw the architecture of our RAG service for the docs site." (`grid`)
- "Show our PR review loop as a cycle." (`cycle`)
- "Diagram the release process: who does what, and where humans approve." (`lanes`)
- "Map the Copilot surfaces around one agent session." (`hub`)
- "Show our defense-in-depth layers." (`stack`)
- "Compare which customizations work in which IDE." (`matrix`)
- "Place our agents by autonomy and approval." (`plot`)
- "Show the repo files a new adopter must create." (`tree`)
- "Break down the anatomy of a good story." (`card`)

The skill runs these steps:
1. Brief.
2. Spec, with `icons search` for each icon.
3. `build`.
4. Fix any gates that fail.
5. Critic review (at most 3 rounds).
6. Delivery of the `.excalidraw`, `.png` and `.svg` files, with an `imgcat` command for the PNG.

To refine, give feedback ("make Cosmos the hero, drop the traces edge"). Copilot edits the spec and rebuilds.

> **Renamed in v0.5.0:** the `arch-diagram` skill is now `diagram`, and its engine moved from `skills/arch-diagram/engine` to `skills/diagram/engine`. Specs and generated files are unchanged; update any prompt or script that names the old skill or path.

## Layouts

A spec's `layout` picks the archetype; the default is `grid`. Each kind of content gets a composer built for its shape. The skill groups them by family; each layout's reference file in [`skills/diagram/references/layouts/`](skills/diagram/references/layouts/) has its fields, composition guidance and a worked example.

| Family | Layout | Use for |
|---|---|---|
| Systems | `grid` | Architectures and pipelines (the default). |
| Processes | `cycle` | Loops: 3–8 steps around an optional hub. |
| Processes | `lanes` | Swimlane workflows with actors, phases, human gates and loop-backs. |
| Maps | `hub` | Hub-and-spoke maps with up to two labelled rings. |
| Structure | `stack` | Layered models: bands of chips with side rails. |
| Structure | `tree` | File trees and driver trees. |
| Structure | `card` | Anatomy of one artifact, field by field. |
| Comparison | `matrix` | Capability or support tables with yes / no / preview / partial glyphs. |
| Comparison | `plot` | Two-axis positioning (for example, autonomy against approval). |

The [agentic delivery catalog](docs/catalog/agentic-delivery/README.md) has 18 visuals that use every layout (the gallery above is drawn from it), with a shared [glossary](docs/catalog/agentic-delivery/glossary.json) (`@g:id` refs) so terms stay consistent.

## Presets

A preset is the look, independent of the layout: any layout can use any preset. The same RAG diagram in each:

| Reference | Concept | Sketch |
|---|---|---|
| ![](docs/gallery/simple-rag-reference.png) | ![](docs/gallery/simple-rag-concept.png) | ![](docs/gallery/simple-rag-sketch.png) |

| Preset | Look | Typical use |
|---|---|---|
| `reference` | Formal and icon-led: white cards with official icons, tinted tiers and numbered request steps, in the style of the Azure and Google Architecture Centers. | Reference architectures, deployment and integration maps, pipelines. |
| `concept` | Clean and icon-free: role-coloured pastel shapes, pills for inputs and outputs, in the style of Anthropic's "Building effective agents". On `grid`, it is capped at 9 nodes. | Concepts, patterns, workflows, loops, maps, stacks, comparisons and cards. |
| `sketch` | An informal whiteboard look: hand-drawn Excalifont, icon-only nodes and pale solid zones. | Whiteboard sessions, brainstorms, informal notes. |

![Azure RAG reference architecture](docs/gallery/azure-rag.png)

Copilot chooses the preset from the spec's `type` (for example `reference-architecture` → `reference`, `workflow` → `concept`, `whiteboard` → `sketch`). Three things override that, in this order:
1. Your explicit request.
2. The preset already stored in the spec.
3. The default for the diagram type.

The preset is saved into the spec, so a refinement never changes the look.

## Quality gates

Every build is linted on the emitted scene.

**Hard defects** (any one fails the build):
- missing nodes or edges, or any spec text that didn't reach the drawing (labels, subtitles, callouts, cells, lane and axis labels);
- overlapping nodes or text, or text sitting on a node;
- edges passing through nodes;
- detached arrows;
- colours, fonts or sizes that don't come from the preset;
- a layout's own intent check failing, for example a gap in a cycle's ring;
- an unresolved icon in a `--publish` build.

**Readability:** text must render at 11px or more at the `displayWidth` the image will be shown at. With 5 or more nodes, the aspect ratio must also stay inside the layout's window (for example 0.8–2.4 for `cycle`); `grid` uses the preset's limit.

**Advisory** (reported, but doesn't fail the build): crossings, detours, labels sitting on lines, the largest empty area, edge length relative to node size, placeholder icons in drafts, and layout hints such as a backward `lanes` edge not marked `loop` or an empty `matrix` row.

## Refinement contract

- The spec is the source of truth, and it is embedded in the `.excalidraw` file. `cli.mjs spec <file>` recovers it.
- IDs are stable, so unchanged parts of the diagram stay where they are.
- If you edit a generated file by hand in Excalidraw, the next build refuses to overwrite it (exit code 3). Copilot then asks whether to `--force` the overwrite or to write a new file with `--out`.
- Preserving positions from your hand edits is not supported yet.

## Engine CLI

```
node skills/diagram/engine/cli.mjs help
```

The engine exposes `build`, `render`, `lint`, `spec`, `presets`, `icons search|list|import` and `doctor`. Exit codes:

| Code | Meaning |
|---|---|
| 0 | ok |
| 1 | lint failed |
| 2 | invalid input |
| 3 | hand edits detected |
| 4 | environment problem |
| 5 | internal error |

## Development

```bash
npm install            # dev dependencies only: to rebuild the vendored assets
npm run build:vendor   # router (OpenDiagram @ 6cf306a, Apache-2.0) + Excalidraw 0.18.1 render bundle + fonts
npm test               # unit + end-to-end acceptance fixtures + layout snapshots (uses local Chrome)
npm run check:editor -- <file.excalidraw>...   # open+save in the real Excalidraw 0.18.1 editor; must stay "clean"
scripts/critic-smoke.sh [<plugin dir>]          # diagram-critic must report planted defects, and not misfire on a matrix
scripts/installed-smoke.sh                      # the installed plugin's diagram skill can reach its engine
```

Layout snapshots live in `test/snapshots/`; refresh them only for intended layout changes with `UPDATE_SNAPSHOTS=1 npm test`.

Scene goldens live in `test/goldens/` and cover every deterministic part of each fixture's `.excalidraw` output. Structure, element ids and order, text and wrapping, styles, bindings and the embedded spec must match exactly. Two allowances absorb measured macOS-vs-Linux drift: geometry (`x`, `y`, `width`, `height`, `points`, and the footprint `w`/`h`) may differ by at most 1px, because Chrome's text measurement varies by 1px across platforms and versions. Other floats are compared to 9 decimals. The derived `sceneHash` is ignored. A missing golden fails the run; write goldens only for intended output changes with `UPDATE_GOLDENS=1 npm test`.

### Add a layout

A new kind of diagram is a new layout, not a new skill. `test/skill-docs.test.mjs` fails until steps 2–5 are done.
1. **Engine:** `skills/diagram/engine/lib/layouts/<name>.mjs` implementing the interface documented in `layouts/index.mjs` (`validate`, `compose`, `check`, optional `texts`, `normalize`, `aspect`), registered in `LAYOUTS`.
2. **Reference:** `skills/diagram/references/layouts/<name>.md` with the sections *Use when*, *Fields*, *Composition*, *Reads well when* (bullets; the critic judges layout fit against them) and *Example*.
3. **Example:** `skills/diagram/references/examples/<name>-<topic>.json`, linked from the reference's *Example* section and passing every gate.
4. **Skill:** one row in the SKILL.md layout table, in the right family, linking the reference.
5. **Tests:** a fixture `test/fixtures/layout-<name>.json`; write its golden and snapshot once with `UPDATE_GOLDENS=1 UPDATE_SNAPSHOTS=1 npm test`, and check the PNG.

Add a new skill only for a different workflow (for example, generating specs from a codebase), never for a new shape.

## CI

Every pull request and every push to `main` runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml) on `ubuntu-latest` with the runner's Google Chrome:
1. `cli.mjs doctor`: a real browser launch and test render.
2. `npm test` with `DIAGRAM_REQUIRE_CHROME=1`, so a missing browser fails the run instead of skipping the end-to-end tests. Goldens and snapshots are compared, never rewritten.
3. `scripts/validate-plugin.mjs`: `plugin.json` fields, matching `package.json` version, every skill registered with a valid `SKILL.md`, agent front matter, and the shared engine path.
4. `scripts/installed-smoke.sh`: the diagram skill reaches the engine from the plugin root and builds an example.
5. `scripts/render-examples.mjs`: builds the skill examples the tests don't (with `--publish`) and writes a lint summary table to the run page.

The `rendered-diagrams` artifact holds every built fixture and example (`.png`, `.svg`, `.excalidraw`, `.lint.json`), plus `mismatch/` with actual and expected JSON when a golden or snapshot differs.

Reproduce locally:

```bash
DIAGRAM_REQUIRE_CHROME=1 npm test
node scripts/validate-plugin.mjs
# full run with artifacts; a temporary toolkit home keeps the test icon pack out of ~/.diagram-toolkit
export DIAGRAM_TOOLKIT_HOME="$(mktemp -d)" DIAGRAM_ARTIFACT_DIR="$(mktemp -d)"
node skills/diagram/engine/cli.mjs icons import azure test/fixtures/azure-pack
DIAGRAM_REQUIRE_CHROME=1 npm test && node scripts/render-examples.mjs && node scripts/render-examples.mjs --check
```

See [NOTICE](NOTICE) for third-party licences.
