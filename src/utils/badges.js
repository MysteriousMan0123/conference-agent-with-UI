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
  const s = (v || "").trim().toLowerCase();
  if (!s) return "gray";
  if (s === "customer") return "blue";
  if (s === "lead" || s === "prospect") return "yellow";
  if (s === "revival") return "violet";
  if (s === "subscriber") return "yellow";
  return "gray";
}
