import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { theme } from "../../theme";
import { S } from "../../styles";

const SIZE = 140;
const STROKE = 10;
const GAP = 4;

function Ring({ pct, color, radius, delay, inView }) {
  const c = 2 * Math.PI * radius;
  const target = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return (
    <motion.circle
      cx={SIZE / 2}
      cy={SIZE / 2}
      r={radius}
      fill="none"
      stroke={color}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeDasharray={c}
      initial={{ strokeDashoffset: c }}
      animate={inView ? { strokeDashoffset: target } : { strokeDashoffset: c }}
      transition={{ duration: 1.1, ease: "easeOut", delay }}
      style={{
        transform: "rotate(-90deg)",
        transformOrigin: "50% 50%",
        filter: `drop-shadow(0 0 6px ${color}55)`,
      }}
    />
  );
}

function Counter({ value, inView }) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.2,
      ease: "easeOut",
      delay: 0.3,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, inView, mv]);

  return <>{display}</>;
}

export function SuccessDonut({ extraction, enrichment, verification }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const overall = Math.round((extraction + enrichment + verification) / 3);

  const items = [
    {
      label: "Extraction",
      pct: Math.round(extraction),
      color: theme.accent,
      radius: SIZE / 2 - STROKE / 2 - 2,
      delay: 0,
    },
    {
      label: "Enrichment",
      pct: Math.round(enrichment),
      color: theme.warning,
      radius: SIZE / 2 - STROKE / 2 - (STROKE + GAP) - 2,
      delay: 0.15,
    },
    {
      label: "Verification",
      pct: Math.round(verification),
      color: theme.success,
      radius: SIZE / 2 - STROKE / 2 - 2 * (STROKE + GAP) - 2,
      delay: 0.3,
    },
  ];

  return (
    <div
      ref={ref}
      style={{
        ...S.card,
        display: "flex",
        alignItems: "center",
        gap: 32,
        background: "rgba(18, 18, 26, 0.6)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        marginBottom: 24,
      }}
    >
      <div style={{ position: "relative", width: SIZE, height: SIZE, flexShrink: 0 }}>
        <svg width={SIZE} height={SIZE}>
          {items.map((it) => (
            <circle
              key={`bg-${it.label}`}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={it.radius}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={STROKE}
            />
          ))}
          {items.map((it) => (
            <Ring
              key={it.label}
              pct={it.pct}
              color={it.color}
              radius={it.radius}
              delay={it.delay}
              inView={inView}
            />
          ))}
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>
            <Counter value={overall} inView={inView} />%
          </div>
          <div
            style={{
              fontSize: 9,
              color: theme.textDim,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginTop: 2,
            }}
          >
            Quality
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.text,
            marginBottom: 4,
          }}
        >
          Pipeline Success Rates
        </div>
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, x: -8 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 12,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: it.color,
                boxShadow: `0 0 8px ${it.color}88`,
                flexShrink: 0,
              }}
            />
            <span style={{ color: theme.textMuted, flex: 1 }}>{it.label}</span>
            <span style={{ color: it.color, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
              {it.pct}%
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
