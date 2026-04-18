import { theme } from "../../theme";

const AURORA_CSS = `
  @keyframes auroraMove1 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -20px) scale(1.1); }
    66% { transform: translate(-20px, 15px) scale(0.95); }
  }
  @keyframes auroraMove2 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(-40px, 20px) scale(1.05); }
    66% { transform: translate(25px, -30px) scale(1.1); }
  }
  @keyframes auroraMove3 {
    0%, 100% { transform: translate(0, 0) scale(1.05); }
    33% { transform: translate(20px, 25px) scale(0.95); }
    66% { transform: translate(-30px, -15px) scale(1.1); }
  }
`;

const blobs = [
  {
    color: "rgba(59, 130, 246, 0.15)",
    width: 500,
    height: 350,
    top: "10%",
    left: "20%",
    animation: "auroraMove1 8s ease-in-out infinite",
  },
  {
    color: "rgba(124, 58, 237, 0.12)",
    width: 450,
    height: 400,
    top: "20%",
    left: "50%",
    animation: "auroraMove2 10s ease-in-out infinite",
  },
  {
    color: "rgba(59, 130, 246, 0.1)",
    width: 400,
    height: 300,
    top: "30%",
    left: "35%",
    animation: "auroraMove3 12s ease-in-out infinite",
  },
];

export function AuroraHero({ children }) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
        overflow: "hidden",
      }}
    >
      <style>{AURORA_CSS}</style>

      {/* Aurora blobs */}
      {blobs.map((blob, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: blob.width,
            height: blob.height,
            top: blob.top,
            left: blob.left,
            background: `radial-gradient(ellipse, ${blob.color} 0%, transparent 70%)`,
            borderRadius: "50%",
            filter: "blur(40px)",
            animation: blob.animation,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Content renders above the aurora */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
