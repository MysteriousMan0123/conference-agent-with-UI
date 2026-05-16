import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { FadeIn } from "../components/ui/FadeIn";
import { NeonButton } from "../components/ui/NeonButton";
import { ContinueButton } from "../components/ui/ContinueButton";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { StatCard } from "../components/ui/StatCard";
import { useStepProgress } from "../hooks/useStepProgress";
import { zbColor, matchColor } from "../utils/badges";
import CONFIG from "../config";

const ZB_STEPS = [
  "Preparing email batch...",
  "Submitting to ZeroBounce...",
  "Verifying email addresses...",
  "Almost done...",
];

export function VerificationPage({
  enrichedData,
  onVerificationComplete,
  onAdvance,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentStep, start, finish, reset } = useStepProgress(
    ZB_STEPS.length,
    2000,
  );

  const handleVerify = async () => {
    setLoading(true);
    setError(null);
    start();

    const contacts = enrichedData.filter((c) => c.email);

    try {
      const res = await fetch(CONFIG.ZB_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contacts }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      finish();

      let zbResults = [];
      if (Array.isArray(data)) {
        zbResults = data[0]?.results || [];
      } else if (data.results) {
        zbResults = data.results;
      }

      const byEmail = {};
      zbResults.forEach((r) => {
        if (r.email) byEmail[r.email.toLowerCase()] = r.zb_status;
      });

      const updated = enrichedData.map((c) => ({
        ...c,
        zb_status:
          c.email && byEmail[c.email.toLowerCase()]
            ? byEmail[c.email.toLowerCase()]
            : c.zb_status || null,
      }));
      onVerificationComplete(updated);
    } catch (err) {
      reset();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const ZB_COLS = [
    { key: "name", label: "Name" },
    { key: "school", label: "School" },
    { key: "email", label: "Email" },
    {
      key: "zb_status",
      label: "ZB Status",
      render: (v) => (
        <span style={S.badge(zbColor(v))}>{v || "Not verified"}</span>
      ),
    },
    {
      key: "match_status",
      label: "Apollo Status",
      render: (v) => <span style={S.badge(matchColor(v))}>{v || "—"}</span>,
    },
  ];

  const withEmail = enrichedData.filter((d) => d.email);
  const zbStatus = (d) => (d.zb_status || "").trim().toLowerCase();
  const verifiedCount = enrichedData.filter((d) => d.zb_status).length;
  const validCount = enrichedData.filter((d) => zbStatus(d) === "valid").length;
  const invalidCount = enrichedData.filter(
    (d) => zbStatus(d) === "invalid",
  ).length;
  const catchAllCount = enrichedData.filter(
    (d) => zbStatus(d) === "catch-all",
  ).length;

  const notReady = enrichedData.length === 0;
  const noEmails = !notReady && withEmail.length === 0;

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
          <div style={S.pageTitle}>Email Verification</div>
          <div style={S.pageDesc}>
            {notReady
              ? "Verify email deliverability using ZeroBounce."
              : `Verify deliverability for ${withEmail.length} emails using ZeroBounce.`}
          </div>
        </div>
        {!loading && (
          <NeonButton
            disabled={notReady || noEmails}
            onClick={handleVerify}
            title={
              notReady
                ? "Run Apollo Enrichment first"
                : noEmails
                  ? "No emails found to verify"
                  : ""
            }
          >
            Verify Emails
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
          <span>⚠</span> Run Apollo Enrichment in Step 2 first to find emails —
          then return here to verify.
        </div>
      )}

      {error && <div style={S.errorBar}>⚠ {error}</div>}
      {loading && (
        <StepLoader
          steps={ZB_STEPS}
          currentStep={currentStep}
          title="Email Verification in Progress"
        />
      )}

      {!loading && !notReady && (
        <>
          <div
            style={{
              ...S.statsRow,
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            }}
          >
            {[
              {
                label: "Contacts with Email",
                value: withEmail.length,
                color: theme.text,
              },
              { label: "Verified", value: verifiedCount, color: theme.accent },
              { label: "Valid", value: validCount, color: theme.success },
              { label: "Invalid", value: invalidCount, color: theme.error },
              { label: "Catch-All", value: catchAllCount, color: theme.warning },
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
          {onAdvance && verifiedCount > 0 && (
            <ContinueButton
              label="Continue to Results"
              onClick={onAdvance}
            />
          )}
          {withEmail.length === 0 ? (
            <div
              style={{
                ...S.card,
                textAlign: "center",
                padding: 40,
                color: theme.textDim,
              }}
            >
              No emails to verify. Complete the enrichment step first to find
              email addresses.
            </div>
          ) : (
            <DataTable
              columns={ZB_COLS}
              data={withEmail}
              emptyMsg="No contacts with emails"
              glowOnChange
            />
          )}
        </>
      )}
    </div>
  );
}
