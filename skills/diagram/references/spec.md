# Spec format

One JSON object. Semantics only: any coordinate, size, colour, font or style field is rejected (the preset owns them). The engine validates and reports every problem at once (exit 2).

```json
{
  "title": "RAG chatbot on Azure",
  "type": "reference-architecture",
  "preset": "reference",
  "displayWidth": 1200,
  "direction": "LR",
  "groups": [
    { "id": "sub", "label": "Azure subscription", "kind": "boundary", "row": 1, "col": 0 },
    { "id": "app", "label": "App tier", "kind": "tier", "tone": "blue", "parent": "sub", "row": 0, "col": 0 }
  ],
  "nodes": [
    { "id": "user", "label": "User", "sub": "Browser", "icon": "azure:users", "row": 0, "col": 0 },
    { "id": "web", "label": "Web app", "sub": "App Service", "group": "app", "icon": "azure:app-services" }
  ],
  "edges": [
    { "id": "e1", "from": "user", "to": "web", "label": "HTTPS", "primary": true, "step": 1 }
  ]
}
```

## Top level

| Field | Values | Notes |
|---|---|---|
| `title` | string | drawn top-left (reference, sketch) |
| `type` | `reference-architecture` `system` `deployment` `integration` `application` `devops` `data-pipeline` `ml-pipeline` `website` `concept` `agent` `pattern` `workflow` `whiteboard` `informal` `brainstorm` | picks the default preset |
| `preset` | `reference` `concept` `sketch` | omit to use the type default; persisted after the first build |
| `displayWidth` | px, default 1200 | the width the image is shown at; text must stay >= 11px there |
| `direction` | `LR` (default) `TB` | flow used when hints are missing (grid) |
| `layout` | a layout name, default `grid` | composition engine; one file per layout in [layouts/](layouts/) (see [Layouts](#layouts)) |
| `subtitle` | string, 90 chars or fewer | one-line takeaway under the title |
| `source` | string, 90 chars or fewer | footer; "Source: " is added unless present |
| `glossary` | relative path | JSON glossary; any string `"@g:<id>"` or `"@g:<id>.<field>"` resolves from it |
| `callouts` | up to 4 `{id, title, text, refs?, tone?}` | explanation cards (title 28, text 120 chars); `refs` are node ids, shown as a step chip when those nodes have badges; `tone` `neutral` `red` `yellow` `blue` `green` |
| `legend` | up to 6 `{kind, meaning}` | `kind`: `sync` `async` `optional` `loop` `gate` `human` `store` |

## Groups

Drawn by `grid`, `stack` and `card` only; the other layouts reject `groups`. `id`, `label` required. `kind`: `boundary` (dashed scope: subscription, VPC, trust boundary) or `tier` (tinted zone). `tone` for tiers: `neutral` `blue` `green` `yellow` (pick by meaning, consistently: e.g. app blue, AI green, data yellow, ops neutral). `parent`: nest inside another group (keep to 3 levels or fewer). `row`/`col`: cell in the parent's grid. `flow`: `LR`/`TB` for auto-placing its children.

## Nodes

`id`, `label` (28 chars or fewer) required. `sub`: one tech choice, 32 chars or fewer ("Container Apps", "PyTorch, GPU"). `group`: innermost group id. `icon`: a ref from `cli.mjs icons search` (reference/sketch; ignored by concept). `role`: `terminal` (inputs/outputs, drawn as pills), `core` (the main actors, e.g. LLM calls), `support` (tools, environment), `gate` (a human or automated decision, drawn as a diamond), `store` (durable memory or data, drawn as an ellipse), `item` (a text row; the default in files trees). `badge`: step number 1..20, unique. `status`: `ga` `preview` `beta` `experimental` `deprecated` `proposed` (anything but `ga` draws a chip, after the text on a files-tree row; inherited from a non-GA glossary entry). `row`/`col`: cell inside its group (or the root grid when ungrouped); see [placement hints](layouts/grid.md#placement-hints). Layout-specific node fields (`lane`/`step`, `ring`, `at`, `parent`) are in each layout's file.

## Edges

`id`, `from`, `to` required. `label`: a specific verb or protocol, 24 chars or fewer ("embed chunks", "gRPC"); label one edge of a repeated pair and leave the twin bare. `kind`: `sync` (default, solid), `async` or `optional` (dashed: queues, telemetry, feedback, fallbacks), `loop` (dashed return path with a normal arrowhead; lanes routes it around the bands). `primary: true` marks the main request path. `step`: 1..n numbered badges along the request path (reference preset), each number once.

## Budgets

- concept: 9 nodes or fewer (enforced on `grid`).
- reference/sketch: aim for 6 to 16 nodes and about 1.2 edges per node; past ~16, split into an overview plus detail diagrams.
- One edge per node pair; request/response is one edge.

The two numbers that decide readability: text must stay >= 11px at `displayWidth`, and the aspect ratio must stay within the limit (the preset's: 2.2, concept 2.5; non-grid layouts set their own window). Width is the scarce resource; rows are cheap.

**Splitting.** When a diagram needs more than ~16 nodes or still fails the width gate after reflowing, split it: an overview where each tier collapses to one node, plus one detail diagram per tier or per flow. Give each its own spec and title.

## Layouts

The `layout` field picks the composition engine. Every layout shares the node, edge and annotation fields above; its own fields, rules, composition guidance and worked example are in `layouts/<layout>.md`, and the [layout table in SKILL.md](../SKILL.md#layouts) lists every layout. Only `grid`, `stack` and `card` draw `groups`; the other layouts reject them.
