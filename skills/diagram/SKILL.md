---
name: diagram
description: Create or refine diagrams and visuals as editable Excalidraw files plus PNG and SVG, from a semantic spec with automatic layout, frozen presets, official icons, rendering and lint. Covers architecture and system diagrams, pipelines, workflows and swimlanes, loops and cycles, hub and capability maps, layer stacks, comparison matrices, two-axis plots, file and driver trees, and the anatomy of one artifact, for software docs, plans, notes, blogs and slides. Use when asked to draw, diagram, visualize, create, update or polish a diagram, visual or .excalidraw file, or to turn a description of a system, process, structure or comparison into a picture. Not for charts of numeric data (bar, line or scatter plots).
---

# Diagrams

You write the **spec** (what exists and how it relates). The engine owns everything visual: layout, colours, fonts, sizes, icons, routing, rendering and lint. Your leverage is composition: which layout fits the content's shape, which nodes exist, how they group, and the hints that place them.

The model: the **layout** is the shape (one per kind of content), the **preset** is the look, and this skill is the workflow that drives both.

Engine: `node <this skill's base directory>/engine/cli.mjs <command>`. Node >= 22 and a local Chrome/Edge/Chromium; no npm install. `cli.mjs help` lists every command and exit code. If a command fails with exit 4, run `cli.mjs doctor` and relay its fix to the user.

## Steps

1. **Brief.** Settle the diagram's purpose and audience, where it will be shown (`displayWidth`: 1200 for a docs page or slide, ~900 for a blog column, ~700 for a notes-app column), and whether it is a draft or for publication. Ask only what would change the drawing, one question at a time with a recommended answer; state any assumption you made instead of asking. Pick the **layout** from the content's shape (table below), not from the preset. Done when you can name the diagram `type`, its `layout` and every node.

2. **Spec.** Write `<name>.json` where the diagram should live (default `docs/diagrams/`). Read [references/spec.md](references/spec.md) for the shared format, then the chosen layout's file in [references/layouts/](references/layouts/) for its fields and composition. Each layout file links a worked example that passes every gate; start from it. For every node that should carry an icon (reference and sketch presets), run `cli.mjs icons search "<product or concept>"` and use a returned ref; a vendor product with no vendor icon gets no icon or a generic concept icon, never another product's mark. Done when every node, group and edge has a stable id and every `icon` came from a search result.

3. **Build.** `cli.mjs build <spec.json> --json` (add `--publish` for publication output). It writes `<name>.excalidraw`, `.png` (2x), `.svg` and `.lint.json`, and prints the lint result. Exit 0 means every hard and readability gate passed.

4. **Fix gates.** On exit 1, act on `hard` and `warnings` by editing the spec: move nodes with row/col hints, regroup, shorten labels, or split one dense diagram into an overview plus a detail diagram. Rebuild. Done at exit 0. If the same defect survives two different fixes, stop and report it.

5. **Visual review.** Dispatch the `diagram-toolkit:diagram-critic` agent in a fresh context with the PNG path, the spec path, the absolute path of the layout's reference file (`<this skill's base directory>/references/layouts/<layout>.md`; tell it to `view` that file), the brief and `displayWidth` (and the previous PNG when comparing). If no subagent is available, `view` the PNG yourself against the same rubric and the layout file's *Reads well when* list. Apply the critic's spec-level actions and rebuild. At most 3 review rounds; keep the best version (restore its spec if a round made things worse).

6. **Deliver.** Report the `.excalidraw`, `.png` and `.svg` paths, `imgcat <png>` for viewing, the preset and why, assumptions, and any remaining warnings or placeholder icons, plainly.

## Layouts

Pick by the shape of the content: what the reader needs to see. Each layout's file has its fields, composition guidance and a worked example.

| Family | Content shape | `layout` |
|---|---|---|
| Systems | Components connected by calls and data: architectures, deployments, pipelines, agent orchestration | [`grid`](references/layouts/grid.md) (default) |
| Processes | A repeating loop of 3–8 steps, optionally around an actor or store | [`cycle`](references/layouts/cycle.md) |
| Processes | A process with actors, handoffs, human gates and loop-backs | [`lanes`](references/layouts/lanes.md) |
| Maps | One thing at the centre with many related things around it (surfaces, tools, capabilities) | [`hub`](references/layouts/hub.md) |
| Structure | Ordered layers (defense in depth, adapter layers, capability tiers) | [`stack`](references/layouts/stack.md) |
| Structure | A hierarchy: files and folders, or a goal broken into drivers | [`tree`](references/layouts/tree.md) |
| Structure | The anatomy of one artifact (a story, an agent profile, a goal contract) | [`card`](references/layouts/card.md) |
| Comparison | A comparison of X × Y (surface × feature, platform × concept) | [`matrix`](references/layouts/matrix.md) |
| Comparison | Positions on two independent dimensions (autonomy, maturity, risk × effort) | [`plot`](references/layouts/plot.md) |

If no layout fits the content's shape (a sequence of messages, a state machine, a timeline), say so and use the closest one, or split the content, rather than forcing it onto `grid`.

Every layout takes the same annotation fields: `subtitle` (the takeaway), `source` (footer), node `badge` (step number), node `status` (preview/beta… chip), `callouts` (cards with `refs` to nodes) and `legend`. Product names can come from a glossary (`"glossary": "./glossary.json"`, labels `"@g:<id>"`), so renames are one edit plus a rebuild.

## Presets

Three frozen presets; you choose one, never individual styling. `cli.mjs presets` prints the decision table.

| Preset | Use for |
|---|---|
| `reference` | formal reference architectures with official icons, tinted tiers, numbered request steps |
| `concept` | simple concept or pattern diagrams of 9 nodes or fewer, role-coloured, no icons |
| `sketch` | informal whiteboard look, hand-drawn font, icon-only nodes |

Precedence: the user's explicit request (pass `--preset`), then the preset already stored in the spec, then the `type` default. The resolved preset is written into the spec, so refinements keep the same look. Switch presets only when the user asks.

## Refining an existing diagram

Edit the spec, never the `.excalidraw`. If only the `.excalidraw` exists, `cli.mjs spec <file>` prints its embedded spec. Keep ids stable so unchanged parts stay put. Exit 3 means the user hand-edited the file in Excalidraw since it was generated: ask whether to overwrite their edits (`--force`) or write a new file (`--out <new-name>`).
