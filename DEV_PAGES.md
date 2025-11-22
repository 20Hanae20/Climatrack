# Development-Only Pages

This document explains development-only pages and components that exist in the codebase but are not accessible in production builds.

## Overview

Some pages and features are useful during development and testing but should not be exposed in production. These are stored outside the `src/app` directory to prevent Next.js from creating routes for them.

## Dev-Only Pages

### `/src/dev/recognition-test.tsx`

**Purpose:** Comprehensive facial recognition testing interface with camera capture and debugging tools.

**Original location:** Was previously at `/src/app/recognition/test/page.tsx` but moved to avoid production build.

**Features:**

- Live camera feed with face detection
- Descriptor extraction and comparison
- Manual registration testing
- Debug output for face recognition API

**How to use in development:**

1. This is a standalone component file (not a routed page)
2. To test locally, you can import it into a temporary dev route or create a simple dev server
3. Alternative: The production-safe route `/recognition/test` exists but returns null (placeholder)

**Why it was moved:**

- Contains large JSX with complex state that caused production build errors
- Uses browser-only APIs (camera, canvas) that aren't needed in SSR
- Development tool not intended for end users

## Testing Dev Pages

If you need to test dev-only pages:

1. **Option 1: Temporary Route** (Development only)

   ```tsx
   // Create src/app/dev-test/page.tsx
   import RecognitionTest from "@/dev/recognition-test";
   export default RecognitionTest;
   ```

   Access at http://localhost:3000/dev-test (remember to delete before production)

2. **Option 2: Use production /recognition page instead**
   The production `/recognition` route (not `/recognition/test`) provides the main facial recognition feature.

## Notes

- Dev-only files are excluded from TypeScript checking via `tsconfig.json` (any files in `/src/dev/`)
- These files are never bundled into production builds
- For debugging facial recognition in production, use the main `/recognition` page with browser DevTools

## Guidelines for Adding Dev Pages

If you need to add new dev-only pages:

1. Place them in `/src/dev/` directory
2. Do NOT create routes in `/src/app/` for them
3. Document them in this file
4. Test that production build succeeds (`npm run build`)
5. Add to `.gitignore` if they contain sensitive test data

## Related Production Pages

- `/recognition` - Production facial recognition with check-in
- `/dashboard/student/register-photo` - Student photo registration
- `/dashboard/trainer/register-photo` - Trainer photo registration
- `/admin/register-photo` - Admin photo registration

These production routes use the same face recognition APIs but with simpler UIs suitable for end users.
