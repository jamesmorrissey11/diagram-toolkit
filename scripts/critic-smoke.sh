#!/usr/bin/env bash
# Smoke test for the diagram-critic agent, in two cases:
#   defect: it must SEE the PNG and report the planted defects
#           (isolated "obs" node -> balanced fail; "e5" crossing the serving tier -> routing fail).
#   matrix: given a lint-clean matrix and its layout reference, it must mark routing and grouping n/a
#           and report no flow, routing, grouping or labels defects (graph criteria must not misfire).
# Needs Copilot auth and the plugin installed (copilot plugin install jamesmorrissey11/diagram-toolkit),
# or pass a plugin directory to load instead:  scripts/critic-smoke.sh [<plugin dir>]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$(mktemp -d)"
PLUGIN_ARGS=()
[ -n "${1:-}" ] && PLUGIN_ARGS=(--plugin-dir "$(cd "$1" && pwd)")
critic() { copilot -p "$1" --agent diagram-toolkit:diagram-critic ${PLUGIN_ARGS[@]+"${PLUGIN_ARGS[@]}"} --allow-all-tools --allow-all-paths 2>&1; }

node "$ROOT/skills/diagram/engine/cli.mjs" build "$ROOT/test/critic/defect.json" --out "$OUT/defect" >/dev/null || true
REPLY="$(critic "Review this diagram. PNG: $OUT/defect.png  Spec: $ROOT/test/critic/defect.json  Brief: RAG overview for a docs page. displayWidth: 1200. No previous PNG.")"
echo "$REPLY" | grep -q '"balanced": "fail"' && echo "$REPLY" | grep -q '"obs"' && echo "$REPLY" | grep -q '"e5"' \
  && echo "critic smoke (defect): PASS" || { echo "$REPLY"; echo "critic smoke (defect): FAIL"; exit 1; }

cp "$ROOT/test/fixtures/layout-matrix.json" "$OUT/matrix.json"
node "$ROOT/skills/diagram/engine/cli.mjs" build "$OUT/matrix.json" >/dev/null
REPLY="$(critic "Review this diagram. PNG: $OUT/matrix.png  Spec: $OUT/matrix.json  Layout reference: $ROOT/skills/diagram/references/layouts/matrix.md (view it)  Brief: which Copilot customizations work on which surface, for a docs page. displayWidth: 1200. No previous PNG.")"
node -e '
  const t = process.argv[1], s = t.indexOf("{"), e = t.lastIndexOf("}");
  const r = JSON.parse(t.slice(s, e + 1)), bad = [];
  for (const k of ["routing", "grouping"]) if (r.rubric[k] !== "n/a") bad.push(`${k} is ${r.rubric[k]}, expected n/a`);
  for (const d of r.defects || []) if (["flow", "routing", "grouping", "labels"].includes(d.rubric)) bad.push(`unexpected ${d.rubric} defect: ${d.observation}`);
  if (bad.length) { console.log(bad.join("\n")); process.exit(1); }' "$REPLY" \
  && echo "critic smoke (matrix): PASS" || { echo "$REPLY"; echo "critic smoke (matrix): FAIL"; exit 1; }
