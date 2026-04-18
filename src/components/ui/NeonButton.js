import { motion } from "framer-motion";
import { theme } from "../../theme";

export function NeonButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  style: customStyle,
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      onClick={onClick}
      disabled={isDisabled}
      whileHover={isDisabled ? {} : { scale: 1.03 }}
      whileTap={isDisabled ? {} : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: "12px 24px",
        fontSize: 14,
        fontWeight: 600,
        fontFamily: "inherit",
        color: "#fff",
        background: isDisabled
          ? theme.surfaceHover
          : "linear-gradient(135deg, #3b82f6 0%, #7c3aed 50%, #3b82f6 100%)",
        backgroundSize: "200% 100%",
        border: "none",
        borderRadius: 10,
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 0.6 : 1,
        boxShadow: "0 0 15px rgba(59,130,246,0.3)",
        overflow: "hidden",
        ...customStyle,
      }}
      {...props}
    >
      {/* Shimmer overlay */}
      {!isDisabled && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)",
            animation: "neonShimmer 2.5s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
      )}
      {loading ? (
        <span
          style={{
            width: 16,
            height: 16,
            border: "2px solid rgba(255,255,255,0.3)",
            borderTop: "2px solid #fff",
            borderRadius: "50%",
            animation: "spin 0.6s linear infinite",
          }}
        />
      ) : (
        children
      )}
    </motion.button>
  );
}
