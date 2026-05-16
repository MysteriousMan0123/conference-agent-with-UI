import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { theme } from "../theme";
import { S } from "../styles";
import { NeonButton } from "./ui/NeonButton";
import { GlassButton } from "./ui/GlassButton";

const GLOW_MS = 900;
const rowIdentity = (row, i) =>
  row?.apollo_id || row?.email || row?.id || `idx-${i}`;

const PAGE_SIZE = 10;

function buildPageWindow(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (page <= 4) {
    return [1, 2, 3, 4, 5, "…", totalPages];
  }
  if (page >= totalPages - 3) {
    return [
      1,
      "…",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [1, "…", page - 1, page, page + 1, "…", totalPages];
}

function Pagination({ page, totalPages, onChange }) {
  const window = buildPageWindow(page, totalPages);
  const pageBtnStyle = {
    padding: "6px 12px",
    fontSize: 12,
    minWidth: 34,
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        marginTop: 12,
        flexWrap: "wrap",
      }}
    >
      <GlassButton
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        style={pageBtnStyle}
      >
        Previous
      </GlassButton>

      {window.map((item, i) =>
        item === "…" ? (
          <span
            key={`ellipsis-${i}`}
            style={{
              padding: "0 4px",
              fontSize: 12,
              color: theme.textDim,
              userSelect: "none",
            }}
          >
            …
          </span>
        ) : item === page ? (
          <NeonButton
            key={item}
            onClick={() => onChange(item)}
            style={pageBtnStyle}
          >
            {item}
          </NeonButton>
        ) : (
          <GlassButton
            key={item}
            onClick={() => onChange(item)}
            style={pageBtnStyle}
          >
            {item}
          </GlassButton>
        ),
      )}

      <span
        style={{
          fontSize: 12,
          color: theme.textMuted,
          padding: "0 8px",
          whiteSpace: "nowrap",
        }}
      >
        Page {page} of {totalPages}
      </span>

      <GlassButton
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        style={pageBtnStyle}
      >
        Next
      </GlassButton>
    </div>
  );
}

export function DataTable({ columns, data, emptyMsg, resetKey, glowOnChange = false }) {
  const [page, setPage] = useState(1);
  const dataLength = data ? data.length : 0;
  const totalPages = Math.max(1, Math.ceil(dataLength / PAGE_SIZE));

  const prevDataRef = useRef(new Map());
  const colsRef = useRef(columns);
  colsRef.current = columns;
  const [glowing, setGlowing] = useState(() => new Set());

  useEffect(() => {
    if (!glowOnChange || !data) return;
    const prev = prevDataRef.current;
    const cols = colsRef.current || [];
    const next = new Map();
    const additions = new Set();

    data.forEach((row, i) => {
      const rk = rowIdentity(row, i);
      next.set(rk, row);
      const prevRow = prev.get(rk);
      if (!prevRow) return;
      cols.forEach((col) => {
        const oldV = prevRow[col.key];
        const newV = row[col.key];
        const filledNow = newV != null && newV !== "";
        if (filledNow && oldV !== newV) {
          additions.add(`${rk}::${col.key}`);
        }
      });
    });

    prevDataRef.current = next;

    if (additions.size === 0) return;
    setGlowing((s) => {
      const out = new Set(s);
      additions.forEach((k) => out.add(k));
      return out;
    });
    const t = setTimeout(() => {
      setGlowing((s) => {
        const out = new Set(s);
        additions.forEach((k) => out.delete(k));
        return out;
      });
    }, GLOW_MS);
    return () => clearTimeout(t);
  }, [data, glowOnChange]);

  useEffect(() => {
    setPage(1);
  }, [dataLength, resetKey]);

  useEffect(() => {
    if (page > totalPages) setPage(Math.max(1, totalPages));
  }, [totalPages, page]);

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

  const showPagination = dataLength > PAGE_SIZE;
  const visible = showPagination
    ? data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : data;

  return (
    <>
      <div
        style={{
          position: "relative",
          marginBottom: 20,
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: -20,
            borderRadius: 24,
            background:
              "radial-gradient(ellipse at top, rgba(245,158,11,0.09), transparent 65%)",
            filter: "blur(28px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            background: "rgba(10,10,20,0.55)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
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
              {visible.map((row, i) => {
                const absoluteIdx = showPagination
                  ? (page - 1) * PAGE_SIZE + i
                  : i;
                const rk = rowIdentity(row, absoluteIdx);
                return (
                  <tr key={rk} className="data-row">
                    {columns.map((c) => {
                      const isGlowing =
                        glowOnChange && glowing.has(`${rk}::${c.key}`);
                      return (
                        <motion.td
                          key={c.key}
                          style={{ ...S.td, ...(c.cellStyle || {}) }}
                          initial={false}
                          animate={
                            isGlowing
                              ? {
                                  backgroundColor: [
                                    "rgba(34,197,94,0)",
                                    "rgba(34,197,94,0.22)",
                                    "rgba(34,197,94,0)",
                                  ],
                                  boxShadow: [
                                    "inset 0 0 0 rgba(34,197,94,0)",
                                    "inset 0 0 14px rgba(34,197,94,0.55)",
                                    "inset 0 0 0 rgba(34,197,94,0)",
                                  ],
                                }
                              : {
                                  backgroundColor: "rgba(34,197,94,0)",
                                  boxShadow: "inset 0 0 0 rgba(34,197,94,0)",
                                }
                          }
                          transition={{ duration: GLOW_MS / 1000, ease: "easeOut" }}
                        >
                          {c.render ? c.render(row[c.key], row) : row[c.key] || "—"}
                        </motion.td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {showPagination && (
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      )}
    </>
  );
}
