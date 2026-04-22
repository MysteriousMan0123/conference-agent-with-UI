# Landing Page Sticky Navbar — Design

## Goal

Add a sticky horizontal navbar to the landing page with anchor links to in-page sections (Features, Pipeline, CTA), the existing primary CTA, and a Sign out action. The bar is fixed to the top of the viewport and applies a subtle blurred background once the user scrolls past the hero.

## Non-goals

- Active section highlighting (deferred — design choice B, not C).
- Mobile hamburger menu (out of scope; keep responsive via flex-wrap and hide non-essential items at narrow widths if needed, but no drawer).
- Reusing the navbar on other pages (this is landing-only for now).

## File layout

- **New:** `src/components/ui/LandingNav.js` — the sticky nav component.
- **Modified:** `src/pages/LandingPage.js` — render `<LandingNav />` at the top, add section `id`s, add top padding so content clears the fixed bar, remove the now-redundant footer Sign out link.

Lives under `src/components/ui/` to match the existing convention (`NeonButton`, `HeroMeshBackground`, `PipelineProgress`, etc.).

## Component API

```js
<LandingNav onLaunch={() => setTransitioning(true)} />
```

- **Props:**
  - `onLaunch` — called when the navbar's "Get Started" button is clicked. Lets the parent trigger the existing `SpiralTransition` flow.
- **Internal:** Uses `useAuth()` for sign-out and `useNavigate()` for redirect to `/login` — same pattern as the current footer Sign out. Self-contained so the parent doesn't need to wire auth.

## Component structure

Following existing project conventions (named export, inline styles using `theme`, framer-motion where it adds value):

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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ... render
}
```

## Layout & styling

- **Position:** `position: fixed; top: 0; left: 0; right: 0; zIndex: 100`. Always present on mount.
- **Height:** ~64px (`padding: "14px 32px"`).
- **Default (over hero):** `background: transparent; borderBottom: 1px solid transparent`.
- **Scrolled (`scrolled === true`):** `background: rgba(10,10,20,0.7); backdropFilter: blur(20px); WebkitBackdropFilter: blur(20px); borderBottom: 1px solid ${theme.border}`.
- **Transition:** `transition: background 0.25s ease, border-color 0.25s ease`.
- **Layout:** Flex row, `justifyContent: space-between`. Left cluster = brand text. Right cluster = links + CTA + sign out, `gap: 24`.
- **Brand:** Plain text "Conference Agent" using `theme.gradient` (gradient text), `fontWeight: 700, fontSize: 16`. Click → `scrollTo("top")` or `window.scrollTo({ top: 0, behavior: "smooth" })`.
- **Links (`Features`, `Pipeline`):** Styled as buttons with no border/background, `color: rgba(255,255,255,0.75)`, `fontSize: 14`, `fontWeight: 500`, hover → `color: #fff`. `cursor: pointer`.
- **Get Started:** Reuse `<NeonButton>` with smaller padding (`padding: "8px 18px", fontSize: 13`) so it fits the bar height. Calls `onLaunch`.
- **Sign out:** Plain text link, `color: theme.textDim`, `fontSize: 13`, hover → `color: theme.accent`. Calls `await signOut(); navigate("/login")`.

## Changes to LandingPage.js

1. **Import:** `import { LandingNav } from "../components/ui/LandingNav";`.
2. **Render:** Place `<LandingNav onLaunch={() => setTransitioning(true)} />` as the first child inside the root `<div>` (before `<NeuralVortexBackground />` doesn't matter visually since nav is fixed; place inside the `zIndex: 2` wrapper so it sits above the background).
3. **Top padding:** Add `paddingTop: 64` to the root `<div>` style so the hero clears the fixed bar.
4. **Section IDs:** Add `id="features"` to the Features `<section>` and `id="pipeline"` to the Pipeline `<motion.section>`. The navbar's "Get Started" calls `onLaunch` (not anchor-scrolling), so the CTA section needs no id.
5. **`scroll-margin-top`:** Add `scrollMarginTop: 80` to the styles of the Features and Pipeline sections so smooth-scroll lands below the fixed nav, not under it.
6. **Footer cleanup:** Remove the `<span>` Sign out link and its surrounding wrapper from the footer (lines ~414–432). Footer becomes empty — remove the wrapper too.

## Behavior summary

- Navbar is visible from page load, transparent over the hero.
- Scrolling past 80px applies blur + dark background — feels "lifted" above content.
- Clicking `Features` / `Pipeline` smooth-scrolls to that section.
- Clicking `Get Started` triggers the SpiralTransition → dashboard flow (same as hero CTA).
- Clicking `Sign out` signs out and redirects to `/login`.
- Clicking the brand scrolls to top.

## Risks / edge cases

- **Hero text under transparent nav:** The hero badge sits ~32px from top of hero content; with 64px nav padding, it should still read clearly. If contrast is an issue, the scrolled-state blur kicks in once the user scrolls — acceptable.
- **Scroll listener perf:** Using `{ passive: true }` and a single boolean state — negligible cost.
- **`scrollIntoView` browser support:** Smooth scroll is supported in all modern browsers; no polyfill needed.

## Out of scope (explicit)

- Active link highlighting via IntersectionObserver.
- Responsive collapse to hamburger on small screens (flex-wrap is acceptable for now).
- Reusing `LandingNav` on other authenticated pages.
