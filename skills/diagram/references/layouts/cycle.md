# cycle

The steps of a repeating loop on a ring, clockwise from 12 o'clock, joined by curved arcs, optionally around a centre node.

## Use when

A repeating loop of 3–8 steps, optionally around an actor or store: agent loops, build/test/repair, OODA, review cycles.

## Fields

- The nodes (except `hub`) are the steps of the loop, in order, placed clockwise from 12 o'clock (3–8 steps).
- `hub`: optional id of the centre node.
- Edges between consecutive steps are implied when missing (ids `cycle-<from>-<to>`); give one to label it (e.g. `"Repeat"` on the closing arc). Edges between non-consecutive steps are rejected; edges to/from the hub are straight spokes.
- `groups` are rejected.
- Lint: every consecutive pair of steps must be joined in the drawn scene, or the build fails (`cycle-gap`).

## Composition

- List the steps in loop order; the first is drawn at 12 o'clock. 5–7 steps read best; badges number them.
- Put the actor or store that the loop revolves around in the centre (`hub`), with at most two spokes (e.g. memory read at Plan, written at Update docs).
- Label only the closing arc ("Repeat") unless a transition needs a verb.
- Explain *why* in 2–4 `callouts` with `refs`; they sit beside the ring, or below it when the page is narrow.

## Reads well when

- It reads as a loop at a glance, and the start (12 o'clock, badge 1) is obvious.
- The steps go clockwise in order and the ring has no gaps.
- The centre is the thing the loop revolves around, not another step.

## Example

- [cycle-agent-loop.json](../examples/cycle-agent-loop.json)
