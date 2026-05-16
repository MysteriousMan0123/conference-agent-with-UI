import { useEffect, useState } from "react";
import { LightningBackground } from "./LightningBackground";

export function AuthBackgroundLayer() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [visible]);

  return (
    <>
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.45,
          overflow: "hidden",
        }}
      >
        <LightningBackground
          hue={230}
          xOffset={0}
          speed={1.2}
          intensity={0.5}
          size={2}
        />
      </div>
      <div
        aria-hidden
        style={{
          position: "fixed",
          pointerEvents: "none",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.22), rgba(139,92,246,0.14), transparent 65%)",
          filter: "blur(80px)",
          transform: `translate(${pos.x - 250}px, ${pos.y - 250}px)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 220ms ease",
          willChange: "transform",
          zIndex: 1,
          top: 0,
          left: 0,
        }}
      />
    </>
  );
}
