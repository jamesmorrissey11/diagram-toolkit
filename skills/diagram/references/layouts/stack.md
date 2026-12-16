# stack

Ordered bands of chips drawn top to bottom, with optional side rails.

## Use when

Ordered layers: defense in depth, adapter layers, capability tiers.

## Fields

- `groups` (2–8, no nesting) are bands drawn top to bottom in spec order; every node names its band in `group` and is drawn as a chip (chips wrap).
- Edges are rejected: order carries the meaning.
- Optional `rails: [{label, from, to}]` (label 24 chars or fewer) draw side bars for cross-cutting concerns, spanning bands `from`..`to` (`from` is the upper band).

## Composition

- Name each band by the question it answers ("Steer (before generation)").
- 3–4 chips per band; one or two rails at most.

## Reads well when

- The order of the bands carries the meaning, read top to bottom.
- Each band's name says what that layer does, and its chips are short.
- Each rail clearly spans the bands it applies to.

## Example

- [stack-defense.json](../examples/stack-defense.json)
