# Landing Page Sticky Navbar — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a sticky `LandingNav` component to the landing page with anchor links to Features and Pipeline sections, a Get Started CTA, and a Sign out action. Navbar gains a blurred dark background after scrolling past the hero.

**Architecture:** New `LandingNav` component lives in `src/components/ui/`, follows existing project patterns (named export, inline styles using `theme`, framer-motion where useful). It wires its own auth via `useAuth()`. The parent passes a single `onLaunch` callback for the existing `SpiralTransition` flow. `LandingPage.js` adds `id`s to two sections, top padding, and removes the redundant footer Sign out link.

**Tech Stack:** React 19, react-router-dom 6, framer-motion 12, lucide-react. Tests via @testing-library/react + jest (react-scripts).

**Reference spec:** [docs/superpowers/specs/2026-04-22-landing-sticky-navbar-design.md](../specs/2026-04-22-landing-sticky-navbar-design.md)

---

## File Structure

- **Create:** `src/components/ui/LandingNav.js` — the navbar component (~120 lines).
- **Create:** `src/__tests__/LandingNav.test.js` — behavioral tests for click handlers and rendering.
- **Modify:** `src/pages/LandingPage.js` — render the navbar, add section ids, add top padding, remove footer Sign out.

The visual/scroll-driven styling is verified manually via `npm start` (no automated test for `position: fixed` or backdrop blur appearance).

---

## Task 1: Create `LandingNav` component (skeleton + render)

**Files:**
- Create: `src/components/ui/LandingNav.js`
- Test: `src/__tests__/LandingNav.test.js`

- [ ] **Step 1: Write the failing test for rendering**

Create `src/__tests__/LandingNav.test.js`:

```js
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

jest.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: jest.fn().mockResolvedValue({ data: { session: null }, error: null }),
      signOut: jest.fn().mockResolvedValue({ error: null }),
      onAuthStateChange: jest.fn().mockReturnValue({
        data: { subscription: { unsubscribe: jest.fn() } },
      }),
    },
  },
}));

let LandingNav, AuthProvider;

beforeAll(async () => {
  LandingNav = (await import("../components/ui/LandingNav")).LandingNav;
  AuthProvider = (await import("../context/AuthContext")).AuthProvider;
});

function renderNav(props = {}) {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <LandingNav onLaunch={() => {}} {...props} />
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("LandingNav", () => {
  test("renders brand, section links, CTA, and sign out", async () => {
    renderNav();
    expect(await screen.findByText("Conference Agent")).toBeInTheDocument();
    expect(screen.getByText("Features")).toBeInTheDocument();
    expect(screen.getByText("Pipeline")).toBeInTheDocument();
    expect(screen.getByText(/Get Started/)).toBeInTheDocument();
    expect(screen.getByText("Sign out")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to confirm it fails**

Run: `npm test -- --watchAll=false --testPathPattern=LandingNav`
Expected: FAIL — module `../components/ui/LandingNav` not found.

- [ ] **Step 3: Create the component with minimal render**

Create `src/components/ui/LandingNav.js`:

```js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { theme } from "../../theme";
import { NeonButton } from "./NeonButton";

export function LandingNav({ onLaunch }) {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToId = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const linkStyle = {
    background: "none",
    border: "none",
    padding: 0,
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    fontWeight: 500,
    fontFamily: "inherit",
    cursor: "pointer",
    transition: "color 0.2s ease",
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 32px",
        background: scrolled ? "rgba(10,10,20,0.7)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? theme.border : "transparent"}`,
        transition:
          "background 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease",
      }}
    >
      <button
        onClick={scrollToTop}
        style={{
          border: "none",
          padding: 0,
          cursor: "pointer",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "inherit",
          background: theme.gradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Conference Agent
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <button
          onClick={() => scrollToId("features")}
          style={linkStyle}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
          }
        >
          Features
        </button>
        <button
          onClick={() => scrollToId("pipeline")}
          style={linkStyle}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
          }
        >
          Pipeline
        </button>
        <NeonButton
          onClick={onLaunch}
          style={{ padding: "8px 18px", fontSize: 13 }}
        >
          Get Started →
        </NeonButton>
        <button
          onClick={handleSignOut}
          style={{
            ...linkStyle,
            color: theme.textDim,
            fontSize: 13,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.accent)}
          onMouseLeave={(e) => (e.currentTarget.style.color = theme.textDim)}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
```

- [ ] **Step 4: Run the test to confirm it passes**

Run: `npm test -- --watchAll=false --testPathPattern=LandingNav`
Expected: PASS — single test passes.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/LandingNav.js src/__tests__/LandingNav.test.js
git commit -m "feat: add LandingNav sticky navbar component"
```

---

## Task 2: Test that `onLaunch` is called when Get Started is clicked

**Files:**
- Modify: `src/__tests__/LandingNav.test.js`

- [ ] **Step 1: Add the failing test**

Append inside the `describe("LandingNav", ...)` block in `src/__tests__/LandingNav.test.js`:

```js
test("calls onLaunch when Get Started is clicked", async () => {
  const userEvent = (await import("@testing-library/user-event")).default;
  const onLaunch = jest.fn();
  renderNav({ onLaunch });
  await userEvent.click(await screen.findByText(/Get Started/));
  expect(onLaunch).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Run test to verify it passes**

Run: `npm test -- --watchAll=false --testPathPattern=LandingNav`
Expected: PASS — implementation already wires `onClick={onLaunch}` on the NeonButton.

- [ ] **Step 3: Commit**

```bash
git add src/__tests__/LandingNav.test.js
git commit -m "test: verify LandingNav Get Started invokes onLaunch"
```

---

## Task 3: Test that Sign out signs out and navigates to /login

**Files:**
- Modify: `src/__tests__/LandingNav.test.js`

- [ ] **Step 1: Add the failing test**

Append inside the `describe("LandingNav", ...)` block:

```js
test("Sign out calls supabase.signOut", async () => {
  const userEvent = (await import("@testing-library/user-event")).default;
  const { supabase } = require("../lib/supabase");
  renderNav();
  await userEvent.click(await screen.findByText("Sign out"));
  expect(supabase.auth.signOut).toHaveBeenCalled();
});
```

- [ ] **Step 2: Run test to verify it passes**

Run: `npm test -- --watchAll=false --testPathPattern=LandingNav`
Expected: PASS — `handleSignOut` calls `signOut()` from `useAuth()`, which delegates to `supabase.auth.signOut`.

- [ ] **Step 3: Commit**

```bash
git add src/__tests__/LandingNav.test.js
git commit -m "test: verify LandingNav Sign out invokes supabase signOut"
```

---

## Task 4: Wire `LandingNav` into `LandingPage` and add section IDs

**Files:**
- Modify: `src/pages/LandingPage.js`

- [ ] **Step 1: Add the import**

In `src/pages/LandingPage.js`, add to the imports block at the top (after the existing UI imports):

```js
import { LandingNav } from "../components/ui/LandingNav";
```

- [ ] **Step 2: Add top padding to the root div and render the navbar**

Find the root `<div>` (currently around line 125) and update its style to include `paddingTop: 64`. Then add `<LandingNav>` as the first child inside the existing `<div style={{ position: "relative", zIndex: 2 }}>` wrapper (currently around line 138).

Old:

```js
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: theme.bg,
        color: theme.text,
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <style>{GLOBAL_CSS}</style>

      <NeuralVortexBackground />

      <div style={{ position: "relative", zIndex: 2 }}>
      {/* Hero Section */}
      <HeroMeshBackground>
```

New:

```js
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        paddingTop: 64,
        background: theme.bg,
        color: theme.text,
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <style>{GLOBAL_CSS}</style>

      <NeuralVortexBackground />

      <div style={{ position: "relative", zIndex: 2 }}>
      <LandingNav onLaunch={() => setTransitioning(true)} />
      {/* Hero Section */}
      <HeroMeshBackground>
```

- [ ] **Step 3: Add `id` and `scrollMarginTop` to the Features section**

Find the Features section (currently `<section style={{ maxWidth: 1100, ... }}>` around line 224) and update.

Old:

```js
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
```

New:

```js
      <section
        id="features"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 24px",
          scrollMarginTop: 80,
        }}
      >
```

- [ ] **Step 4: Add `id` and `scrollMarginTop` to the Pipeline section**

Find the Pipeline `<motion.section>` (currently around line 279) and update.

Old:

```js
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "40px 24px 80px",
          textAlign: "center",
        }}
      >
```

New:

```js
      <motion.section
        id="pipeline"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "40px 24px 80px",
          textAlign: "center",
          scrollMarginTop: 80,
        }}
      >
```

- [ ] **Step 5: Remove the footer Sign out block**

Delete the entire footer `<div>` containing the Sign out span (currently lines ~414–432):

Remove this block entirely:

```js
      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "20px 24px 40px",
          fontSize: 12,
          color: theme.textDim,
        }}
      >
        <span
          style={{ cursor: "pointer", color: theme.accent }}
          onClick={async () => {
            await signOut();
            navigate("/login");
          }}
        >
          Sign out
        </span>
      </div>
```

- [ ] **Step 6: Remove the now-unused `useAuth` import and destructure**

Since `signOut` is no longer used in `LandingPage`, remove the import and the destructure.

Remove this import:

```js
import { useAuth } from "../context/AuthContext";
```

Remove this line from inside `LandingPage()`:

```js
  const { signOut } = useAuth();
```

Note: `useNavigate` and `navigate` are still used by the `SpiralTransition`'s `onComplete` — leave those alone.

- [ ] **Step 7: Run the dev server and verify manually**

Run: `npm start`

Manual verification checklist (open `http://localhost:3000`, sign in, navigate to landing page):

1. Navbar visible at top of page on load, transparent background over hero — brand text "Conference Agent" left, links + CTA + Sign out right.
2. Hero content not hidden under the navbar (top padding works).
3. Scroll down past hero — navbar background turns dark with blur, bottom border appears.
4. Click "Features" — page smooth-scrolls to the Features section, with the section heading visible (not hidden under nav).
5. Click "Pipeline" — page smooth-scrolls to the Pipeline section.
6. Click brand "Conference Agent" — page smooth-scrolls back to top, navbar background fades back to transparent.
7. Click "Get Started" in navbar — SpiralTransition plays and navigates to dashboard (same as the hero's Launch Pipeline button).
8. Click "Sign out" — signs out and navigates to `/login`.
9. Footer no longer shows the Sign out link.

If any item fails, stop and debug before continuing.

- [ ] **Step 8: Run the full test suite to confirm nothing regressed**

Run: `npm test -- --watchAll=false`
Expected: All tests pass (auth tests + new LandingNav tests).

- [ ] **Step 9: Commit**

```bash
git add src/pages/LandingPage.js
git commit -m "feat: wire LandingNav into LandingPage with section anchors"
```

---

## Self-review notes

- **Spec coverage:**
  - Sticky nav at top → Task 1 (`position: fixed`).
  - Links: Features, Pipeline, Get Started, Sign out → Task 1 render + Task 4 wiring.
  - Scroll-aware blur background → Task 1 (scroll listener + conditional styles).
  - Section anchors with smooth scroll → Task 1 (`scrollIntoView`) + Task 4 (ids + `scrollMarginTop`).
  - Footer Sign out removed → Task 4 step 5.
  - `LandingNav` self-contained for auth → Task 1 uses `useAuth` directly, parent only passes `onLaunch`.
- **Placeholder scan:** No TBDs, all code blocks complete, all paths absolute within the repo.
- **Type consistency:** `onLaunch` prop name used consistently across Task 1 (definition), Task 2 (test), Task 4 (wiring). Section ids `features` and `pipeline` used consistently in Task 1 (`scrollToId` calls) and Task 4 (id attributes).
