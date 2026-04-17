import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";
import { GLOBAL_CSS } from "../theme";

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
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
            width: 24,
            height: 24,
            border: `2px solid ${theme.border}`,
            borderTopColor: theme.accent,
            borderRadius: "50%",
            animation: "spin 0.75s linear infinite",
          }}
        />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
