import { motion } from "framer-motion";

const ACCENT_GLOW = {
  "#e4e4e7": "rgba(255,255,255,0.06)",
  "#22c55e": "rgba(34,197,94,0.12)",
  "#3b82f6": "rgba(59,130,246,0.12)",
  "#f59e0b": "rgba(245,158,11,0.12)",
  "#ef4444": "rgba(239,68,68,0.12)",
};

export function StatCard({ label, value, color = "#e4e4e7", i = 0 }) {
  const glow = ACCENT_GLOW[color] || "rgba(255,255,255,0.06)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.08, ease: [0.25, 0.4, 0.25, 1] }}
      whileHover={{
        y: -3,
        borderColor: "rgba(255,255,255,0.22)",
        transition: { type: "spring", stiffness: 300, damping: 22 },
      }}
      style={{
        position: "relative",
        background: "rgba(10,10,20,0.5)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14,
        padding: "18px 22px",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -40,
          left: -40,
          width: 180,
          height: 180,
          background: `radial-gradient(circle, ${glow}, transparent 65%)`,
          filter: "blur(40px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.5)",
            marginTop: 3,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </div>
      </div>
    </motion.div>
  );
}
