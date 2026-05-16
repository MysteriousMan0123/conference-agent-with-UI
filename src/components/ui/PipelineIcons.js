import React from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  ScanLine,
  Search,
  Tag,
  Download,
} from "lucide-react";
import { theme } from "../../theme";

const ICON_SIZE = 26;
const CONTAINER = 38;

const baseContainer = {
  position: "relative",
  width: CONTAINER,
  height: CONTAINER,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.accent,
};

function UploadIcon({ inView }) {
  return (
    <motion.div
      style={baseContainer}
      animate={inView ? { y: [0, -3, 0], scale: [1, 1.06, 1] } : false}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <UploadCloud size={ICON_SIZE} />
    </motion.div>
  );
}

function ExtractIcon({ inView }) {
  return (
    <div style={{ ...baseContainer, overflow: "hidden" }}>
      <ScanLine size={ICON_SIZE} />
      <motion.div
        style={{
          position: "absolute",
          left: 4,
          right: 4,
          top: 0,
          height: 2,
          borderRadius: 1,
          background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
          boxShadow: `0 0 6px ${theme.accent}`,
          pointerEvents: "none",
        }}
        animate={inView ? { y: [4, CONTAINER - 6, 4] } : false}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function EnrichIcon({ inView }) {
  const rings = [0, 0.9];
  return (
    <div style={baseContainer}>
      <Search size={ICON_SIZE} />
      {rings.map((delay, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 18,
            height: 18,
            marginLeft: -9,
            marginTop: -9,
            borderRadius: "50%",
            border: `2px solid ${theme.accent}`,
            pointerEvents: "none",
          }}
          animate={inView ? { scale: [0.5, 2], opacity: [0.55, 0] } : false}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeOut",
            delay,
          }}
        />
      ))}
    </div>
  );
}

function LifecycleIcon({ inView }) {
  return (
    <div style={{ ...baseContainer, perspective: 400 }}>
      <motion.div
        style={{ display: "flex", transformStyle: "preserve-3d" }}
        animate={inView ? { rotateY: [0, 360] } : false}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          repeatDelay: 2.5,
          ease: "easeInOut",
        }}
      >
        <Tag size={ICON_SIZE} />
      </motion.div>
    </div>
  );
}

function VerifyIcon({ inView }) {
  return (
    <div style={baseContainer}>
      <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={theme.accent}
          strokeWidth="2"
          fill="none"
        />
        <motion.path
          d="M8 12.5 L11 15.5 L16.5 9"
          stroke={theme.accent}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: [0, 1, 1, 0] } : false}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            times: [0, 0.4, 0.9, 1],
            ease: "easeOut",
          }}
        />
      </svg>
    </div>
  );
}

function ExportIcon({ inView }) {
  return (
    <motion.div
      style={baseContainer}
      animate={inView ? { y: [0, 4, 0] } : false}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <Download size={ICON_SIZE} />
    </motion.div>
  );
}

const MAP = {
  upload: UploadIcon,
  extract: ExtractIcon,
  enrich: EnrichIcon,
  lifecycle: LifecycleIcon,
  verify: VerifyIcon,
  export: ExportIcon,
};

export function PipelineIcon({ anim, inView }) {
  const Cmp = MAP[anim];
  return Cmp ? <Cmp inView={inView} /> : null;
}
