import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { theme } from "../../theme";
import { NeonButton } from "./NeonButton";

export function LandingNav({ onLaunch }) {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToId = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const linkStyle = {
    background: "none",
    border: "none",
    padding: 0,
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    fontWeight: 500,
    fontFamily: "inherit",
    cursor: "pointer",
    transition: "color 0.2s ease",
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 32px",
        background: scrolled ? "rgba(10,10,20,0.7)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? theme.border : "transparent"}`,
        transition:
          "background 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease",
      }}
    >
      <button
        onClick={scrollToTop}
        style={{
          border: "none",
          padding: 0,
          cursor: "pointer",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "inherit",
          background: theme.gradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Conference Agent
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <button
          onClick={() => scrollToId("features")}
          style={linkStyle}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.accent)}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
          }
        >
          Features
        </button>
        <button
          onClick={() => scrollToId("pipeline")}
          style={linkStyle}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.accent)}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
          }
        >
          Pipeline
        </button>
        <NeonButton
          onClick={onLaunch}
          style={{ padding: "8px 18px", fontSize: 13 }}
        >
          Get Started →
        </NeonButton>
        <button
          onClick={handleSignOut}
          style={{
            ...linkStyle,
            color: theme.textDim,
            fontSize: 13,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.accent)}
          onMouseLeave={(e) => (e.currentTarget.style.color = theme.textDim)}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
