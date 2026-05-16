import { useState } from "react";
import { theme } from "../../theme";

export function CursorGlowPanel({ children }) {
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px",
        background: "transparent",
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: 420,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function GlowInput({ style, ...props }) {
  const [x, setX] = useState(0);
  const [hovering, setHovering] = useState(false);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setX(e.clientX - rect.left);
  };

  const stripe = (side) => ({
    position: "absolute",
    left: 0,
    right: 0,
    height: 2,
    pointerEvents: "none",
    zIndex: 3,
    [side]: 0,
    background: `radial-gradient(40px circle at ${x}px ${side === "top" ? "0px" : "2px"}, ${theme.accent}, transparent 70%)`,
    borderRadius:
      side === "top" ? "8px 8px 0 0" : "0 0 8px 8px",
    opacity: hovering ? 1 : 0,
    transition: "opacity 200ms ease",
  });

  return (
    <div
      style={{ position: "relative", width: "100%" }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <input
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "12px 14px",
          background: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: 8,
          color: theme.text,
          fontSize: 14,
          fontFamily: "inherit",
          outline: "none",
          boxSizing: "border-box",
          transition: "background 200ms ease, border-color 200ms ease",
          ...style,
        }}
        {...props}
      />
      <div style={stripe("top")} />
      <div style={stripe("bottom")} />
    </div>
  );
}
