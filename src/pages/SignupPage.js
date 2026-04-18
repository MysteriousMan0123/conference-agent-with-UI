import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { theme, GLOBAL_CSS } from "../theme";
import { S } from "../styles";
import { NeonButton } from "../components/ui/NeonButton";

export function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data, error } = await signUp(email, password);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      // Check if user already exists (Supabase returns empty identities)
      if (data?.user?.identities?.length === 0) {
        setError("An account with this email already exists");
        setLoading(false);
        return;
      }

      // If auto-confirmed (no email verification required), redirect
      if (data?.session) {
        navigate("/");
      } else {
        setSuccess(
          "Account created! Check your email for a confirmation link.",
        );
        setLoading(false);
      }
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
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
          background: theme.surfaceGlass,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          borderRadius: 16,
          padding: 40,
          animation: "fadeIn 0.4s ease",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ ...S.logoText, fontSize: 22, marginBottom: 10 }}>
            Create Account
          </div>
          <div style={{ fontSize: 13, color: theme.textMuted }}>
            Get started with Conference Agent
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ ...S.errorBar, marginBottom: 16 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ ...S.successBar, marginBottom: 16 }}
            >
              {success}
            </motion.div>
          )}
        </AnimatePresence>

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
            placeholder="you@company.com"
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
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
            disabled={loading}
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
            Confirm Password
          </label>
          <input
            style={S.input}
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && handleSignup()}
            disabled={loading}
          />
        </div>

        <NeonButton
          onClick={handleSignup}
          disabled={loading}
          loading={loading}
          style={{ width: "100%", padding: "12px 20px" }}
        >
          Create Account
        </NeonButton>

        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: 13,
            color: theme.textMuted,
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: theme.accent, textDecoration: "none" }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
