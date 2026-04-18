import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { theme, GLOBAL_CSS } from "../theme";
import { NeonButton } from "../components/ui/NeonButton";
import { AuroraHero } from "../components/ui/AuroraHero";
import { useTiltEffect } from "../hooks/useTiltEffect";
import { ScanLine, Search, Layers, MailCheck } from "lucide-react";

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const cardContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FEATURES = [
  {
    title: "Smart Extraction",
    description:
      "Drop a PDF or photo. OCR extracts names, titles, and companies automatically.",
    Icon: ScanLine,
  },
  {
    title: "Apollo Enrichment",
    description:
      "Find verified emails, phone numbers, and LinkedIn profiles for every contact.",
    Icon: Search,
  },
  {
    title: "Lifecycle Intelligence",
    description:
      "Instantly see which contacts are already customers, leads, or new prospects in HubSpot.",
    Icon: Layers,
  },
  {
    title: "Email Verification",
    description:
      "ZeroBounce validates every email before you hit send. No more bounces.",
    Icon: MailCheck,
  },
];

const PIPELINE_STEPS = ["Upload", "Extract", "Enrich", "Verify", "Export"];

function FeatureCard({ feature }) {
  const tilt = useTiltEffect(6);
  return (
    <motion.div
      variants={cardItem}
      style={{
        background: "rgba(18, 18, 26, 0.6)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
        padding: 28,
        cursor: "pointer",
        transition: "border-color 0.25s ease",
        transform: tilt.transform,
      }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={(e) => {
        tilt.handleMouseLeave();
        e.currentTarget.style.borderColor = theme.border;
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)";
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
        <feature.Icon size={22} />
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>
        {feature.title}
      </h3>
      <p style={{ fontSize: 14, color: theme.textMuted, lineHeight: 1.6 }}>
        {feature.description}
      </p>
    </motion.div>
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
      <AuroraHero>
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            variants={heroItem}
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
          </motion.div>

          <motion.h1
            variants={heroItem}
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
              textAlign: "center",
            }}
          >
            Turn Conference Badges Into Qualified Leads
          </motion.h1>
          <motion.p
            variants={heroItem}
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: theme.textMuted,
              maxWidth: 600,
              lineHeight: 1.6,
              marginBottom: 40,
              textAlign: "center",
            }}
          >
            Upload attendee lists, and let AI extract, enrich, verify, and score
            every contact — in minutes, not days.
          </motion.p>
          <motion.div variants={heroItem}>
            <NeonButton
              onClick={() => navigate("/dashboard")}
              style={{ padding: "14px 32px", fontSize: 16 }}
            >
              Launch Pipeline →
            </NeonButton>
          </motion.div>
        </motion.div>
      </AuroraHero>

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

        <motion.div
          variants={cardContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} feature={f} />
          ))}
        </motion.div>
      </section>

      {/* Pipeline Visualization */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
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
          className="pipeline-viz"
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
                  className="pipeline-arrow"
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
      </motion.section>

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
        <NeonButton
          onClick={() => navigate("/dashboard")}
          style={{ padding: "14px 32px", fontSize: 16 }}
        >
          Get Started →
        </NeonButton>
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
