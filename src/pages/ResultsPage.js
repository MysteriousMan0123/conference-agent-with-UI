import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { FadeIn } from "../components/ui/FadeIn";
import { NeonButton } from "../components/ui/NeonButton";
import { GlassButton } from "../components/ui/GlassButton";
import { DataTable } from "../components/DataTable";
import { StatCard } from "../components/ui/StatCard";
import { SuccessDonut } from "../components/ui/SuccessDonut";
import { zbColor, matchColor, lifecycleColor } from "../utils/badges";
import { downloadCSV } from "../utils/csv";

export function ResultsPage({ enrichedData }) {
  const [filter, setFilter] = useState("all");

  const RESULTS_COLS = [
    { key: "name", label: "Name" },
    { key: "school", label: "School" },
    { key: "original_title", label: "Title" },
    {
      key: "email",
      label: "Email",
      render: (v) =>
        v ? (
          <span style={{ color: theme.success }}>{v}</span>
        ) : (
          <span style={{ color: theme.textDim }}>—</span>
        ),
    },
    { key: "phone", label: "Phone" },
    {
      key: "linkedin",
      label: "LinkedIn",
      render: (v) =>
        v ? (
          <a
            href={v}
            target="_blank"
            rel="noreferrer"
            style={{ color: theme.accent, textDecoration: "none" }}
            title={v}
          >
            {v.length > 30 ? v.slice(0, 30) + "…" : v}
          </a>
        ) : (
          "—"
        ),
    },
    { key: "country", label: "Country" },
    { key: "domain", label: "Domain" },
    {
      key: "lifecycle_stage",
      label: "Lifecycle",
      render: (v) => (
        <span style={S.badge(lifecycleColor(v))}>{v || "—"}</span>
      ),
    },
    {
      key: "zb_status",
      label: "ZB Status",
      render: (v) => <span style={S.badge(zbColor(v))}>{v || "—"}</span>,
    },
    {
      key: "match_status",
      label: "Match Status",
      render: (v) => <span style={S.badge(matchColor(v))}>{v || "—"}</span>,
    },
  ];

  const emailCount = enrichedData.filter((d) => d.email).length;
  const validCount = enrichedData.filter(
    (d) => d.zb_status === "valid",
  ).length;
  const schoolCount = new Set(
    enrichedData.map((d) => d.school).filter(Boolean),
  ).size;

  const FILTERS = [
    { id: "all", label: "All", count: enrichedData.length },
    { id: "with-email", label: "With Email", count: emailCount },
    { id: "verified", label: "Verified Valid", count: validCount },
    {
      id: "no-email",
      label: "No Email",
      count: enrichedData.filter((d) => !d.email).length,
    },
  ];

  const filtered =
    filter === "with-email"
      ? enrichedData.filter((d) => d.email)
      : filter === "verified"
        ? enrichedData.filter((d) => d.zb_status === "valid")
        : filter === "no-email"
          ? enrichedData.filter((d) => !d.email)
          : enrichedData;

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
          <div style={S.pageTitle}>Final Results</div>
          <div style={S.pageDesc}>
            Complete enriched and verified contact database.
          </div>
        </div>
        <GlassButton
          disabled={notReady}
          onClick={() =>
            downloadCSV(
              filtered,
              RESULTS_COLS,
              `conference_contacts_${filter}.csv`,
            )
          }
          title={notReady ? "Run enrichment first" : ""}
        >
          ↓ Download CSV
        </GlassButton>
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
          <span>⚠</span> Complete the enrichment pipeline steps to see results
          here.
        </div>
      )}

      {!notReady && (
        <SuccessDonut
          extraction={enrichedData.length > 0 ? 100 : 0}
          enrichment={
            enrichedData.length > 0
              ? (emailCount / enrichedData.length) * 100
              : 0
          }
          verification={
            enrichedData.length > 0
              ? (validCount / enrichedData.length) * 100
              : 0
          }
        />
      )}

      <div style={S.statsRow}>
        {[
          {
            label: "Total Contacts",
            value: enrichedData.length,
            color: theme.text,
          },
          { label: "With Email", value: emailCount, color: theme.success },
          { label: "Verified Valid", value: validCount, color: theme.accent },
          { label: "Schools", value: schoolCount, color: theme.warning },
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

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {FILTERS.map((f) =>
          filter === f.id ? (
            <NeonButton
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{ padding: "6px 14px", fontSize: 12 }}
            >
              {f.label} ({f.count})
            </NeonButton>
          ) : (
            <GlassButton
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{ padding: "6px 14px", fontSize: 12 }}
            >
              {f.label} ({f.count})
            </GlassButton>
          ),
        )}
      </div>

      <DataTable
        columns={RESULTS_COLS}
        data={filtered}
        emptyMsg="No contacts match this filter"
        resetKey={filter}
      />
    </div>
  );
}
