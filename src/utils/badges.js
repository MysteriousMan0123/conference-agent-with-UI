export function zbColor(v) {
  if (!v) return "gray";
  if (v === "valid") return "green";
  if (v === "invalid") return "red";
  if (v === "catch-all") return "yellow";
  return "gray";
}

export function matchColor(v) {
  if (!v) return "gray";
  if (v === "Enriched") return "green";
  if (v === "Pending Waterfall") return "yellow";
  if (v === "No Match") return "red";
  return "gray";
}

export function lifecycleColor(v) {
  if (!v) return "gray";
  if (v === "customer") return "green";
  if (v === "lead") return "blue";
  if (v === "subscriber") return "yellow";
  return "gray";
}
