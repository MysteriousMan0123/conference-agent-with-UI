import { theme } from "../theme";
import { S } from "../styles";

export function DataTable({ columns, data, emptyMsg }) {
  if (!data || data.length === 0) {
    return (
      <div
        style={{
          ...S.card,
          textAlign: "center",
          padding: 48,
          color: theme.textDim,
        }}
      >
        {emptyMsg || "No data available"}
      </div>
    );
  }
  return (
    <div
      style={{
        ...S.card,
        padding: 0,
        overflow: "auto",
        animation: "fadeIn 0.3s ease",
      }}
    >
      <table style={S.table}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={S.th}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              style={{
                background:
                  i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.012)",
              }}
            >
              {columns.map((c) => (
                <td key={c.key} style={S.td}>
                  {c.render ? c.render(row[c.key], row) : row[c.key] || "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
