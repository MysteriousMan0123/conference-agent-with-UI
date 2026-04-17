import { theme } from "../theme";
import { S } from "../styles";

export const NAV = [
  { id: "upload", icon: "📤", label: "Upload & Extract", step: 1 },
  { id: "enrichment", icon: "🔍", label: "Apollo Enrichment", step: 2 },
  { id: "lifecycle", icon: "🏷️", label: "HubSpot Lifecycle", step: 3 },
  { id: "verification", icon: "✉️", label: "Email Verification", step: 4 },
  { id: "results", icon: "📊", label: "Final Results", step: 5 },
];

export function Sidebar({
  activePage,
  onNavClick,
  extractedContacts,
  enrichedData,
  user,
  onSignOut,
}) {
  const progressDot = (enabled, active) => ({
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: active ? theme.accent : enabled ? theme.success : theme.border,
    flexShrink: 0,
    marginLeft: "auto",
  });

  return (
    <div style={S.sidebar}>
      <div
        style={{
          padding: "26px 24px 20px",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <div style={S.logoText}>Conference Agent</div>
        <div
          style={{
            fontSize: 11,
            color: theme.textDim,
            marginTop: 5,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          Contact Intelligence
        </div>
      </div>

      <div style={{ padding: "10px 0", flex: 1 }}>
        {NAV.map((item) => {
          const active = activePage === item.id;
          const hasData =
            item.id === "upload"
              ? extractedContacts.length > 0
              : item.id === "enrichment"
                ? enrichedData.length > 0
                : item.id === "lifecycle"
                  ? enrichedData.some((d) => d.lifecycle_stage)
                  : item.id === "verification"
                    ? enrichedData.some((d) => d.zb_status)
                    : item.id === "results"
                      ? enrichedData.length > 0
                      : false;
          return (
            <div
              key={item.id}
              style={S.navItem(active)}
              onClick={() => onNavClick(item.id)}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span>{item.label}</span>
              <div style={progressDot(hasData, active)} />
            </div>
          );
        })}
      </div>

      {/* Pipeline status summary */}
      <div
        style={{
          padding: "14px 24px",
          borderTop: `1px solid ${theme.border}`,
          marginBottom: 0,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: theme.textDim,
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Pipeline Status
        </div>
        {[
          { label: "Extracted", value: extractedContacts.length, show: true },
          { label: "Enriched", value: enrichedData.length, show: true },
          {
            label: "With Email",
            value: enrichedData.filter((d) => d.email).length,
            show: enrichedData.length > 0,
          },
          {
            label: "Verified",
            value: enrichedData.filter((d) => d.zb_status).length,
            show: enrichedData.length > 0,
          },
        ]
          .filter((s) => s.show)
          .map((s) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: theme.textMuted,
                marginBottom: 4,
              }}
            >
              <span>{s.label}</span>
              <span
                style={{
                  fontWeight: 600,
                  color: s.value > 0 ? theme.text : theme.textDim,
                }}
              >
                {s.value}
              </span>
            </div>
          ))}
      </div>

      {/* User info */}
      <div
        style={{
          padding: "14px 24px 20px",
          borderTop: `1px solid ${theme.border}`,
        }}
      >
        <div style={{ fontSize: 11, color: theme.textDim, marginBottom: 3 }}>
          Signed in as
        </div>
        <div
          style={{
            fontSize: 13,
            color: theme.text,
            fontWeight: 500,
            marginBottom: 8,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {user}
        </div>
        <span
          style={{ fontSize: 12, color: theme.accent, cursor: "pointer" }}
          onClick={onSignOut}
        >
          Sign out
        </span>
      </div>
    </div>
  );
}
