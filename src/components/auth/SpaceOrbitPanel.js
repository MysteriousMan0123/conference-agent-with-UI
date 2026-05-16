import { motion } from "framer-motion";
import { Users, Mail, Calendar, Building, Globe } from "lucide-react";
import { theme } from "../../theme";

const ORBITS = [
  { Icon: Users, size: 34, radius: 110, duration: 22, reverse: false, start: 0 },
  { Icon: Mail, size: 30, radius: 110, duration: 22, reverse: false, start: 180 },
  { Icon: Calendar, size: 40, radius: 190, duration: 28, reverse: false, start: 60 },
  { Icon: Building, size: 38, radius: 190, duration: 28, reverse: true, start: 240 },
  { Icon: Globe, size: 36, radius: 280, duration: 34, reverse: true, start: 0 },
  { Icon: Users, size: 32, radius: 280, duration: 34, reverse: false, start: 150 },
];

const RINGS = 11;
const MAIN_SIZE = 110;

export function SpaceOrbitPanel({ title = "Conference\nAgent" }) {
  return (
    <div
      aria-hidden
      style={{
        position: "relative",
        flex: 1,
        minHeight: "100vh",
        overflow: "hidden",
        background: "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          fontSize: "clamp(48px, 6.5vw, 92px)",
          fontWeight: 700,
          letterSpacing: "-0.035em",
          lineHeight: 0.95,
          textAlign: "center",
          whiteSpace: "pre-line",
          background:
            "linear-gradient(180deg, rgba(228,228,231,0.95) 0%, rgba(228,228,231,0.06) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          pointerEvents: "none",
          zIndex: 1,
          padding: "0 16px",
        }}
      >
        {title}
      </div>

      {Array.from({ length: RINGS }).map((_, i) => {
        const size = MAIN_SIZE + i * 70;
        const opacity = Math.max(0.42 - i * 0.028, 0.06);
        return (
          <div
            key={`ring-${i}`}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1px ${i === RINGS - 1 ? "dashed" : "solid"} rgba(228,228,231,${0.12 + i * 0.036})`,
              background: "rgba(228,228,231,0.012)",
              opacity,
              transform: "translate(-50%, -50%)",
              animation: `ripple 3.4s ease-in-out ${i * 0.08}s infinite`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
        );
      })}

      {ORBITS.map((o, i) => {
        const fromDeg = o.start + (o.reverse ? 360 : 0);
        const toDeg = o.start + (o.reverse ? 0 : 360);
        return (
          <motion.div
            key={`orbit-${i}`}
            initial={{ rotate: fromDeg }}
            animate={{ rotate: toDeg }}
            transition={{
              duration: o.duration,
              ease: "linear",
              repeat: Infinity,
            }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 0,
              height: 0,
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            <motion.div
              initial={{ rotate: -fromDeg }}
              animate={{ rotate: -toDeg }}
              transition={{
                duration: o.duration,
                ease: "linear",
                repeat: Infinity,
              }}
              style={{
                position: "absolute",
                left: o.radius,
                top: 0,
                width: o.size,
                height: o.size,
                marginLeft: -o.size / 2,
                marginTop: -o.size / 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "rgba(18,18,26,0.85)",
                border: `1px solid ${theme.border}`,
                color: theme.accent,
                boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                backdropFilter: "blur(6px)",
              }}
            >
              <o.Icon size={Math.floor(o.size * 0.55)} strokeWidth={1.6} />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
