# grid

The default layout (used when `layout` is omitted): components on a row/col grid with orthogonal routing.

## Use when

Components connected by calls and data: reference, system, deployment and integration architectures; data, ML and CI pipelines; an orchestrator or LLM with its tools and memory.

## Fields

- The shared `groups`, `nodes` and `edges` fields in [spec.md](../spec.md). Groups are drawn: `boundary` and `tier`, nested 3 levels or fewer.
- `direction` (`LR` or `TB`) and a group's `flow` set the order for children without hints.
- The concept preset caps grid diagrams at 9 nodes.

### Placement hints

Every container (the root, each group) is a grid. `row`/`col` put a child in a cell; give both or neither. Children without hints are placed by flow rank (`direction` / `flow`). The engine then aligns connected nodes so edges run straight, routes orthogonally, and keeps labels clear. Hints are where composition quality comes from: pick the pattern below that matches the system and copy its hints.

## Composition

Width is the scarce resource: at 1200px a reference diagram fits about 4 card columns plus their gaps. Rows are cheap.

### Tiered (reference architectures)

Use for cloud/system/deployment diagrams with an entry point, an application tier, AI or compute, data and ops.

```
row 0:  [User]                                   (root grid, above the boundary: saves a column)
row 1:  [Boundary: subscription / VPC / cluster]
           row 0: [App tier] [AI tier] [Ingestion]
           row 1: [Data tier] [Monitor]
```

- Entry point (user, client) above the boundary at the column of the node it calls; the engine aligns it and the edge enters straight down.
- Inside a tier, nodes connected by labelled edges share a row (`web -> api` side by side); nodes called by the same caller stack in a column (`openai` over `search`).
- Producers face their consumers: a pipeline feeding the AI tier sits on the side of the AI tier away from the app tier, so edges arrive from both sides instead of crossing.
- Ops/observability goes in the last row; its edges are `async`.
- Number the request path with `step` (1..n) and mark it `primary`.

### Hub pattern (agent loops, orchestration)

Use for an orchestrator or LLM with tools, memory, environment and an evaluator (concept preset). For a radial map of one thing and many related things, use the [hub](hub.md) layout instead.

```
row 0:            [Memory]        [Answer]
row 1:  [Task] -> [Orchestrator] <-> [Evaluator]
row 2:            [Tools]    ->   [Environment]
```

- The main path runs straight through the middle row: input terminal, core actors, output.
- Supporting nodes sit directly above or below the core node they serve.
- Put the output above or below the last core node rather than extending the row (keeps the aspect under the limit).
- Feedback edges (`observation`, `feedback`) are `optional`; one edge per direction.

### Pipeline (data / ML / CI)

Use for staged flows with a branch and a loop back.

```
row 0:  [Data platform: 2x2]  [Training: a -> b -> c]
row 1:                        [Serving: monitor <- online   batch]
```

- Stages are groups; a long chain inside a group runs as a row, and a 4-step chain folds into a 2x2 (`events -> lake` on row 0, `features -> store` on row 1) with the hand-off node placed next to the next stage.
- Branch outputs (deploy to batch and online) go in the row below the branching node.
- The loop back (retrain, rollback) is `optional` and runs up the side.

## Reads well when

- The entry point is easy to find and the main request path reads in one direction to the output.
- Tiers and boundaries match real scopes (subscription, VPC, trust boundary), and related nodes sit together.
- Edges are short and straight with no avoidable crossings; supporting traffic (telemetry, feedback) is dashed.

## Example

- [tiered-azure-rag.json](../examples/tiered-azure-rag.json): tiered reference architecture
- [hub-agent-loop.json](../examples/hub-agent-loop.json): hub pattern on the grid
- [pipeline-ml.json](../examples/pipeline-ml.json): pipeline
