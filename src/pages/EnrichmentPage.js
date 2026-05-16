import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { FadeIn } from "../components/ui/FadeIn";
import { NeonButton } from "../components/ui/NeonButton";
import { GlassButton } from "../components/ui/GlassButton";
import { ContinueButton } from "../components/ui/ContinueButton";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { StatCard } from "../components/ui/StatCard";
import { useStepProgress } from "../hooks/useStepProgress";
import { matchColor } from "../utils/badges";
import CONFIG from "../config";

const ENRICH_STEPS = [
  "Searching for company domains...",
  "Matching contacts in Apollo...",
  "Waiting for email enrichment...",
  "Processing results...",
];

const WATERFALL_STEPS = [
  "Checking for waterfall results...",
  "Merging email and phone data...",
];

function DataBadge({ color, value, href, maxWidth = 180 }) {
  const s = String(value ?? "").trim();
  if (!s || s === "—") {
    return <span style={{ color: theme.textDim }}>—</span>;
  }
  const badge = (
    <span
      title={s}
      style={{
        ...S.badge(color),
        boxSizing: "border-box",
        maxWidth,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        verticalAlign: "middle",
      }}
    >
      {s}
    </span>
  );
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{ textDecoration: "none" }}
    >
      {badge}
    </a>
  ) : (
    badge
  );
}

export function EnrichmentPage({
  extractedContacts,
  enrichedData,
  onEnriched,
  onAdvance,
}) {
  const [loading, setLoading] = useState(false);
  const [waterfallLoading, setWaterfallLoading] = useState(false);
  const [error, setError] = useState(null);
  const [waterfallMsg, setWaterfallMsg] = useState(null);

  const enrichProgress = useStepProgress(ENRICH_STEPS.length, 2500);
  const waterfallProgress = useStepProgress(WATERFALL_STEPS.length, 2000);

  const handleEnrich = async () => {
    setLoading(true);
    setError(null);
    setWaterfallMsg(null);
    enrichProgress.start();

    try {
      const res = await fetch(CONFIG.ENRICHMENT_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contacts: extractedContacts }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const json = await res.json();
      enrichProgress.finish();
      const enriched = Array.isArray(json)
        ? json
        : json.contacts || json.data || [];
      onEnriched(enriched);
    } catch (err) {
      enrichProgress.reset();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncWaterfall = async () => {
    setWaterfallLoading(true);
    setError(null);
    setWaterfallMsg(null);
    waterfallProgress.start();

    try {
      const res = await fetch(CONFIG.READ_WATERFALL_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);

      let data;
      try {
        data = await res.json();
      } catch {
        waterfallProgress.finish();
        setWaterfallMsg(
          "No waterfall results yet. Apollo is still processing. Try again in a minute.",
        );
        return;
      }
      waterfallProgress.finish();

      console.log("[Waterfall] Raw response:", data);

      let results = [];
      if (Array.isArray(data)) {
        if (data[0] && data[0].results) {
          results = data[0].results;
        } else {
          results = data;
        }
      } else if (data.results) {
        results = data.results;
      }

      console.log("[Waterfall] Parsed results:", results);

      const isValid = (v) => v != null && v !== "" && v !== "empty";

      if (results.length === 0) {
        setWaterfallMsg(
          "No waterfall results yet. Apollo is still processing. Try again in a minute.",
        );
      } else {
        const byId = {};
        results.forEach((r) => {
          const id = r["Apollo Id"];
          if (id) byId[id] = r;
        });

        let syncCount = 0;
        const updated = enrichedData.map((contact) => {
          const match = byId[contact.apollo_id];
          if (!match) return contact;
          syncCount++;
          return {
            ...contact,
            ...(isValid(match["Email"]) && { email: match["Email"] }),
            ...(isValid(match["Phone"]) && { phone: match["Phone"] }),
            ...(isValid(match["LinkedIn"]) && { linkedin: match["LinkedIn"] }),
            ...(isValid(match["Match Status"]) && {
              match_status: match["Match Status"],
            }),
          };
        });
        onEnriched(updated);
        setWaterfallMsg(
          `Synced ${syncCount} waterfall result${syncCount !== 1 ? "s" : ""}`,
        );
      }
    } catch (err) {
      waterfallProgress.reset();
      setWaterfallMsg(
        "No waterfall results yet. Apollo is still processing. Try again in a minute.",
      );
    } finally {
      setWaterfallLoading(false);
    }
  };

  const ENRICH_COLS = [
    { key: "name", label: "Name" },
    { key: "school", label: "School" },
    { key: "original_title", label: "Title" },
    { key: "apollo_title", label: "Apollo Title" },
    {
      key: "email",
      label: "Email",
      cellStyle: { maxWidth: "none", overflow: "visible", textOverflow: "clip" },
      render: (v) => <DataBadge color="green" value={v} maxWidth={200} />,
    },
    {
      key: "phone",
      label: "Phone",
      cellStyle: { maxWidth: "none", overflow: "visible", textOverflow: "clip" },
      render: (v) => <DataBadge color="teal" value={v} maxWidth={170} />,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      cellStyle: { maxWidth: "none", overflow: "visible", textOverflow: "clip" },
      render: (v) => (
        <DataBadge color="blue" value={v} href={v} maxWidth={200} />
      ),
    },
    { key: "country", label: "Country" },
    {
      key: "domain",
      label: "Domain",
      cellStyle: { maxWidth: "none", overflow: "visible", textOverflow: "clip" },
      render: (v) => <DataBadge color="yellow" value={v} maxWidth={200} />,
    },
    {
      key: "match_status",
      label: "Match Status",
      render: (v) => <span style={S.badge(matchColor(v))}>{v || "—"}</span>,
    },
  ];

  const emailCount = enrichedData.filter((d) => d.email).length;
  const linkedinCount = enrichedData.filter((d) => d.linkedin).length;
  const domainCount = new Set(
    enrichedData.map((d) => d.domain).filter(Boolean),
  ).size;
  const phoneCount = enrichedData.filter((d) => {
    const v = String(d.phone ?? "").trim();
    return v !== "" && v !== "—";
  }).length;
  const notReady = extractedContacts.length === 0;
  const anyLoading = loading || waterfallLoading;

  return (
    <div>
      <FadeIn>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 28,
        }}
      >
        <div>
          <div style={S.pageTitle}>Apollo Enrichment</div>
          <div style={S.pageDesc}>
            {notReady
              ? "Find emails, phone numbers, and LinkedIn profiles via Apollo."
              : `Find emails, phone numbers, and LinkedIn profiles for ${extractedContacts.length} contacts via Apollo.`}
          </div>
        </div>
        {!anyLoading && (
          <div style={{ display: "flex", gap: 10 }}>
            {enrichedData.length > 0 && (
              <GlassButton onClick={handleSyncWaterfall}>
                Sync Waterfall Results
              </GlassButton>
            )}
            <NeonButton
              disabled={notReady}
              onClick={handleEnrich}
              title={notReady ? "Upload and extract contacts first" : ""}
            >
              Run Enrichment
            </NeonButton>
          </div>
        )}
      </div>
      </FadeIn>

      {notReady && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            background: "rgba(245,158,11,0.07)",
            border: `1px solid rgba(245,158,11,0.2)`,
            borderRadius: 8,
            marginBottom: 20,
            fontSize: 13,
            color: theme.warning,
          }}
        >
          <span>⚠</span> Upload and extract contacts in Step 1 first — then
          return here to run enrichment.
        </div>
      )}

      {error && <div style={S.errorBar}>⚠ {error}</div>}

      {waterfallMsg && (
        <div
          style={
            waterfallMsg.startsWith("Synced")
              ? S.successBar
              : {
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 16px",
                  background: "rgba(113,113,122,0.08)",
                  border: `1px solid rgba(113,113,122,0.2)`,
                  borderRadius: 8,
                  marginBottom: 16,
                  fontSize: 13,
                  color: theme.textMuted,
                }
          }
        >
          {waterfallMsg.startsWith("Synced") ? "✓" : "ℹ"} {waterfallMsg}
        </div>
      )}

      {loading && (
        <StepLoader
          steps={ENRICH_STEPS}
          currentStep={enrichProgress.currentStep}
          title="Enrichment in Progress"
        />
      )}
      {waterfallLoading && (
        <StepLoader
          steps={WATERFALL_STEPS}
          currentStep={waterfallProgress.currentStep}
          title="Syncing Waterfall Results"
        />
      )}

      {enrichedData.length > 0 && !anyLoading && (
        <>
          <div
            style={{
              ...S.statsRow,
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            }}
          >
            {[
              {
                label: "Total Contacts",
                value: enrichedData.length,
                color: theme.text,
              },
              {
                label: "Emails Found",
                value: emailCount,
                color: theme.success,
              },
              {
                label: "LinkedIn Found",
                value: linkedinCount,
                color: theme.accent,
              },
              {
                label: "Domains Found",
                value: domainCount,
                color: theme.warning,
              },
              {
                label: "Phone Numbers Found",
                value: phoneCount,
                color: "#14b8a6",
              },
            ].map((s, i) => (
              <StatCard
                key={s.label}
                label={s.label}
                value={s.value}
                color={s.color}
                i={i}
              />
            ))}
          </div>
          {onAdvance && (
            <ContinueButton
              label="Continue to HubSpot Lifecycle"
              onClick={onAdvance}
            />
          )}
          <DataTable
            columns={ENRICH_COLS}
            data={enrichedData}
            emptyMsg="No enriched data yet"
            glowOnChange
          />
        </>
      )}

      {enrichedData.length === 0 && !anyLoading && !notReady && (
        <div
          style={{
            ...S.card,
            textAlign: "center",
            padding: 40,
            color: theme.textDim,
          }}
        >
          {extractedContacts.length} contact
          {extractedContacts.length !== 1 ? "s" : ""} ready — click "Run
          Enrichment" to begin
        </div>
      )}
    </div>
  );
}
