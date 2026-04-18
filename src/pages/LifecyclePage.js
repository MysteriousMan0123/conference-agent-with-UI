import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { FadeIn } from "../components/ui/FadeIn";
import { NeonButton } from "../components/ui/NeonButton";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import { lifecycleColor } from "../utils/badges";
import CONFIG from "../config";

const LIFECYCLE_STEPS = [
  "Looking up companies in HubSpot...",
  "Extracting lifecycle stages...",
  "Mapping stages to contacts...",
];

export function LifecyclePage({ enrichedData, onLifecycleComplete }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentStep, start, finish, reset } = useStepProgress(
    LIFECYCLE_STEPS.length,
    2200,
  );

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    start();

    try {
      const res = await fetch(CONFIG.LIFECYCLE_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contacts: enrichedData }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const json = await res.json();
      finish();
      const updated = Array.isArray(json)
        ? json
        : json.contacts || json.data || [];
      onLifecycleComplete(updated);
    } catch (err) {
      reset();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const LIFECYCLE_COLS = [
    { key: "name", label: "Name" },
    { key: "school", label: "School" },
    { key: "domain", label: "Domain" },
    { key: "email", label: "Email" },
    {
      key: "lifecycle_stage",
      label: "Lifecycle Stage",
      render: (v) => (
        <span style={S.badge(lifecycleColor(v))}>{v || "—"}</span>
      ),
    },
  ];

  const withLC = enrichedData.filter((d) => d.lifecycle_stage).length;
  const customers = enrichedData.filter(
    (d) => d.lifecycle_stage === "customer",
  ).length;
  const leads = enrichedData.filter(
    (d) => d.lifecycle_stage === "lead",
  ).length;
  const withDomains = enrichedData.filter((d) => d.domain);

  const notReady = enrichedData.length === 0;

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
          <div style={S.pageTitle}>HubSpot Lifecycle</div>
          <div style={S.pageDesc}>
            {notReady
              ? "Look up company lifecycle stages from HubSpot CRM by domain."
              : `Look up lifecycle stages for ${withDomains.length} contacts with domains.`}
          </div>
        </div>
        {!loading && (
          <NeonButton
            disabled={notReady}
            onClick={handleFetch}
            title={notReady ? "Run Apollo Enrichment first" : ""}
          >
            Fetch Lifecycle Stages
          </NeonButton>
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
          <span>⚠</span> Run Apollo Enrichment in Step 2 first to get domains —
          then return here.
        </div>
      )}

      {error && <div style={S.errorBar}>⚠ {error}</div>}
      {loading && (
        <StepLoader
          steps={LIFECYCLE_STEPS}
          currentStep={currentStep}
          title="HubSpot Lookup in Progress"
        />
      )}

      {!loading && !notReady && (
        <>
          <div style={S.statsRow}>
            {[
              {
                label: "Total Contacts",
                value: enrichedData.length,
                color: theme.text,
              },
              { label: "With Lifecycle", value: withLC, color: theme.success },
              { label: "Customers", value: customers, color: theme.accent },
              { label: "Leads", value: leads, color: theme.warning },
            ].map((s) => (
              <div key={s.label} style={S.statCard}>
                <div style={{ ...S.statValue, color: s.color }}>{s.value}</div>
                <div style={S.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
          <DataTable
            columns={LIFECYCLE_COLS}
            data={withDomains}
            emptyMsg="No contacts with domains found"
          />
        </>
      )}
    </div>
  );
}
