import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { theme, GLOBAL_CSS } from "../theme";
import { NeonButton } from "../components/ui/NeonButton";
import { LandingNav } from "../components/ui/LandingNav";
import { HeroMeshBackground } from "../components/ui/HeroMeshBackground";
import { NeuralVortexBackground } from "../components/ui/NeuralVortexBackground";
import { GradientCard } from "../components/ui/GradientCard";
import { ContainerScroll } from "../components/ui/ContainerScroll";
import { PipelineIcon } from "../components/ui/PipelineIcons";
import { useTiltEffect } from "../hooks/useTiltEffect";
import { SpiralTransition } from "../components/transitions/SpiralTransition";
import { ScanLine, Search, Layers, MailCheck } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      delay: 0.5 + i * 0.2,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};
const cardContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const pipelineContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const pipelineStep = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 14 },
  },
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

const PIPELINE_STEPS = [
  { label: "Upload", anim: "upload" },
  { label: "Extract", anim: "extract" },
  { label: "Enrich", anim: "enrich" },
  { label: "Lifecycle", anim: "lifecycle" },
  { label: "Verify", anim: "verify" },
  { label: "Export", anim: "export" },
];

function FeatureCard({ feature }) {
  const tilt = useTiltEffect(6);
  return (
    <motion.div
      variants={cardItem}
      style={{
        background: "rgba(10, 10, 20, 0.5)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: 14,
        padding: 28,
        transition: "border-color 0.25s ease, background 0.25s ease",
        transform: tilt.transform,
      }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={(e) => {
        tilt.handleMouseLeave();
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: "rgba(139, 92, 246, 0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
          color: "#c4b5fd",
        }}
      >
        <feature.Icon size={22} />
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>
        {feature.title}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: "rgba(228, 228, 231, 0.72)",
          lineHeight: 1.6,
        }}
      >
        {feature.description}
      </p>
    </motion.div>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(false);
  const vizRef = useRef(null);
  const pipelineInView = useInView(vizRef, { margin: "-80px" });

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: theme.bg,
        color: theme.text,
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <style>{GLOBAL_CSS}</style>

      <NeuralVortexBackground />

      <div style={{ position: "relative", zIndex: 2 }}>
      <LandingNav onLaunch={() => setTransitioning(true)} />
      {/* Hero Section */}
      <HeroMeshBackground>
        <ContainerScroll dramatic fromTop>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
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
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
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
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "rgba(255, 255, 255, 0.85)",
              maxWidth: 600,
              lineHeight: 1.6,
              marginBottom: 40,
              textAlign: "center",
            }}
          >
            Upload attendee lists, and let AI extract, enrich, verify, and score
            every contact — in minutes, not days.
          </motion.p>
          <motion.div
            custom={3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <NeonButton
              onClick={() => setTransitioning(true)}
              style={{ padding: "14px 32px", fontSize: 16 }}
            >
              Launch Pipeline →
            </NeonButton>
          </motion.div>
        </div>
        </ContainerScroll>
      </HeroMeshBackground>

      {/* Feature Cards */}
      <section
        id="features"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 24px",
          scrollMarginTop: 80,
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <ContainerScroll
          titleComponent={
            <div
              style={{
                textAlign: "center",
                marginBottom: 72,
              }}
            >
              <h2
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  marginBottom: 20,
                }}
              >
                Everything You Need, Automated
              </h2>
              <p
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.7)",
                  maxWidth: 620,
                  margin: "0 auto",
                  lineHeight: 1.6,
                }}
              >
                Four powerful steps that turn raw conference data into a
                verified, enriched contact database.
              </p>
            </div>
          }
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {FEATURES.map((f) => (
              <GradientCard
                key={f.title}
                title={f.title}
                description={f.description}
                Icon={f.Icon}
              />
            ))}
          </div>
        </ContainerScroll>
      </section>

      {/* Pipeline Visualization */}
      <motion.section
        id="pipeline"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
          scrollMarginTop: 80,
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <ContainerScroll
          titleComponent={
            <>
              <h2
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  marginBottom: 20,
                  letterSpacing: "-0.02em",
                }}
              >
                From Raw Lists to Verified Contacts
              </h2>
              <p
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.7)",
                  maxWidth: 620,
                  margin: "0 auto 72px",
                  lineHeight: 1.6,
                }}
              >
                A fully automated pipeline that handles the tedious work so
                you can focus on closing deals.
              </p>
            </>
          }
        >
          <motion.div
            ref={vizRef}
            className="pipeline-viz"
            variants={pipelineContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0,
              flexWrap: "wrap",
            }}
          >
            {PIPELINE_STEPS.map((step, i) => (
              <motion.div
                key={step.label}
                variants={pipelineStep}
                style={{ display: "flex", alignItems: "center" }}
              >
                <div
                  style={{
                    padding: "18px 28px",
                    background: theme.accentGlow,
                    border: "1px solid rgba(59, 130, 246, 0.3)",
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 600,
                    color: theme.accent,
                    whiteSpace: "nowrap",
                    boxShadow: "0 0 24px rgba(59, 130, 246, 0.15)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <PipelineIcon anim={step.anim} inView={pipelineInView} />
                  {step.label}
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <svg
                    className="pipeline-arrow"
                    width="48"
                    height="16"
                    viewBox="0 0 32 12"
                    fill="none"
                    style={{ margin: "0 8px", flexShrink: 0 }}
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
              </motion.div>
            ))}
          </motion.div>
        </ContainerScroll>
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
            color: "rgba(255,255,255,0.7)",
            marginBottom: 28,
            lineHeight: 1.6,
          }}
        >
          Stop spending hours manually researching contacts. Let the pipeline do
          the heavy lifting.
        </p>
        <NeonButton
          onClick={() => setTransitioning(true)}
          style={{ padding: "14px 32px", fontSize: 16 }}
        >
          Get Started →
        </NeonButton>
      </section>

      </div>

      <SpiralTransition
        show={transitioning}
        duration={3.5}
        onComplete={() => navigate("/dashboard")}
      />
    </div>
  );
}
