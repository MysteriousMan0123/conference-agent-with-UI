import { motion, AnimatePresence } from "framer-motion";
import { theme } from "../theme";
import { S } from "../styles";

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 3, marginLeft: 8, paddingTop: 5 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: theme.accent,
            animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function StepLoader({ steps, currentStep, title }) {
  return (
    <div style={S.loaderCard}>
      {title && (
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.textMuted,
            marginBottom: 16,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          {title}
        </div>
      )}
      <AnimatePresence>
      {steps.map((step, i) => {
        const isDone = i < currentStep;
        const isCurrent = i === currentStep;
        const iconColor = isDone
          ? theme.success
          : isCurrent
            ? theme.accent
            : theme.textDim;
        const iconBg = isDone
          ? "rgba(34,197,94,0.12)"
          : isCurrent
            ? theme.accentGlow
            : "transparent";
        const iconBorder = isDone
          ? theme.success
          : isCurrent
            ? theme.accent
            : theme.border;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              marginBottom: i < steps.length - 1 ? 2 : 0,
              position: "relative",
              paddingBottom: i < steps.length - 1 ? 14 : 0,
            }}
          >
            {i < steps.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  left: 11,
                  top: 24,
                  width: 2,
                  bottom: 0,
                  background: isDone
                    ? "rgba(34,197,94,0.25)"
                    : "rgba(255,255,255,0.05)",
                  transition: "background 0.4s ease",
                }}
              />
            )}
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 11,
                fontWeight: 700,
                color: iconColor,
                background: iconBg,
                border: `1.5px solid ${iconBorder}`,
                transition: "all 0.35s ease",
                position: "relative",
                zIndex: 1,
              }}
            >
              {isDone ? (
                <span style={{ fontSize: 11 }}>✓</span>
              ) : isCurrent ? (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    border: `2px solid ${theme.accent}`,
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    animation: "spin 0.75s linear infinite",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: theme.border,
                  }}
                />
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                paddingTop: 3,
                fontSize: 13,
                fontWeight: isCurrent ? 600 : 400,
                color: isDone
                  ? theme.success
                  : isCurrent
                    ? theme.text
                    : theme.textDim,
                transition: "color 0.35s ease",
                lineHeight: 1.4,
              }}
            >
              {step}
              {isCurrent && <TypingDots />}
            </div>
          </motion.div>
        );
      })}
      </AnimatePresence>
    </div>
  );
}
