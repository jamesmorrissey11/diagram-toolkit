# plot

Points placed on two ordinal axes.

## Use when

Positions on two independent dimensions: autonomy × approval, maturity, risk × effort.

## Fields

- `axes: {x: {label, ticks}, y: {label, ticks}}` with 2–6 ordinal ticks each (axis label 28 chars or fewer, each tick 20 or fewer).
- Every node has `at: [x, y]`: zero-based tick indices, with y growing upward. Nodes sharing a cell stack.
- Edges, if any, are straight arrows between points. `groups` are rejected.

## Composition

- Use when a single ladder would hide that two settings move independently.
- 3–6 points; add a callout for what applies everywhere.

## Reads well when

- Both axes are labelled and the direction of "more" is obvious on each.
- The points spread across the plane, showing that the two dimensions move independently.
- Each point is easy to find and read.

## Example

- [plot-autonomy.json](../examples/plot-autonomy.json)
