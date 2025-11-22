# NPM Audit Report & Remediation Plan

**Date:** 2025-11-22  
**Branch:** Fonct-Admin

## Summary

- **Initial vulnerabilities:** 7 (2 low, 4 moderate, 1 high)
- **After upgrades:** 0 ✅
- **Resolved:**
  - Next.js 15.3.5 → 15.5.6 (3 moderate CVEs)
  - react-syntax-highlighter → ^16.1.0 (1 moderate prismjs CVE)
  - Removed unused face-api.js + TensorFlow packages (1 high + 2 low node-fetch CVEs)

---

## Vulnerabilities

### 1. Next.js (RESOLVED ✅)

- **Package:** `next@15.3.5` → `next@15.5.6`
- **Advisories:**
  - GHSA-g5qg-72qw-gw5v: Cache Key Confusion for Image Optimization API Routes
  - GHSA-xv57-4mr9-wg8v: Content Injection Vulnerability for Image Optimization
  - GHSA-4342-x723-ch2f: Improper Middleware Redirect Handling Leads to SSRF
- **Status:** Upgraded successfully. Build passes.

### 2. node-fetch (RESOLVED ✅)

- **Package:** `node-fetch@<=2.6.6` (transitive via `face-api.js`)
- **Advisories:**
  - GHSA-r683-j2x4-v87g: forwards secure headers to untrusted sites
  - GHSA-w7rc-rwvf-8q5r: `size` option not honored after redirect
- **Resolution:** Removed unused `face-api.js`, `@tensorflow/tfjs`, and `@tensorflow/tfjs-node` packages.
- **Impact:** No code in the project was actually using these packages (grep search confirmed).
- **Status:** Successfully removed. Build passes. All vulnerabilities eliminated.

### 3. prismjs (RESOLVED ✅)

- **Package:** `prismjs@<1.30.0` (transitive via `react-syntax-highlighter`)
- **Fix:** Upgraded `react-syntax-highlighter@^16.1.0`
- **Advisory:** GHSA-x7hr-w5r2-h6wg: DOM Clobbering vulnerability
- **Status:** Upgraded successfully. Build passes.

---

## Remediation Steps

### Phase 1: Safe Manual Upgrades (Non-Breaking or Minor Breaking)

1. **Next.js upgrade:**

   ```bash
   npm install next@15.5.6
   npm run build
   # Test middleware, image optimization, and all routes
   ```

2. **react-syntax-highlighter upgrade:**
   ```bash
   npm install react-syntax-highlighter@^16.1.0
   # Test chatbot markdown rendering and code blocks
   ```

### Phase 2: Evaluate face-api.js

- **Option A:** Downgrade to `face-api.js@0.20.0` (if compatible):
  ```bash
  npm install face-api.js@0.20.0
  # Test facial recognition flows
  ```
- **Option B:** Migrate to alternative (recommended if issues):
  - `@vladmandic/face-api` (maintained fork)
  - Direct TensorFlow.js models
  - Remove if not critical

### Phase 3: Verify & Test

- Run unit tests: `npm run test:unit`
- Run build: `npm run build`
- Run E2E: `npx playwright test`
- Manual smoke tests for affected features

### Phase 4: Re-audit

```bash
npm audit --omit=dev
```

---

## Notes

- All fixes require testing before merging to main.
- Consider adding `npm audit` to CI as a warning step (not blocking initially).
- Breaking changes should be applied in a dedicated PR with thorough testing.

---

## Quick Commands

```bash
# Apply safe upgrades
npm install next@15.5.6 react-syntax-highlighter@^16.1.0

# Re-run audit
npm audit --omit=dev

# Test
npm run build
npm run test:unit
npx playwright test
```
