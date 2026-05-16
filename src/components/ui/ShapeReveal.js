import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.23, 0.86, 0.39, 0.96];

function pillStyle(gradient) {
  return {
    width: "140vmax",
    height: "62vmax",
    borderRadius: "50%",
    background: `linear-gradient(90deg, ${gradient}, transparent)`,
    border: "2px solid rgba(255,255,255,0.15)",
    backdropFilter: "blur(2px)",
    WebkitBackdropFilter: "blur(2px)",
    boxShadow: "0 8px 32px 0 rgba(255,255,255,0.08)",
    position: "relative",
    overflow: "hidden",
  };
}

function InnerShine() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18), transparent 70%)",
        pointerEvents: "none",
      }}
    />
  );
}

export function ShapeReveal({ onRevealDone }) {
  const [show, setShow] = useState(true);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="shape-reveal"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            pointerEvents: "none",
            overflow: "hidden",
            background: "#050510",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onAnimationComplete={() => {
            if (!show && onRevealDone) onRevealDone();
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              top: "-20%",
              left: "-20%",
              transformOrigin: "center",
              ...pillStyle("rgba(99, 102, 241, 0.55)"),
            }}
            initial={{ y: 0, rotate: -8, opacity: 1 }}
            animate={{ y: "-120%", rotate: -16, opacity: 0 }}
            transition={{
              duration: 0.9,
              ease: EASE,
              opacity: { duration: 0.4, delay: 0.5 },
            }}
          >
            <InnerShine />
          </motion.div>

          <motion.div
            style={{
              position: "absolute",
              bottom: "-20%",
              right: "-20%",
              transformOrigin: "center",
              ...pillStyle("rgba(168, 85, 247, 0.55)"),
            }}
            initial={{ y: 0, rotate: 8, opacity: 1 }}
            animate={{ y: "120%", rotate: 16, opacity: 0 }}
            transition={{
              duration: 0.9,
              ease: EASE,
              opacity: { duration: 0.4, delay: 0.5 },
            }}
            onAnimationComplete={() => {
              setShow(false);
              if (onRevealDone) onRevealDone();
            }}
          >
            <InnerShine />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
