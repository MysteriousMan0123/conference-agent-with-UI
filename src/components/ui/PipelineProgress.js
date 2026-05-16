import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { theme } from "../../theme";

const STEPS = [
  { id: "upload", label: "Extract" },
  { id: "enrichment", label: "Enrich" },
  { id: "lifecycle", label: "Lifecycle" },
  { id: "verification", label: "Verify" },
  { id: "results", label: "Export" },
];

function deriveState(activePage, extractedContacts, enrichedData) {
  const activeIdx = STEPS.findIndex((s) => s.id === activePage);
  const done = [
    extractedContacts.length > 0,
    enrichedData.some((d) => d.email || d.domain),
    enrichedData.some((d) => d.lifecycle_stage),
    enrichedData.some((d) => d.zb_status),
    false,
  ];
  return { activeIdx: activeIdx === -1 ? 0 : activeIdx, done };
}

export function PipelineProgress({
  activePage,
  extractedContacts,
  enrichedData,
}) {
  const { activeIdx, done } = deriveState(
    activePage,
    extractedContacts,
    enrichedData,
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 0,
        marginBottom: 28,
        padding: "14px 20px",
        background: "rgba(10,10,20,0.45)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        flexWrap: "wrap",
      }}
    >
      {STEPS.map((step, i) => {
        const isDone = done[i] && i !== activeIdx;
        const isCurrent = i === activeIdx;
        const isUpcoming = !isDone && !isCurrent;

        const circleBg = isDone
          ? theme.success
          : isCurrent
            ? theme.accent
            : "transparent";
        const circleBorder = isDone
          ? theme.success
          : isCurrent
            ? theme.accent
            : "rgba(255,255,255,0.15)";
        const circleShadow = isCurrent
          ? "0 0 16px rgba(59,130,246,0.55)"
          : isDone
            ? "0 0 10px rgba(34,197,94,0.35)"
            : "none";
        const labelColor = isUpcoming
          ? "rgba(255,255,255,0.35)"
          : isCurrent
            ? "#fff"
            : "rgba(255,255,255,0.75)";
        const labelWeight = isCurrent ? 600 : 500;

        const connectorColor = done[i]
          ? "rgba(34,197,94,0.5)"
          : "rgba(255,255,255,0.08)";

        return (
          <div
            key={step.id}
            style={{
              display: "flex",
              alignItems: "center",
              flex: i < STEPS.length - 1 ? 1 : "none",
              minWidth: i < STEPS.length - 1 ? 110 : "auto",
            }}
          >
            <motion.div
              initial={false}
              animate={{
                scale: isCurrent ? 1.05 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: circleBg,
                  border: `1.5px solid ${circleBorder}`,
                  boxShadow: circleShadow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  flexShrink: 0,
                  transition: "all 0.35s ease",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {isDone ? <Check size={12} strokeWidth={3} /> : i + 1}
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: labelWeight,
                  color: labelColor,
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                  transition: "color 0.3s ease",
                }}
              >
                {step.label}
              </span>
            </motion.div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  margin: "0 12px",
                  background: connectorColor,
                  borderRadius: 1,
                  transition: "background 0.35s ease",
                  minWidth: 20,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
