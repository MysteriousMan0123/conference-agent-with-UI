import { theme } from "../../theme";
import { ElegantShape } from "./ElegantShape";

export function HeroMeshBackground({ children }) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
        overflow: "hidden",
        background: "transparent",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.4,
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "80px",
            background: `linear-gradient(to bottom, ${theme.bg} 0%, transparent 100%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
          }}
        >
          <ElegantShape
            delay={0.3}
            width={600}
            height={140}
            rotate={12}
            gradient="rgba(99,102,241,0.15)"
            style={{ left: "-10%", top: "15%" }}
          />
          <ElegantShape
            delay={0.5}
            width={500}
            height={120}
            rotate={-15}
            gradient="rgba(244,63,94,0.15)"
            style={{ right: "-5%", top: "70%" }}
          />
          <ElegantShape
            delay={0.4}
            width={300}
            height={80}
            rotate={-8}
            gradient="rgba(139,92,246,0.18)"
            style={{ left: "5%", bottom: "5%" }}
          />
          <ElegantShape
            delay={0.6}
            width={200}
            height={60}
            rotate={20}
            gradient="rgba(59,130,246,0.18)"
            style={{ right: "15%", top: "10%" }}
          />
          <ElegantShape
            delay={0.7}
            width={150}
            height={40}
            rotate={-25}
            gradient="rgba(167,139,250,0.2)"
            style={{ left: "20%", top: "5%" }}
          />
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
