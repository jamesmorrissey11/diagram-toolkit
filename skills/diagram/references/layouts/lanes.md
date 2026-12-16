# lanes

Swimlanes: one row per actor and one column per step, with phase bands, human gates and loop-backs.

## Use when

A process with actors, handoffs, human gates and loop-backs, where *who* does a step matters: delivery lifecycles, delegation, review cycles, promotion paths.

## Fields

- `lanes: [{id, label}]` (2–5 rows, label 24 chars or fewer), and every node has `lane` and `step` (column, 0..19; one node per lane/step cell).
- Nodes in different lanes may share a step: a handoff then drops vertically.
- Optional `phases: [{label, from, to}]` (label 24 chars or fewer) draw a band over step ranges; each range must contain at least one node's step.
- Forward edges route through the column gaps; `kind: "loop"` (and backward edges) return through the corridor between lanes, or outside the bands for returns longer than 3 columns. A backward edge not marked `loop` gets a warning.
- Width grows with steps: share steps across lanes to stay within `displayWidth`.
- `groups` are rejected.

## Composition

- One lane per actor (Human, Agent, Review & CI, Platform); 3–4 lanes read best.
- Columns are scarce (each costs ~200px): put a step and the handoff it causes in the **same** `step` so the arrow drops vertically.
- Human decisions are `role: "gate"` diamonds labelled as questions ("Merge?"), outgoing edge labelled "yes".
- Loop-backs are `kind: "loop"` with a short verb ("fix", "changes"). Keep at most three.
- A `phases` band names the stages over column ranges.

## Reads well when

- The lane makes it obvious who acts at each step, and handoffs drop straight between lanes.
- Human gates stand out as diamonds phrased as questions.
- The forward path reads left to right; loop-backs are few, dashed and labelled.

## Example

- [lanes-delivery.json](../examples/lanes-delivery.json)
