import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { theme, GLOBAL_CSS } from "../theme";
import { S } from "../styles";
import { NeonButton } from "../components/ui/NeonButton";
import {
  CursorGlowPanel,
  GlowInput,
} from "../components/auth/CursorGlowPanel";
import { SpaceOrbitPanel } from "../components/auth/SpaceOrbitPanel";
import { AuthBackgroundLayer } from "../components/auth/AuthBackgroundLayer";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { error } = await signIn(email, password);

      if (error) {
        setError(
          error.message === "Invalid login credentials"
            ? "Invalid email or password"
            : error.message,
        );
        setLoading(false);
        return;
      }

      navigate("/");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div
      className="auth-split"
      style={{
        display: "flex",
        minHeight: "100vh",
        background: theme.bg,
      }}
    >
      <style>{GLOBAL_CSS}</style>

      <AuthBackgroundLayer />

      <CursorGlowPanel>
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ display: "flex", flexDirection: "column", gap: 22 }}
        >
          <motion.div variants={item} style={{ textAlign: "left" }}>
            <div style={{ ...S.logoText, fontSize: 22, marginBottom: 8 }}>
              Conference Agent
            </div>
            <div style={{ fontSize: 13, color: theme.textMuted }}>
              Sign in to manage conference contacts
            </div>
          </motion.div>

          <AnimatePresence>
            {error && (
              <motion.div
                key="err"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                style={{ ...S.errorBar, marginBottom: 0 }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={item}>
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
            <GlowInput
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="you@company.com"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              disabled={loading}
            />
          </motion.div>

          <motion.div variants={item}>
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
            <GlowInput
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="••••••••"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              disabled={loading}
            />
          </motion.div>

          <motion.div variants={item}>
            <NeonButton
              onClick={handleLogin}
              disabled={loading}
              loading={loading}
              style={{ width: "100%", padding: "12px 20px" }}
            >
              Sign In
            </NeonButton>
          </motion.div>

          <motion.div
            variants={item}
            style={{
              textAlign: "center",
              fontSize: 13,
              color: theme.textMuted,
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{ color: theme.accent, textDecoration: "none" }}
            >
              Sign up
            </Link>
          </motion.div>
        </motion.div>
      </CursorGlowPanel>

      <div className="auth-split-right" style={{ flex: 1 }}>
        <SpaceOrbitPanel />
      </div>
    </div>
  );
}
