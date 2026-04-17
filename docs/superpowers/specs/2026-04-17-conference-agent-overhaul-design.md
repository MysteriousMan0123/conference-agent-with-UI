# Conference Agent Overhaul — Design Spec

**Goal:** Transform the Conference Agent from a monolithic prototype with fake auth into a polished, production-quality application with real authentication, a product landing page, premium UI components, animations, and 3D elements.

**Architecture:** React SPA (CRA) with Supabase for authentication, react-router-dom for routing, Framer Motion for animations, and 21st.dev components for UI primitives. The existing n8n webhook pipeline remains unchanged.

**Tech Stack:** React 19, Supabase Auth, react-router-dom, framer-motion, @supabase/supabase-js, 21st.dev components (Neon Button, Glass Button, Gradient Menu, 3D hero)

---

## Section 1: File Decomposition

Break the monolithic `App.js` (1978 lines) into a clean file structure. Pure extraction — no logic or visual changes.

```
src/
├── index.js                    (existing, unchanged)
├── App.js                      (slim: routing + auth gate only)
├── config.js                   (webhook URLs + Supabase config, reads from env)
├── theme.js                    (theme object + global CSS string)
├── styles.js                   (S style object, imports theme)
├── components/
│   ├── StepLoader.js           (extracted as-is)
│   ├── DataTable.js            (extracted as-is)
│   └── Sidebar.js              (extracted from App's sidebar JSX)
├── hooks/
│   └── useStepProgress.js      (extracted as-is)
├── pages/
│   ├── LoginPage.js            (extracted as-is for now)
│   ├── UploadPage.js           (extracted as-is)
│   ├── EnrichmentPage.js       (extracted as-is)
│   ├── LifecyclePage.js        (extracted as-is)
│   ├── VerificationPage.js     (extracted as-is)
│   └── ResultsPage.js          (extracted as-is)
└── utils/
    ├── badges.js               (zbColor, matchColor, lifecycleColor)
    └── csv.js                  (downloadCSV)
```

Shared dependencies flow downward: `theme.js` → `styles.js` → components/pages. `config.js` is the single source for all environment-dependent values.

## Section 2: Environment Variables

`.env` file at project root with `REACT_APP_` prefixed variables for:
- Supabase URL and anon key
- All 5 webhook URLs

`config.js` reads from `process.env`. `.env` added to `.gitignore`. `.env.example` committed with placeholder values.

## Section 3: Authentication (Supabase)

**New dependencies:** `@supabase/supabase-js`, `react-router-dom`

**New files:**
- `src/lib/supabase.js` — Supabase client initialization
- `src/context/AuthContext.js` — React context providing `user`, `session`, `loading`, `signIn`, `signUp`, `signOut`; restores session on mount; subscribes to auth state changes
- `src/components/ProtectedRoute.js` — Redirects unauthenticated users to `/login`, shows loading spinner while session is being checked
- `src/pages/LoginPage.js` — Rewritten with real Supabase `signIn`, error handling (invalid credentials, network errors), loading state, link to signup
- `src/pages/SignupPage.js` — Email, password, confirm password; client-side validation; Supabase `signUp`; handles success, user-exists, weak-password errors; link back to login

**Routes:**
- `/login` — public (redirects to `/` if authenticated)
- `/signup` — public (redirects to `/` if authenticated)
- `/` — Landing page (protected)
- `/dashboard` — Pipeline UI with sidebar (protected)

**Sign out** clears session and redirects to `/login`.

**Tests (TDD, auth logic only):**
- signIn with valid credentials sets user
- signIn with invalid credentials shows error
- signUp with mismatched passwords shows client-side error
- ProtectedRoute redirects when no session
- ProtectedRoute renders children when session exists
- Session persistence on mount

## Section 4: Landing Page

**New file:** `src/pages/LandingPage.js`

**Route:** `/` (protected)

**Content (based on what the n8n pipeline does):**

1. **Hero Section**
   - 3D interactive animation from 21st.dev (globe, particles, or abstract)
   - Headline: "Turn Conference Badges Into Qualified Leads"
   - Subheadline: "Upload attendee lists, and let AI extract, enrich, verify, and score every contact — in minutes, not days."
   - Neon Button CTA → "Launch Pipeline" → `/dashboard`

2. **Feature Highlights** (4 glassmorphism cards)
   - Smart Extraction — OCR from PDFs and photos
   - Apollo Enrichment — Emails, phones, LinkedIn
   - Lifecycle Intelligence — HubSpot customer/lead/prospect stages
   - Email Verification — ZeroBounce deliverability validation
   - Each card: Lucide SVG icon, title, description, 3D tilt on hover

3. **Pipeline Visualization**
   - Horizontal flow: Upload → Extract → Enrich → Verify → Export
   - Animated connectors, scroll-triggered reveal

4. **Bottom CTA**
   - Neon Button: "Get Started" → `/dashboard`

## Section 5: 21st.dev Components

Source from 21st.dev and place in `src/components/ui/`:

- **NeonButton.js** — All primary CTAs (login, signup, pipeline actions, landing CTAs). Supports loading state + disabled state.
- **GlassButton.js** — Secondary actions (Sync Waterfall, Download CSV, filters, sign out).
- **GradientMenu.js** — Sidebar navigation.
- **3D Hero Component** — Landing page background/ambient element.

**Replacement sweep:** Every `S.btn("primary")` → `NeonButton`, every `S.btn("outline")` → `GlassButton`. Remove `S.btn` style function.

## Section 6: Animations & Motion

**New dependency:** `framer-motion`

**Page transitions:** `AnimatePresence` with `mode="wait"`, fade + slide-up enter, fade exit, ~250ms.

**Landing page:** Staggered hero text, staggered feature cards (100ms delay), scroll-triggered pipeline visualization, fade-up bottom CTA.

**Pipeline UI:** Fade-in page titles, staggered stat cards (80ms), fade-in tables, animated StepLoader steps.

**Micro-interactions:** `whileTap={{ scale: 0.97 }}` on buttons, animated file chip add/remove, slide-in error/success bars.

**3D effects:** CSS perspective tilt on feature cards (via `useTiltEffect` hook), subtle parallax on hero, floating decorative elements.

**Typing indicator:** Three-dot pulse animation in StepLoader for active steps.

**New file:** `src/hooks/useTiltEffect.js`

**Performance:** Transform/opacity only, `prefers-reduced-motion` respected.

## Section 7: Overall UI/UX Polish

**Theme additions:** `surfaceGlass` and `borderGlow` colors.

**Glassmorphism:** Subtle backdrop-blur + semi-transparent bg on feature cards, sidebar, login/signup cards, stat cards. Never overdone — readability first.

**Responsive breakpoints:**
- Mobile (< 768px): Sidebar → hamburger overlay, stat cards stack, tables scroll horizontally
- Tablet (768-1024px): Sidebar narrows
- Desktop (> 1024px): Current layout

**Typography:** DM Sans stays. Minimum 16px body on mobile.

**Accessibility:** Focus-visible rings on all interactives, 4.5:1 contrast maintained, `prefers-reduced-motion` respected.

**Scrollbar:** Current custom scrollbar kept, add `scrollbar-gutter: stable`. `html { scroll-behavior: smooth }`.
