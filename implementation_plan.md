# Implementation Plan - Custom Portfolio Analytics & Dashboard

This plan outlines the design and implementation of a custom, lightweight, privacy-focused analytics system for your portfolio. This allows tracking visits, clicks, and logins without integrating Google Analytics or any third-party script.

## User Review Required

Please review the following design decisions:

1. **Production Database Choice**: 
   - For **local development**, we will implement a file-system JSON database (`portfolio/data/analytics.json`) so the project runs and tracks out of the box with zero setup.
   - For **production deployment** (e.g., on Vercel), local files are ephemeral. We recommend using **Supabase** or **Firebase Firestore** as they have excellent free tiers. We will write an adapter interface so that simply setting environment variables (like `SUPABASE_URL` or `FIREBASE_PROJECT_ID`) will automatically activate cloud storage in production.
2. **"Visitor Logins" Interpretation**:
   - Currently, a public portfolio has no user accounts. We propose tracking two forms of logins:
     - **Admin Logins**: Logins to the Analytics Dashboard (`/admin/login`) by you.
     - **Visitor Guestbook Sign-in (Optional)**: A simple interactive widget (e.g., in the Contact section) where visitors can "Sign in to the Portfolio Guestbook" with a name/nickname. This allows tracking how many distinct people logged in and interacted.
     - *Please let me know if you had a different type of visitor login in mind.*

---

## Proposed Changes

### 1. Database & Storage Layer

#### [NEW] [analyticsDb.ts](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/lib/analyticsDb.ts)
A database client adapter that exposes an interface for reading and writing analytics data:
- `recordPageview(url: string, referrer: string, sessionSignature: string, ua: string)`
- `recordClick(url: string, elementId: string, elementTag: string, elementText: string, elementHref: string, label: string)`
- `recordLogin(userType: 'admin' | 'visitor', username: string)`
- `getSummary()`: Aggregates total pageviews, unique visits, click events, logins, and distributions.
- **Backend Implementation**:
  - Dynamically switches to Supabase or Firebase if credentials exist in `.env`.
  - Falls back to `portfolio/data/analytics.json` locally.

---

### 2. Frontend Analytics Client

#### [NEW] [AnalyticsTracker.tsx](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/Components/AnalyticsTracker.tsx)
A client-side tracker injected into the root layout:
- Tracks page navigation changes using Next.js App Router hooks (`usePathname`, `useSearchParams`).
- Sets a temporary session ID in `sessionStorage` to count unique visits.
- Attaches a global click event listener to the document to automatically capture clicks on links, buttons, and social icons without manual instrumentation.
- Can be augmented with a `data-track-id` or `data-track-label` on specific elements for extra clarity.

#### [MODIFY] [layout.tsx](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/layout.tsx)
- Embed the `<AnalyticsTracker />` component.

---

### 3. API Handlers

#### [NEW] [route.ts (track)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/api/analytics/track/route.ts)
- Receives JSON tracking payload (pageview or click).
- Hashes IP address + User Agent to generate a secure, anonymous `visitor_hash` (protects user privacy while tracking unique visits accurately).

#### [NEW] [route.ts (login)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/api/admin/login/route.ts)
- Verifies the admin password (defined in `.env` as `ADMIN_PASSWORD`).
- Sets a secure, HTTP-only cookie with a signed session token.

#### [NEW] [route.ts (logout)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/api/admin/logout/route.ts)
- Clears the admin session cookie.

#### [NEW] [route.ts (check)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/api/admin/check/route.ts)
- Verifies if the request has a valid admin session cookie.

#### [NEW] [route.ts (summary)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/api/analytics/summary/route.ts)
- Checks admin cookie authorization.
- Reads aggregated statistics from the analytics database and returns them.

---

### 4. Admin Analytics Dashboard

#### [NEW] [page.tsx (login)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/admin/login/page.tsx)
- A sleek, centered login page matching the portfolio's premium aesthetic.
- Password form to authenticate admin.

#### [NEW] [page.tsx (dashboard)](file:///c:/Users/minin/Documents/GitHub/InternPortfolio/portfolio/app/admin/page.tsx)
- A state-of-the-art admin panel showing:
  - **KPI Cards**: Page Views, Unique Visitors, Clicks, Logins.
  - **SVG Charts**: Sleek, animated graphs for traffic over time and click distributions.
  - **Popular Links & Buttons Table**: Lists exactly what links or buttons are clicked, how many times, and on what pages.
  - **Visitor Profiles**: Aggregated logs of browsers, operating systems, referrers, and login sessions.

---

## Verification Plan

### Manual Verification
1. **Local Tracking Validation**:
   - Start the dev server (`npm run dev`).
   - Navigate pages and click buttons (e.g. social icons, resume downloads).
   - Check that `portfolio/data/analytics.json` is created and populating.
2. **Dashboard Verification**:
   - Access `/admin/login` and authenticate using the set password.
   - Ensure the `/admin` dashboard populates with charts, tables, and click logs.
   - Test click tracking in real-time and verify it updates on the dashboard.
