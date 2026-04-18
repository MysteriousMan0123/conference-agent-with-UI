import { motion } from "framer-motion";
import { theme } from "../../theme";

export function GlassButton({
  children,
  onClick,
  disabled = false,
  style: customStyle,
  ...props
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={
        disabled
          ? {}
          : {
              scale: 1.02,
              backgroundColor: "rgba(255,255,255,0.08)",
              borderColor: "rgba(59,130,246,0.4)",
              boxShadow: "0 0 15px rgba(59,130,246,0.15)",
            }
      }
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: "10px 20px",
        fontSize: 14,
        fontWeight: 600,
        fontFamily: "inherit",
        color: disabled ? theme.textDim : theme.text,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${theme.border}`,
        borderRadius: 8,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        overflow: "hidden",
        ...customStyle,
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
