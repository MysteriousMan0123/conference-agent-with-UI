import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme, GLOBAL_CSS } from "../theme";
import { S } from "../styles";

const FEATURES = [
  {
    title: "Smart Extraction",
    description:
      "Drop a PDF or photo. OCR extracts names, titles, and companies automatically.",
    iconPath:
      "M3 7V5a2 2 0 0 1 2-2h2 M17 3h2a2 2 0 0 1 2 2v2 M21 17v2a2 2 0 0 1-2 2h-2 M7 21H5a2 2 0 0 1-2-2v-2 M8 12h8 M12 8v8",
  },
  {
    title: "Apollo Enrichment",
    description:
      "Find verified emails, phone numbers, and LinkedIn profiles for every contact.",
    iconPath:
      "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M21 21l-4.35-4.35",
  },
  {
    title: "Lifecycle Intelligence",
    description:
      "Instantly see which contacts are already customers, leads, or new prospects in HubSpot.",
    iconPath:
      "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
  },
  {
    title: "Email Verification",
    description:
      "ZeroBounce validates every email before you hit send. No more bounces.",
    iconPath:
      "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9 M22 6l-10 7L2 6 M16 18l2 2 4-4",
  },
];

const PIPELINE_STEPS = ["Upload", "Extract", "Enrich", "Verify", "Export"];

function FeatureIcon({ path }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        color: theme.text,
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <style>{GLOBAL_CSS}</style>

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        {/* Background glow effect */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 400,
            background:
              "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "inline-block",
            padding: "6px 16px",
            borderRadius: 20,
            border: `1px solid ${theme.border}`,
            fontSize: 12,
            fontWeight: 600,
            color: theme.textMuted,
            marginBottom: 32,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            background: theme.surface,
          }}
        >
          Powered by n8n + Apollo + HubSpot + ZeroBounce
        </div>

        <h1
          style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: 20,
            maxWidth: 800,
            background: theme.gradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            position: "relative",
          }}
        >
          Turn Conference Badges Into Qualified Leads
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: theme.textMuted,
            maxWidth: 600,
            lineHeight: 1.6,
            marginBottom: 40,
            position: "relative",
          }}
        >
          Upload attendee lists, and let AI extract, enrich, verify, and score
          every contact — in minutes, not days.
        </p>
        <button
          style={{
            ...S.btn("primary"),
            padding: "14px 32px",
            fontSize: 16,
            borderRadius: 10,
            position: "relative",
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
          }}
          onClick={() => navigate("/dashboard")}
        >
          Launch Pipeline →
        </button>
      </section>

      {/* Feature Cards */}
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 48,
          }}
        >
          <h2
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            Everything You Need, Automated
          </h2>
          <p
            style={{
              fontSize: 15,
              color: theme.textMuted,
              maxWidth: 500,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Four powerful steps that turn raw conference data into a verified,
            enriched contact database.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                background: "rgba(18, 18, 26, 0.6)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: `1px solid ${theme.border}`,
                borderRadius: 14,
                padding: 28,
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: theme.accentGlow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                  color: theme.accent,
                }}
              >
                <FeatureIcon path={f.iconPath} />
              </div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: theme.textMuted,
                  lineHeight: 1.6,
                }}
              >
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline Visualization */}
      <section
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "40px 24px 80px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 12,
            letterSpacing: "-0.02em",
          }}
        >
          From Raw Lists to Verified Contacts
        </h2>
        <p
          style={{
            fontSize: 14,
            color: theme.textMuted,
            marginBottom: 40,
            maxWidth: 450,
            margin: "0 auto 40px",
            lineHeight: 1.6,
          }}
        >
          A fully automated pipeline that handles the tedious work so you can
          focus on closing deals.
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
            flexWrap: "wrap",
          }}
        >
          {PIPELINE_STEPS.map((step, i) => (
            <div
              key={step}
              style={{ display: "flex", alignItems: "center" }}
            >
              <div
                style={{
                  padding: "12px 24px",
                  background: theme.accentGlow,
                  border: "1px solid rgba(59, 130, 246, 0.2)",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  color: theme.accent,
                  whiteSpace: "nowrap",
                }}
              >
                {step}
              </div>
              {i < PIPELINE_STEPS.length - 1 && (
                <svg
                  width="32"
                  height="12"
                  viewBox="0 0 32 12"
                  fill="none"
                  style={{ margin: "0 4px", flexShrink: 0 }}
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="24"
                    y2="6"
                    stroke={theme.border}
                    strokeWidth="2"
                  />
                  <path
                    d="M24 2 L30 6 L24 10"
                    stroke={theme.border}
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "40px 24px 60px",
          borderTop: `1px solid ${theme.border}`,
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        <h3
          style={{
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 12,
            letterSpacing: "-0.02em",
          }}
        >
          Ready to automate your conference follow-ups?
        </h3>
        <p
          style={{
            fontSize: 14,
            color: theme.textMuted,
            marginBottom: 28,
            lineHeight: 1.6,
          }}
        >
          Stop spending hours manually researching contacts. Let the pipeline do
          the heavy lifting.
        </p>
        <button
          style={{
            ...S.btn("primary"),
            padding: "14px 32px",
            fontSize: 16,
            borderRadius: 10,
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
          }}
          onClick={() => navigate("/dashboard")}
        >
          Get Started →
        </button>
      </section>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "20px 24px 40px",
          fontSize: 12,
          color: theme.textDim,
        }}
      >
        <span
          style={{ cursor: "pointer", color: theme.accent }}
          onClick={async () => {
            await signOut();
            navigate("/login");
          }}
        >
          Sign out
        </span>
      </div>
    </div>
  );
}
