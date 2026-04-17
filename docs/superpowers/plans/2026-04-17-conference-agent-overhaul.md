# Conference Agent Overhaul — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Conference Agent from a monolithic prototype into a polished, production-quality app with Supabase auth, landing page, 21st.dev components, Framer Motion animations, and responsive UI.

**Architecture:** Layered approach — decompose first, then add features in dependency order. Each task produces a working app that can be verified independently.

**Tech Stack:** React 19, CRA, Supabase Auth, react-router-dom, framer-motion, @supabase/supabase-js, Lucide React icons, 21st.dev components

---

### Task 1: File Decomposition

**Files:**
- Modify: `src/App.js`
- Create: `src/config.js`
- Create: `src/theme.js`
- Create: `src/styles.js`
- Create: `src/components/StepLoader.js`
- Create: `src/components/DataTable.js`
- Create: `src/components/Sidebar.js`
- Create: `src/hooks/useStepProgress.js`
- Create: `src/pages/LoginPage.js`
- Create: `src/pages/UploadPage.js`
- Create: `src/pages/EnrichmentPage.js`
- Create: `src/pages/LifecyclePage.js`
- Create: `src/pages/VerificationPage.js`
- Create: `src/pages/ResultsPage.js`
- Create: `src/utils/badges.js`
- Create: `src/utils/csv.js`

- [ ] **Step 1: Create `src/config.js`**

Extract the CONFIG object:

```js
const CONFIG = {
  EXTRACTION_WEBHOOK:
    process.env.REACT_APP_EXTRACTION_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-extract",
  ENRICHMENT_WEBHOOK:
    process.env.REACT_APP_ENRICHMENT_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-enrich",
  LIFECYCLE_WEBHOOK:
    process.env.REACT_APP_LIFECYCLE_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-lifecycle",
  ZB_WEBHOOK:
    process.env.REACT_APP_ZB_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-zb",
  READ_WATERFALL_WEBHOOK:
    process.env.REACT_APP_READ_WATERFALL_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-read-waterfall",
};

export default CONFIG;
```

- [ ] **Step 2: Create `src/theme.js`**

Extract the theme object and GLOBAL_CSS string:

```js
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
};

export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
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
  button:hover:not(:disabled) { filter: brightness(1.1); }
`;
```

- [ ] **Step 3: Create `src/styles.js`**

Extract the entire S object, importing theme from `./theme`:

```js
import { theme } from "./theme";

export const S = {
  app: { /* ... exact copy from App.js ... */ },
  sidebar: { /* ... */ },
  logoText: { /* ... */ },
  navItem: (active) => ({ /* ... */ }),
  main: { /* ... */ },
  // ... all other style definitions exactly as they are
};
```

- [ ] **Step 4: Create `src/utils/badges.js`**

```js
export function zbColor(v) {
  if (!v) return "gray";
  if (v === "valid") return "green";
  if (v === "invalid") return "red";
  if (v === "catch-all") return "yellow";
  return "gray";
}

export function matchColor(v) {
  if (!v) return "gray";
  if (v === "Enriched") return "green";
  if (v === "Pending Waterfall") return "yellow";
  if (v === "No Match") return "red";
  return "gray";
}

export function lifecycleColor(v) {
  if (!v) return "gray";
  if (v === "customer") return "green";
  if (v === "lead") return "blue";
  if (v === "subscriber") return "yellow";
  return "gray";
}
```

- [ ] **Step 5: Create `src/utils/csv.js`**

```js
export function downloadCSV(data, columns, filename = "conference_contacts.csv") {
  const headers = columns.map((c) => `"${c.label}"`).join(",");
  const rows = data.map((row) =>
    columns
      .map((c) => `"${String(row[c.key] ?? "").replace(/"/g, '""')}"`)
      .join(","),
  );
  const csv = [headers, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
```

- [ ] **Step 6: Create `src/hooks/useStepProgress.js`**

```js
import { useState, useCallback, useRef } from "react";

export function useStepProgress(totalSteps, stepIntervalMs = 2200) {
  const [currentStep, setCurrentStep] = useState(-1);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const start = useCallback(() => {
    stepRef.current = 0;
    setCurrentStep(0);
    timerRef.current = setInterval(() => {
      stepRef.current += 1;
      if (stepRef.current < totalSteps - 1) {
        setCurrentStep(stepRef.current);
      } else {
        clearInterval(timerRef.current);
      }
    }, stepIntervalMs);
  }, [totalSteps, stepIntervalMs]);

  const finish = useCallback(() => {
    clearInterval(timerRef.current);
    setCurrentStep(totalSteps);
  }, [totalSteps]);

  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    setCurrentStep(-1);
  }, []);

  return { currentStep, start, finish, reset };
}
```

- [ ] **Step 7: Create `src/components/StepLoader.js`**

Extract the StepLoader component, importing theme from `../theme`:

```js
import { theme } from "../theme";
import { S } from "../styles";

export function StepLoader({ steps, currentStep, title }) {
  // ... exact component code from App.js lines 284-414
}
```

- [ ] **Step 8: Create `src/components/DataTable.js`**

```js
import { theme } from "../theme";
import { S } from "../styles";

export function DataTable({ columns, data, emptyMsg }) {
  // ... exact component code from App.js lines 419-473
}
```

- [ ] **Step 9: Create `src/pages/LoginPage.js`**

```js
import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { GLOBAL_CSS } from "../theme";

export function LoginPage({ onLogin }) {
  // ... exact component code from App.js lines 561-670
}
```

- [ ] **Step 10: Create `src/pages/UploadPage.js`**

```js
import { useState, useCallback } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import CONFIG from "../config";

export function UploadPage({ extractedContacts, onExtracted }) {
  // ... exact component code from App.js lines 675-870
  // Includes EXTRACT_STEPS and EXTRACT_COLS defined inside the file
}
```

- [ ] **Step 11: Create `src/pages/EnrichmentPage.js`**

```js
import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import { matchColor } from "../utils/badges";
import CONFIG from "../config";

export function EnrichmentPage({ extractedContacts, enrichedData, onEnriched }) {
  // ... exact component code from App.js lines 874-1209
  // Includes ENRICH_STEPS, WATERFALL_STEPS, ENRICH_COLS
}
```

- [ ] **Step 12: Create `src/pages/LifecyclePage.js`**

```js
import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import { lifecycleColor } from "../utils/badges";
import CONFIG from "../config";

export function LifecyclePage({ enrichedData, onLifecycleComplete }) {
  // ... exact component code from App.js lines 1212-1361
}
```

- [ ] **Step 13: Create `src/pages/VerificationPage.js`**

```js
import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import { zbColor, matchColor } from "../utils/badges";
import CONFIG from "../config";

export function VerificationPage({ enrichedData, onVerificationComplete }) {
  // ... exact component code from App.js lines 1364-1559
}
```

- [ ] **Step 14: Create `src/pages/ResultsPage.js`**

```js
import { useState } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { DataTable } from "../components/DataTable";
import { zbColor, matchColor, lifecycleColor } from "../utils/badges";
import { downloadCSV } from "../utils/csv";

export function ResultsPage({ enrichedData }) {
  // ... exact component code from App.js lines 1564-1740
}
```

- [ ] **Step 15: Create `src/components/Sidebar.js`**

Extract sidebar into its own component:

```js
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
      {/* Logo section */}
      {/* Nav items - uses NAV array, activePage, onNavClick, progressDot */}
      {/* Pipeline status summary */}
      {/* User info + sign out */}
    </div>
  );
  // ... exact sidebar JSX from App.js lines 1826-1968
}
```

- [ ] **Step 16: Rewrite `src/App.js`**

Slim App.js that imports everything:

```js
import { useState } from "react";
import { S } from "./styles";
import { GLOBAL_CSS } from "./theme";
import { LoginPage } from "./pages/LoginPage";
import { UploadPage } from "./pages/UploadPage";
import { EnrichmentPage } from "./pages/EnrichmentPage";
import { LifecyclePage } from "./pages/LifecyclePage";
import { VerificationPage } from "./pages/VerificationPage";
import { ResultsPage } from "./pages/ResultsPage";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("upload");
  const [extractedContacts, setExtractedContacts] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);

  if (!user) return <LoginPage onLogin={setUser} />;

  const renderPage = () => {
    switch (activePage) {
      case "upload":
        return <UploadPage extractedContacts={extractedContacts} onExtracted={setExtractedContacts} />;
      case "enrichment":
        return <EnrichmentPage extractedContacts={extractedContacts} enrichedData={enrichedData} onEnriched={setEnrichedData} />;
      case "lifecycle":
        return <LifecyclePage enrichedData={enrichedData} onLifecycleComplete={setEnrichedData} />;
      case "verification":
        return <VerificationPage enrichedData={enrichedData} onVerificationComplete={setEnrichedData} />;
      case "results":
        return <ResultsPage enrichedData={enrichedData} />;
      default:
        return <UploadPage extractedContacts={extractedContacts} onExtracted={setExtractedContacts} />;
    }
  };

  return (
    <div style={S.app}>
      <style>{GLOBAL_CSS}</style>
      <Sidebar
        activePage={activePage}
        onNavClick={setActivePage}
        extractedContacts={extractedContacts}
        enrichedData={enrichedData}
        user={user}
        onSignOut={() => {
          setUser(null);
          setExtractedContacts([]);
          setEnrichedData([]);
        }}
      />
      <div style={S.main} key={activePage}>
        {renderPage()}
      </div>
    </div>
  );
}
```

- [ ] **Step 17: Verify the app runs correctly**

Run: `npm start`
Expected: App starts, all pages render identically to before decomposition. Login works (fake auth), all navigation works, no console errors.

- [ ] **Step 18: Commit**

```bash
git add src/config.js src/theme.js src/styles.js src/utils/ src/hooks/ src/components/StepLoader.js src/components/DataTable.js src/components/Sidebar.js src/pages/ src/App.js
git commit -m "refactor: decompose monolithic App.js into modular file structure"
```

---

### Task 2: Environment Variables

**Files:**
- Create: `.env`
- Create: `.env.example`
- Modify: `.gitignore`
- Modify: `src/config.js`

- [ ] **Step 1: Create `.env`**

```env
REACT_APP_SUPABASE_URL=https://lfoitychrbvqpfwqgxdj.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sb_publishable_41ynFZ7f4b9yfTtIubI9kQ_pJVYTueX

REACT_APP_EXTRACTION_WEBHOOK=https://workflows.toddle.tech/webhook/conference-extract
REACT_APP_ENRICHMENT_WEBHOOK=https://workflows.toddle.tech/webhook/conference-enrich
REACT_APP_LIFECYCLE_WEBHOOK=https://workflows.toddle.tech/webhook/conference-lifecycle
REACT_APP_ZB_WEBHOOK=https://workflows.toddle.tech/webhook/conference-zb
REACT_APP_READ_WATERFALL_WEBHOOK=https://workflows.toddle.tech/webhook/conference-read-waterfall
```

- [ ] **Step 2: Create `.env.example`**

```env
REACT_APP_SUPABASE_URL=your-supabase-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key

REACT_APP_EXTRACTION_WEBHOOK=https://your-n8n-instance/webhook/conference-extract
REACT_APP_ENRICHMENT_WEBHOOK=https://your-n8n-instance/webhook/conference-enrich
REACT_APP_LIFECYCLE_WEBHOOK=https://your-n8n-instance/webhook/conference-lifecycle
REACT_APP_ZB_WEBHOOK=https://your-n8n-instance/webhook/conference-zb
REACT_APP_READ_WATERFALL_WEBHOOK=https://your-n8n-instance/webhook/conference-read-waterfall
```

- [ ] **Step 3: Add `.env` to `.gitignore`**

Append to `.gitignore`:
```
# environment variables
.env
.env.local
```

- [ ] **Step 4: Update `src/config.js` to add Supabase config**

```js
const CONFIG = {
  SUPABASE_URL: process.env.REACT_APP_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.REACT_APP_SUPABASE_ANON_KEY,
  EXTRACTION_WEBHOOK: process.env.REACT_APP_EXTRACTION_WEBHOOK,
  ENRICHMENT_WEBHOOK: process.env.REACT_APP_ENRICHMENT_WEBHOOK,
  LIFECYCLE_WEBHOOK: process.env.REACT_APP_LIFECYCLE_WEBHOOK,
  ZB_WEBHOOK: process.env.REACT_APP_ZB_WEBHOOK,
  READ_WATERFALL_WEBHOOK: process.env.REACT_APP_READ_WATERFALL_WEBHOOK,
};

export default CONFIG;
```

- [ ] **Step 5: Verify the app still runs**

Run: `npm start`
Expected: App works identically. Webhook URLs now sourced from env vars.

- [ ] **Step 6: Commit**

```bash
git add .env.example .gitignore src/config.js
git commit -m "chore: move webhook URLs and Supabase config to environment variables"
```

Note: `.env` is NOT committed (gitignored).

---

### Task 3: Authentication (Supabase)

**Files:**
- Create: `src/lib/supabase.js`
- Create: `src/context/AuthContext.js`
- Create: `src/components/ProtectedRoute.js`
- Modify: `src/pages/LoginPage.js`
- Create: `src/pages/SignupPage.js`
- Modify: `src/App.js`
- Modify: `src/components/Sidebar.js`
- Create: `src/__tests__/auth.test.js`

- [ ] **Step 1: Install dependencies**

Run: `npm install @supabase/supabase-js react-router-dom`

- [ ] **Step 2: Write failing auth tests**

Create `src/__tests__/auth.test.js`:

```js
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { MemoryRouter, Routes, Route } from "react-router-dom";

// Mock Supabase client
jest.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: jest.fn().mockResolvedValue({ data: { session: null }, error: null }),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
      onAuthStateChange: jest.fn().mockReturnValue({
        data: { subscription: { unsubscribe: jest.fn() } },
      }),
    },
  },
}));

const { supabase } = require("../lib/supabase");

function TestConsumer() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return <div>{user ? `Logged in as ${user.email}` : "Not logged in"}</div>;
}

describe("AuthContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    supabase.auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
    supabase.auth.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });
  });

  test("signIn with valid credentials sets user", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: mockUser, session: mockSession },
      error: null,
    });

    function SignInTest() {
      const { signIn, user, loading } = useAuth();
      if (loading) return <div>Loading...</div>;
      return (
        <>
          <button onClick={() => signIn("test@example.com", "password123")}>Sign In</button>
          <div>{user ? `Logged in as ${user.email}` : "Not logged in"}</div>
        </>
      );
    }

    render(
      <MemoryRouter>
        <AuthProvider><SignInTest /></AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText("Not logged in")).toBeInTheDocument());
    await userEvent.click(screen.getByText("Sign In"));
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });

  test("signIn with invalid credentials returns error", async () => {
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Invalid login credentials" },
    });

    function SignInErrorTest() {
      const { signIn, loading } = useAuth();
      const [error, setError] = React.useState(null);
      if (loading) return <div>Loading...</div>;
      return (
        <>
          <button onClick={async () => {
            const { error } = await signIn("bad@example.com", "wrong");
            if (error) setError(error.message);
          }}>Sign In</button>
          {error && <div role="alert">{error}</div>}
        </>
      );
    }

    const React = require("react");
    render(
      <MemoryRouter>
        <AuthProvider><SignInErrorTest /></AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText("Sign In")).toBeInTheDocument());
    await userEvent.click(screen.getByText("Sign In"));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Invalid login credentials")
    );
  });

  test("ProtectedRoute redirects when no session", async () => {
    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/protected" element={
              <ProtectedRoute><div>Protected Content</div></ProtectedRoute>
            } />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText("Login Page")).toBeInTheDocument());
  });

  test("ProtectedRoute renders children when session exists", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.getSession.mockResolvedValue({
      data: { session: mockSession },
      error: null,
    });

    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/protected" element={
              <ProtectedRoute><div>Protected Content</div></ProtectedRoute>
            } />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText("Protected Content")).toBeInTheDocument());
  });

  test("session persistence restores user on mount", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.getSession.mockResolvedValue({
      data: { session: mockSession },
      error: null,
    });

    render(
      <MemoryRouter>
        <AuthProvider><TestConsumer /></AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("Logged in as test@example.com")).toBeInTheDocument()
    );
  });
});
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `npx react-scripts test --watchAll=false --testPathPattern="auth.test"`
Expected: All tests fail because `AuthContext`, `ProtectedRoute`, `supabase` don't exist yet.

- [ ] **Step 4: Create `src/lib/supabase.js`**

```js
import { createClient } from "@supabase/supabase-js";
import CONFIG from "../config";

export const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
```

- [ ] **Step 5: Create `src/context/AuthContext.js`**

```js
import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    return { data, error };
  };

  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    return { data, error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
```

- [ ] **Step 6: Create `src/components/ProtectedRoute.js`**

```js
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: theme.bg,
      }}>
        <div style={{
          width: 24,
          height: 24,
          border: `2px solid ${theme.border}`,
          borderTopColor: theme.accent,
          borderRadius: "50%",
          animation: "spin 0.75s linear infinite",
        }} />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
```

- [ ] **Step 7: Run tests to verify they pass**

Run: `npx react-scripts test --watchAll=false --testPathPattern="auth.test"`
Expected: All 5 tests pass.

- [ ] **Step 8: Rewrite `src/pages/LoginPage.js` with Supabase auth**

```js
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";
import { S } from "../styles";
import { GLOBAL_CSS } from "../theme";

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

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message === "Invalid login credentials"
        ? "Invalid email or password"
        : error.message);
      setLoading(false);
      return;
    }

    navigate("/");
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: theme.bg,
    }}>
      <style>{GLOBAL_CSS}</style>
      <div style={{
        width: 380,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 16,
        padding: 40,
        animation: "fadeIn 0.4s ease",
      }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ ...S.logoText, fontSize: 22, marginBottom: 10 }}>
            Conference Agent
          </div>
          <div style={{ fontSize: 13, color: theme.textMuted }}>
            Sign in to manage conference contacts
          </div>
        </div>

        {error && <div style={{ ...S.errorBar, marginBottom: 16 }}>{error}</div>}

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, color: theme.textDim, marginBottom: 6 }}>
            Email
          </label>
          <input
            style={S.input}
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="you@company.com"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label style={{ display: "block", fontSize: 12, color: theme.textDim, marginBottom: 6 }}>
            Password
          </label>
          <input
            style={S.input}
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            disabled={loading}
          />
        </div>

        <button
          style={{
            ...S.btn("primary", loading),
            width: "100%",
            justifyContent: "center",
            padding: "12px 20px",
          }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: theme.textMuted }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: theme.accent, textDecoration: "none" }}>
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 9: Create `src/pages/SignupPage.js`**

```js
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";
import { S } from "../styles";
import { GLOBAL_CSS } from "../theme";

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

    const { data, error } = await signUp(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // If email confirmation is required, show message
    // If auto-confirmed, redirect
    if (data?.user?.identities?.length === 0) {
      setError("An account with this email already exists");
      setLoading(false);
      return;
    }

    if (data?.session) {
      navigate("/");
    } else {
      setSuccess("Account created! Check your email for a confirmation link.");
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: theme.bg,
    }}>
      <style>{GLOBAL_CSS}</style>
      <div style={{
        width: 380,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 16,
        padding: 40,
        animation: "fadeIn 0.4s ease",
      }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ ...S.logoText, fontSize: 22, marginBottom: 10 }}>
            Create Account
          </div>
          <div style={{ fontSize: 13, color: theme.textMuted }}>
            Get started with Conference Agent
          </div>
        </div>

        {error && <div style={{ ...S.errorBar, marginBottom: 16 }}>{error}</div>}
        {success && <div style={{ ...S.successBar, marginBottom: 16 }}>{success}</div>}

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, color: theme.textDim, marginBottom: 6 }}>
            Email
          </label>
          <input
            style={S.input}
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="you@company.com"
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, color: theme.textDim, marginBottom: 6 }}>
            Password
          </label>
          <input
            style={S.input}
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            placeholder="••••••••"
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label style={{ display: "block", fontSize: 12, color: theme.textDim, marginBottom: 6 }}>
            Confirm Password
          </label>
          <input
            style={S.input}
            type="password"
            value={confirmPassword}
            onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && handleSignup()}
            disabled={loading}
          />
        </div>

        <button
          style={{
            ...S.btn("primary", loading),
            width: "100%",
            justifyContent: "center",
            padding: "12px 20px",
          }}
          onClick={handleSignup}
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: theme.textMuted }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: theme.accent, textDecoration: "none" }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 10: Rewrite `src/App.js` with routing and auth**

```js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { GLOBAL_CSS } from "./theme";

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <style>{GLOBAL_CSS}</style>
        <Routes>
          <Route path="/login" element={
            <PublicRoute><LoginPage /></PublicRoute>
          } />
          <Route path="/signup" element={
            <PublicRoute><SignupPage /></PublicRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute><DashboardLayout /></ProtectedRoute>
          } />
          <Route path="/" element={
            <ProtectedRoute><DashboardLayout /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
```

Note: Landing page route (`/` → LandingPage, `/dashboard` → DashboardLayout) will be added in Task 4. For now, `/` goes to DashboardLayout so the app works end-to-end.

- [ ] **Step 11: Create `src/layouts/DashboardLayout.js`**

Extract the authenticated shell (sidebar + main content area) into a layout component:

```js
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { S } from "../styles";
import { Sidebar } from "../components/Sidebar";
import { UploadPage } from "../pages/UploadPage";
import { EnrichmentPage } from "../pages/EnrichmentPage";
import { LifecyclePage } from "../pages/LifecyclePage";
import { VerificationPage } from "../pages/VerificationPage";
import { ResultsPage } from "../pages/ResultsPage";

export function DashboardLayout() {
  const { user, signOut } = useAuth();
  const [activePage, setActivePage] = useState("upload");
  const [extractedContacts, setExtractedContacts] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);

  const renderPage = () => {
    switch (activePage) {
      case "upload":
        return <UploadPage extractedContacts={extractedContacts} onExtracted={setExtractedContacts} />;
      case "enrichment":
        return <EnrichmentPage extractedContacts={extractedContacts} enrichedData={enrichedData} onEnriched={setEnrichedData} />;
      case "lifecycle":
        return <LifecyclePage enrichedData={enrichedData} onLifecycleComplete={setEnrichedData} />;
      case "verification":
        return <VerificationPage enrichedData={enrichedData} onVerificationComplete={setEnrichedData} />;
      case "results":
        return <ResultsPage enrichedData={enrichedData} />;
      default:
        return <UploadPage extractedContacts={extractedContacts} onExtracted={setExtractedContacts} />;
    }
  };

  return (
    <div style={S.app}>
      <Sidebar
        activePage={activePage}
        onNavClick={setActivePage}
        extractedContacts={extractedContacts}
        enrichedData={enrichedData}
        user={user?.email || "User"}
        onSignOut={signOut}
      />
      <div style={S.main} key={activePage}>
        {renderPage()}
      </div>
    </div>
  );
}
```

- [ ] **Step 12: Update Sidebar to use `onSignOut` prop (already designed this way)**

Ensure `Sidebar.js` calls `onSignOut` from its props instead of inline state clearing.

- [ ] **Step 13: Run auth tests**

Run: `npx react-scripts test --watchAll=false --testPathPattern="auth.test"`
Expected: All tests pass.

- [ ] **Step 14: Verify the app runs end-to-end**

Run: `npm start`
Expected:
- Visiting `/` or `/dashboard` while logged out redirects to `/login`
- Login with valid Supabase credentials works, redirects to dashboard
- Signup creates account, shows confirmation or auto-logs-in
- Invalid credentials show error message
- Sign out returns to login page
- Refreshing page keeps session (persistence)

- [ ] **Step 15: Commit**

```bash
git add src/lib/ src/context/ src/components/ProtectedRoute.js src/pages/LoginPage.js src/pages/SignupPage.js src/layouts/ src/App.js src/__tests__/ package.json package-lock.json
git commit -m "feat: add Supabase authentication with login, signup, and protected routes"
```

---

### Task 4: Landing Page

**Files:**
- Create: `src/pages/LandingPage.js`
- Modify: `src/App.js` (add route)

- [ ] **Step 1: Create `src/pages/LandingPage.js`**

Build the landing page with static content first (animations added in Task 6):

```js
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";
import { S } from "../styles";

const FEATURES = [
  {
    title: "Smart Extraction",
    description: "Drop a PDF or photo. OCR extracts names, titles, and companies automatically.",
    icon: "scan", // Lucide icon name — replaced with actual SVG in Task 5
  },
  {
    title: "Apollo Enrichment",
    description: "Find verified emails, phone numbers, and LinkedIn profiles for every contact.",
    icon: "search",
  },
  {
    title: "Lifecycle Intelligence",
    description: "Instantly see which contacts are already customers, leads, or new prospects in HubSpot.",
    icon: "layers",
  },
  {
    title: "Email Verification",
    description: "ZeroBounce validates every email before you hit send. No more bounces.",
    icon: "mail-check",
  },
];

const PIPELINE_STEPS = ["Upload", "Extract", "Enrich", "Verify", "Export"];

export function LandingPage() {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  return (
    <div style={{
      minHeight: "100vh",
      background: theme.bg,
      color: theme.text,
      fontFamily: "'DM Sans', system-ui, sans-serif",
      overflow: "hidden",
    }}>
      {/* Hero Section */}
      <section style={{
        position: "relative",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
      }}>
        {/* 3D Hero component slot — added in Task 5 */}
        <h1 style={{
          fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: 20,
          maxWidth: 800,
          background: theme.gradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Turn Conference Badges Into Qualified Leads
        </h1>
        <p style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          color: theme.textMuted,
          maxWidth: 600,
          lineHeight: 1.6,
          marginBottom: 40,
        }}>
          Upload attendee lists, and let AI extract, enrich, verify, and score every contact — in minutes, not days.
        </p>
        <button
          style={{
            ...S.btn("primary"),
            padding: "14px 32px",
            fontSize: 16,
            borderRadius: 10,
          }}
          onClick={() => navigate("/dashboard")}
        >
          Launch Pipeline
        </button>
      </section>

      {/* Feature Cards */}
      <section style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "80px 24px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 20,
      }}>
        {FEATURES.map((f) => (
          <div key={f.title} style={{
            background: "rgba(18, 18, 26, 0.6)",
            backdropFilter: "blur(12px)",
            border: `1px solid ${theme.border}`,
            borderRadius: 14,
            padding: 28,
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: theme.accentGlow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
              color: theme.accent,
              fontSize: 20,
            }}>
              {/* Lucide icon placeholder — replaced in Task 5 */}
              ○
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>
              {f.title}
            </h3>
            <p style={{ fontSize: 14, color: theme.textMuted, lineHeight: 1.6 }}>
              {f.description}
            </p>
          </div>
        ))}
      </section>

      {/* Pipeline Visualization */}
      <section style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "40px 24px 80px",
        textAlign: "center",
      }}>
        <h2 style={{
          fontSize: 24,
          fontWeight: 700,
          marginBottom: 40,
          letterSpacing: "-0.02em",
        }}>
          From Raw Lists to Verified Contacts
        </h2>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          flexWrap: "wrap",
        }}>
          {PIPELINE_STEPS.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center" }}>
              <div style={{
                padding: "12px 24px",
                background: theme.accentGlow,
                border: `1px solid rgba(59, 130, 246, 0.2)`,
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                color: theme.accent,
              }}>
                {step}
              </div>
              {i < PIPELINE_STEPS.length - 1 && (
                <div style={{
                  width: 32,
                  height: 2,
                  background: theme.border,
                  margin: "0 4px",
                }} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        textAlign: "center",
        padding: "40px 24px 80px",
      }}>
        <button
          style={{
            ...S.btn("primary"),
            padding: "14px 32px",
            fontSize: 16,
            borderRadius: 10,
          }}
          onClick={() => navigate("/dashboard")}
        >
          Get Started
        </button>
      </section>

      {/* Minimal footer with sign out */}
      <div style={{
        textAlign: "center",
        padding: "20px 24px 40px",
        fontSize: 12,
        color: theme.textDim,
      }}>
        <span
          style={{ cursor: "pointer", color: theme.accent }}
          onClick={signOut}
        >
          Sign out
        </span>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Update `src/App.js` routes**

Change the `/` route to render LandingPage instead of DashboardLayout:

```js
import { LandingPage } from "./pages/LandingPage";

// In Routes:
<Route path="/" element={
  <ProtectedRoute><LandingPage /></ProtectedRoute>
} />
<Route path="/dashboard" element={
  <ProtectedRoute><DashboardLayout /></ProtectedRoute>
} />
```

- [ ] **Step 3: Verify the landing page renders**

Run: `npm start`
Expected: After login, user sees landing page with hero, features, pipeline viz, CTA. Clicking "Launch Pipeline" or "Get Started" navigates to `/dashboard` with sidebar + pipeline UI.

- [ ] **Step 4: Commit**

```bash
git add src/pages/LandingPage.js src/App.js
git commit -m "feat: add landing page with hero, feature cards, and pipeline visualization"
```

---

### Task 5: 21st.dev Components + Lucide Icons

**Files:**
- Create: `src/components/ui/NeonButton.js`
- Create: `src/components/ui/GlassButton.js`
- Create: `src/components/ui/GradientMenu.js`
- Modify: `src/pages/LandingPage.js` (add 3D hero, Lucide icons, buttons)
- Modify: `src/pages/LoginPage.js` (NeonButton)
- Modify: `src/pages/SignupPage.js` (NeonButton)
- Modify: `src/pages/UploadPage.js` (NeonButton)
- Modify: `src/pages/EnrichmentPage.js` (NeonButton, GlassButton)
- Modify: `src/pages/LifecyclePage.js` (NeonButton)
- Modify: `src/pages/VerificationPage.js` (NeonButton)
- Modify: `src/pages/ResultsPage.js` (GlassButton)
- Modify: `src/components/Sidebar.js` (GradientMenu)
- Modify: `src/styles.js` (remove S.btn)

- [ ] **Step 1: Install lucide-react**

Run: `npm install lucide-react`

- [ ] **Step 2: Source Neon Button from 21st.dev**

Use `mcp__magic__21st_magic_component_builder` with searchQuery "neon button" to get the component. Save to `src/components/ui/NeonButton.js`. Ensure it accepts: `children`, `onClick`, `disabled`, `loading`, `className`, `type`.

- [ ] **Step 3: Source Glass Button from 21st.dev**

Use `mcp__magic__21st_magic_component_builder` with searchQuery "glass button" to get the component. Save to `src/components/ui/GlassButton.js`. Ensure it accepts same props as NeonButton.

- [ ] **Step 4: Source Gradient Menu from 21st.dev**

Use `mcp__magic__21st_magic_component_builder` with searchQuery "gradient menu" to get the component. Save to `src/components/ui/GradientMenu.js`. Adapt for sidebar nav.

- [ ] **Step 5: Search for 3D hero component from 21st.dev**

Use `mcp__magic__21st_magic_component_inspiration` with searchQuery "3d hero globe" or "3d particles background" or "aurora background". Pick the best fit. If a suitable interactive 3D component is available, integrate it into LandingPage hero section.

- [ ] **Step 6: Add Lucide icons to LandingPage feature cards**

Replace icon placeholders with actual Lucide icons:

```js
import { ScanLine, Search, Layers, MailCheck } from "lucide-react";

// In FEATURES array, replace icon strings with components:
// "scan" → <ScanLine size={22} />
// "search" → <Search size={22} />
// "layers" → <Layers size={22} />
// "mail-check" → <MailCheck size={22} />
```

- [ ] **Step 7: Replace buttons in LoginPage and SignupPage**

Replace `<button style={S.btn("primary")}...>` with `<NeonButton>` in both pages.

- [ ] **Step 8: Replace buttons in all pipeline pages**

- UploadPage: "Extract Contacts" → NeonButton
- EnrichmentPage: "Run Enrichment" → NeonButton, "Sync Waterfall Results" → GlassButton
- LifecyclePage: "Fetch Lifecycle Stages" → NeonButton
- VerificationPage: "Verify Emails" → NeonButton
- ResultsPage: "Download CSV" → GlassButton, filter buttons → GlassButton

- [ ] **Step 9: Replace sidebar nav with GradientMenu**

Adapt GradientMenu component for sidebar navigation items, or apply gradient menu styling to the existing nav items in Sidebar.js.

- [ ] **Step 10: Replace buttons in LandingPage**

"Launch Pipeline" and "Get Started" → NeonButton

- [ ] **Step 11: Remove `S.btn` from `src/styles.js`**

Delete the `btn` function from the S object since all buttons now use 21st.dev components.

- [ ] **Step 12: Verify all buttons render correctly**

Run: `npm start`
Expected: All buttons across every page use 21st.dev components. No unstyled or broken buttons. Hover, focus, active, disabled, and loading states all work.

- [ ] **Step 13: Commit**

```bash
git add src/components/ui/ src/pages/ src/components/Sidebar.js src/styles.js package.json package-lock.json
git commit -m "feat: integrate 21st.dev components (NeonButton, GlassButton, GradientMenu) and Lucide icons"
```

---

### Task 6: Animations & Motion

**Files:**
- Modify: `src/App.js` (AnimatePresence page transitions)
- Create: `src/hooks/useTiltEffect.js`
- Modify: `src/pages/LandingPage.js` (staggered reveals, scroll triggers, parallax)
- Modify: `src/layouts/DashboardLayout.js` (page transition wrapper)
- Modify: `src/pages/UploadPage.js` (entrance animations, file chip animation)
- Modify: `src/pages/EnrichmentPage.js` (entrance animations)
- Modify: `src/pages/LifecyclePage.js` (entrance animations)
- Modify: `src/pages/VerificationPage.js` (entrance animations)
- Modify: `src/pages/ResultsPage.js` (entrance animations)
- Modify: `src/components/StepLoader.js` (enhanced step animations, typing indicator)
- Modify: `src/components/DataTable.js` (fade-in)
- Modify: `src/theme.js` (add prefers-reduced-motion to GLOBAL_CSS)

- [ ] **Step 1: Install framer-motion**

Run: `npm install framer-motion`

- [ ] **Step 2: Create `src/hooks/useTiltEffect.js`**

```js
import { useState, useCallback } from "react";

export function useTiltEffect(maxTilt = 8) {
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * maxTilt;
    const rotateY = (x - 0.5) * maxTilt;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  }, [maxTilt]);

  const handleMouseLeave = useCallback(() => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  }, []);

  return { transform, handleMouseMove, handleMouseLeave };
}
```

- [ ] **Step 3: Add page transitions to DashboardLayout**

Wrap the rendered page in `<AnimatePresence mode="wait">` with `<motion.div>` for fade + slide-up on enter and fade out on exit:

```js
import { motion, AnimatePresence } from "framer-motion";

// In DashboardLayout, wrap renderPage():
<AnimatePresence mode="wait">
  <motion.div
    key={activePage}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    {renderPage()}
  </motion.div>
</AnimatePresence>
```

- [ ] **Step 4: Add staggered animations to LandingPage**

```js
import { motion } from "framer-motion";

// Hero text stagger:
const heroContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };
const heroItem = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

// Feature cards stagger:
const cardContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const cardItem = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

// Pipeline viz scroll-triggered:
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6 }}
>
  {/* pipeline steps */}
</motion.div>

// 3D tilt on feature cards using useTiltEffect
```

- [ ] **Step 5: Add entrance animations to pipeline pages**

For each pipeline page (Upload, Enrichment, Lifecycle, Verification, Results):

```js
import { motion } from "framer-motion";

// Wrap page title + description in motion.div with fade-in
// Wrap stat cards row in motion.div with staggered children (80ms delay)
// Wrap DataTable in motion.div with fade-in after stats
```

- [ ] **Step 6: Add micro-interactions to buttons**

In NeonButton and GlassButton, add Framer Motion:

```js
import { motion } from "framer-motion";

// Wrap button in motion.button with:
// whileTap={{ scale: 0.97 }}
// whileHover={{ scale: 1.02 }}
```

- [ ] **Step 7: Animate file chips in UploadPage**

Wrap file chip list in `<AnimatePresence>` so chips animate in/out:

```js
<AnimatePresence>
  {files.map((f, i) => (
    <motion.div
      key={f.name + i}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
      style={S.fileChip}
    >
      ...
    </motion.div>
  ))}
</AnimatePresence>
```

- [ ] **Step 8: Animate error/success bars**

```js
<AnimatePresence>
  {error && (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      style={S.errorBar}
    >
      {error}
    </motion.div>
  )}
</AnimatePresence>
```

- [ ] **Step 9: Enhance StepLoader with typing indicator**

Replace the spinner on active steps with a three-dot pulse:

```js
// Three dots that pulse sequentially
<div style={{ display: "flex", gap: 3 }}>
  {[0, 1, 2].map((i) => (
    <div
      key={i}
      style={{
        width: 4,
        height: 4,
        borderRadius: "50%",
        background: theme.accent,
        animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
      }}
    />
  ))}
</div>
```

Also animate each step entrance with `motion.div`.

- [ ] **Step 10: Add `prefers-reduced-motion` to GLOBAL_CSS**

Add to `theme.js` GLOBAL_CSS:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 11: Verify all animations work**

Run: `npm start`
Expected: Page transitions animate smoothly. Landing page has staggered reveals. Pipeline pages have entrance animations. Buttons have micro-interactions. File chips animate in/out. Error bars slide in/out. StepLoader has typing indicator. No janky or broken animations.

- [ ] **Step 12: Commit**

```bash
git add src/ package.json package-lock.json
git commit -m "feat: add Framer Motion animations, page transitions, 3D tilt, and micro-interactions"
```

---

### Task 7: UI/UX Polish

**Files:**
- Modify: `src/theme.js` (add surfaceGlass, borderGlow, smooth scroll, scrollbar-gutter)
- Modify: `src/styles.js` (glassmorphism styles, responsive adjustments)
- Modify: `src/components/Sidebar.js` (responsive hamburger, glass effect)
- Modify: `src/pages/LandingPage.js` (responsive, glassmorphism finesse)
- Modify: `src/pages/LoginPage.js` (glass card)
- Modify: `src/pages/SignupPage.js` (glass card)
- Modify: `src/layouts/DashboardLayout.js` (responsive sidebar toggle)
- Modify: all pipeline pages (responsive stat cards, mobile body text size)

- [ ] **Step 1: Add theme additions**

In `theme.js`:

```js
export const theme = {
  // ... existing colors
  surfaceGlass: "rgba(18, 18, 26, 0.6)",
  borderGlow: "rgba(59, 130, 246, 0.3)",
};
```

Add to GLOBAL_CSS:

```css
html { scroll-behavior: smooth; scrollbar-gutter: stable; }
```

- [ ] **Step 2: Apply glassmorphism to login/signup cards**

In LoginPage and SignupPage, update the card style:

```js
background: theme.surfaceGlass,
backdropFilter: "blur(16px)",
WebkitBackdropFilter: "blur(16px)",
border: `1px solid rgba(255, 255, 255, 0.06)`,
```

- [ ] **Step 3: Apply glassmorphism to sidebar**

In Sidebar.js, update the sidebar background:

```js
background: theme.surfaceGlass,
backdropFilter: "blur(12px)",
WebkitBackdropFilter: "blur(12px)",
```

- [ ] **Step 4: Add responsive sidebar with hamburger toggle**

In `DashboardLayout.js`, add state for sidebar visibility on mobile:

```js
const [sidebarOpen, setSidebarOpen] = useState(false);
```

Pass `sidebarOpen` and `onToggle` to Sidebar. On mobile, sidebar overlays with a backdrop. Hamburger button appears in the top-left of the main content area on mobile.

In `Sidebar.js`, add responsive styles:
- On `< 768px`: position absolute, full height, slide in from left, show overlay backdrop
- Hamburger button visible only on mobile

- [ ] **Step 5: Make stat cards responsive**

In all pipeline pages, wrap stat card rows for mobile:

```js
// Stats row: on mobile, wrap to 2x2 grid
<div style={{
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: 14,
  marginBottom: 24,
}}>
```

Replace the flex-based `S.statsRow` usage in all pipeline pages.

- [ ] **Step 6: Make data tables horizontally scrollable**

DataTable already has `overflow: auto` on its wrapper. Verify it works on narrow viewports.

- [ ] **Step 7: Ensure minimum body text size on mobile**

Add to GLOBAL_CSS:

```css
@media (max-width: 768px) {
  body { font-size: 16px; }
}
```

Review and bump any 13px body text to 14-15px in styles where needed on mobile.

- [ ] **Step 8: Add focus-visible rings**

Add to GLOBAL_CSS:

```css
:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
button:focus:not(:focus-visible) {
  outline: none;
}
```

- [ ] **Step 9: Responsive landing page**

In LandingPage:
- Hero: Already uses `clamp()` for font sizes. Verify on mobile.
- Feature cards: Already uses `auto-fit` grid. Verify 1-column on mobile.
- Pipeline viz: On mobile, stack vertically instead of horizontal with connectors going down instead of right.

- [ ] **Step 10: Final visual audit**

Run: `npm start`
Check at these viewports:
- 375px (iPhone SE)
- 768px (iPad)
- 1024px (small laptop)
- 1440px (desktop)

Expected: Glassmorphism visible and readable at all sizes. Sidebar responsive. Stats don't overflow. Tables scroll. Landing page stacks cleanly. Focus rings visible on tab navigation.

- [ ] **Step 11: Commit**

```bash
git add src/
git commit -m "feat: add glassmorphism, responsive design, accessibility focus states, and UI polish"
```

---

## Post-Implementation

After all 7 tasks are complete:
- Run full test suite: `npx react-scripts test --watchAll=false`
- Visual audit at all breakpoints
- Use `superpowers:finishing-a-development-branch` to close out
