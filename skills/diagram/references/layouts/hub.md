# hub

One centre node with spokes on one or two rings.

## Use when

One thing at the centre with many related things around it: a session and the surfaces that drive it, an agent and its tools, a platform and its governance.

## Fields

- `center` names the centre node; every other node is a spoke on ring 1, or on an outer ring with `ring: 2`. At least 2 ring-1 spokes, at most 14 spokes.
- Spokes spread evenly from 12 o'clock; ring 2 starts half a step round so its nodes sit between inner spokes.
- Centre↔spoke edges are straight; spoke↔spoke edges bow outward.
- Optional `rings: [{ring, label}]` (label 28 chars or fewer) draws a dashed track through that ring with its label in the widest free arc; a ring must have nodes to be labelled.
- `groups` are rejected.

## Composition

- The centre is the shared thing (`role: "core"`); ring 1 holds the peers (4–8 read best); ring 2 holds the context they run in or are governed by.
- Draw only the edges that carry meaning; label one representative edge ("drives") rather than all.
- Use `status` on spokes that are in preview so the map stays honest as products change.

## Reads well when

- The centre is clearly the subject, and every spoke is clearly about it.
- Ring 1 and ring 2 read as different kinds of thing (peers, then the context they run in).
- Only the edges that carry meaning are drawn.

## Example

- [hub-surfaces.json](../examples/hub-surfaces.json)
