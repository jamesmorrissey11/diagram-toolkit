# matrix

A table of rows × columns whose cells hold glyphs or short text.

## Use when

A comparison of X × Y: surface × feature, platform × concept, capability support.

## Fields

- `rows` (16 or fewer) and `cols` (10 or fewer) of `{id, label}` (label 32 chars or fewer); ids are unique across both (letters, digits, `-`, `_`).
- `cells` maps `"rowId/colId"` to `yes` `no` `preview` `partial` (drawn as preset glyphs with an automatic key) or a short non-empty string (24 chars); omit a key to leave its cell blank.
- `nodes` and `edges` stay empty; `groups` are rejected.
- Lint: a cell whose text is not drawn fails the build; a row with no values is a warning.

## Composition

- Rows are the things being compared, columns the places they apply.
- Generate cells from a data source when the facts change often, and keep the source and date in the footer.

## Reads well when

- A reader can scan along a row or down a column without losing their place.
- The key explains every glyph, and no row is empty.
- Facts that change carry their source and date in the footer.

## Example

- [matrix-surfaces.json](../examples/matrix-surfaces.json)
