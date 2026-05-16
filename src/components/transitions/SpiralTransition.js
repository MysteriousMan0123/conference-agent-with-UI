import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SpiralAnimation } from "./SpiralAnimation";
import { theme } from "../../theme";

function LoadingCaption() {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const id = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 400);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 0.8, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
      style={{
        position: "absolute",
        top: "58%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 1,
        fontFamily: "'DM Sans', system-ui, sans-serif",
        fontSize: 15,
        fontWeight: 500,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      <motion.span
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          display: "inline-block",
          background: theme.gradient,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Initializing Conference Agent
        <span
          style={{
            display: "inline-block",
            width: "1.6em",
            textAlign: "left",
          }}
        >
          {dots}
        </span>
      </motion.span>
    </motion.div>
  );
}

export function SpiralTransition({ show, duration = 3.5, onComplete }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="spiral-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "black",
            pointerEvents: "auto",
            overflow: "hidden",
          }}
        >
          <SpiralAnimation duration={duration} onComplete={onComplete} />
          <LoadingCaption />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
