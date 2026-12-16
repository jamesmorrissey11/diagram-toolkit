# tree

A hierarchy from one root: an indented files list or a left-to-right branch tree.

## Use when

A hierarchy: files and folders, or a goal broken into drivers (driver and KPI trees).

## Fields

- Nodes name their `parent`; exactly one root (the node without a parent), no cycles.
- Edges are implied by `parent`; explicit edges are rejected. `groups` are rejected.
- `treeStyle: "files"` draws an indented list with connector lines (`sub` is the right-hand note); `"branch"` draws a left-to-right tree with implied parent→child edges (driver/KPI trees; put the measure in `sub`).
- In a files tree, `role` defaults to `item` (a text row), and a non-GA `status` chip sits after the text.

## Composition

- Files tree: show only the paths a reader must create; put the purpose in `sub` ("always on", "applyTo: **/*.py").
- Driver tree: goal on the left, outcomes, then the usage signals that move them; keep measures short ("median, ↓").

## Reads well when

- The root and each level are obvious, and siblings line up.
- Every row earns its place: only paths a reader must create, or drivers that move the goal.
- Notes in `sub` are short and consistent.

## Example

- [tree-files.json](../examples/tree-files.json): files tree
- [tree-driver.json](../examples/tree-driver.json): driver tree
