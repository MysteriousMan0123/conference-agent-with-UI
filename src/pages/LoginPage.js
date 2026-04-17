import { useState } from "react";
import { theme, GLOBAL_CSS } from "../theme";
import { S } from "../styles";

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.length < 3) {
      setError("Password is required");
      return;
    }
    onLogin(email);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: theme.bg,
      }}
    >
      <style>{GLOBAL_CSS}</style>
      <div
        style={{
          width: 380,
          background: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: 16,
          padding: 40,
          animation: "fadeIn 0.4s ease",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ ...S.logoText, fontSize: 22, marginBottom: 10 }}>
            Conference Agent
          </div>
          <div style={{ fontSize: 13, color: theme.textMuted }}>
            Sign in to manage conference contacts
          </div>
        </div>
        {error && (
          <div style={{ ...S.errorBar, marginBottom: 16 }}>{error}</div>
        )}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              fontSize: 12,
              color: theme.textDim,
              marginBottom: 6,
            }}
          >
            Email
          </label>
          <input
            style={S.input}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="you@university.edu"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
        </div>
        <div style={{ marginBottom: 28 }}>
          <label
            style={{
              display: "block",
              fontSize: 12,
              color: theme.textDim,
              marginBottom: 6,
            }}
          >
            Password
          </label>
          <input
            style={S.input}
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
        </div>
        <button
          style={{
            ...S.btn("primary"),
            width: "100%",
            justifyContent: "center",
            padding: "12px 20px",
          }}
          onClick={handleLogin}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
