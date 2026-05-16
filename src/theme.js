export const theme = {
  bg: "#0a0a0f",
  surface: "#12121a",
  surfaceHover: "#1a1a25",
  border: "#1e1e2e",
  text: "#e4e4e7",
  textMuted: "#71717a",
  textDim: "#52525b",
  accent: "#3b82f6",
  accentGlow: "rgba(59, 130, 246, 0.15)",
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#ef4444",
  gradient: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  surfaceGlass: "rgba(18, 18, 26, 0.6)",
  borderGlow: "rgba(59, 130, 246, 0.3)",
};

export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
  html { scroll-behavior: smooth; scrollbar-gutter: stable; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: #0a0a0f; }
  ::-webkit-scrollbar-thumb { background: #1e1e2e; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #52525b; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.55; }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes neonShimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  @keyframes ripple {
    0%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(0.92); }
  }
  @keyframes dropPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(59,130,246,0.12), inset 0 0 0 0 rgba(59,130,246,0.05); }
    50% { box-shadow: 0 0 28px 4px rgba(59,130,246,0.10), inset 0 0 20px rgba(59,130,246,0.05); }
  }
  .data-row { transition: background 0.15s ease; }
  .data-row:hover { background: rgba(255,255,255,0.045) !important; }
  .nav-item { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease; }
  .nav-item:hover:not(.active) { background: rgba(255,255,255,0.04); border-left-color: rgba(59,130,246,0.45) !important; }
  .nav-item:hover .nav-icon { color: #a1a1aa !important; }
  .nav-item:hover .nav-label { color: #e4e4e7 !important; }
  .auth-split-right { display: block; }
  @media (max-width: 900px) {
    .auth-split { flex-direction: column !important; }
    .auth-split-right { display: none !important; }
  }
  :focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
  button:focus:not(:focus-visible) { outline: none; }
  button:hover:not(:disabled) { filter: brightness(1.1); }
  @media (max-width: 768px) {
    body { font-size: 16px; }
    .mobile-menu-btn { display: flex !important; }
    .mobile-overlay { display: block !important; }
    .sidebar-closed { transform: translateX(-100%); }
    .sidebar-open { transform: translateX(0); }
    .sidebar-closed, .sidebar-open { transition: transform 0.3s ease; }
    .dashboard-main { margin-left: 0 !important; padding: 24px 16px !important; padding-top: 64px !important; }
    .pipeline-viz { flex-direction: column !important; }
    .pipeline-arrow { transform: rotate(90deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
