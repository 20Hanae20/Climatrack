<!-- .github/copilot-instructions.md - Guidance for AI coding agents working on this repo -->

# Copilot instructions for WorkshopAI / School Management

> **Note:** The project has migrated from Prisma/SQLite to MongoDB with Mongoose. Prisma-specific steps are deprecated — see `README.md` / `QUICK_START.md` for current MongoDB instructions.

Objective

- Help an AI coding agent be productive quickly by describing the project's architecture, important files, conventions, developer workflows, and concrete examples.

Quick facts

- Stack: Next.js (App Router) + TypeScript, Tailwind/shadcn UI, MongoDB + Mongoose (MongoDB in dev)
- App code: `src/app` (pages + API routes)
- Mongoose models: `src/models/*` (DB models)
- Shared libs: `src/lib` (e.g., `auth.ts`, `password.ts`, `db.ts`, `auth-service.ts`)
- UI components: `src/components` and `src/components/ui` (shadcn components)

Big-picture architecture (what to know)

- Frontend and backend live in the same Next.js repo using App Router. UI pages are under `src/app/*`; API endpoints are under `src/app/api/*` and use `route.ts` files.
- Authentication: JWTs + HttpOnly cookies. See `src/lib/auth.ts`, `src/lib/password.ts`, and `src/app/api/auth/*` routes.
  -- Database: MongoDB is the source of truth and Mongoose is used for models. Set `MONGODB_URI` to your MongoDB connection string. See `src/lib/db.ts` and `src/models`.
- Real-time / integrations: Socket usage exists in `src/lib/socket.ts` and chatbot component(s) in `src/components/ChatbotComponent.tsx`.
- Face recognition: UI pages and flows for facial check-in live under `src/app/recognition` and student dashboard pages — camera capture → canvas → API call → attendance record.

-- Critical developer workflows (concrete commands)

- Install: `npm install`
- Seed local MongoDB: `npm run db:seed` (runs `scripts/seed-mongo.ts`)
- Dev server: `npm run dev` (default port 3000)
- Build & start (prod): `npm run build` then `npm start`
- Useful troubleshooting commands in `COMMANDS_REFERENCE.md` and `QUICK_START.md` — consult them for error recipes.

Project-specific conventions & patterns

- Single auth page: Login + Register are combined in `src/app/auth/login/page.tsx`. When modifying auth flows update both UI and `src/app/api/auth/*` routes.
- API shape: API endpoints follow Next.js route handlers under `src/app/api/<resource>/.../route.ts`. Look for `req.json()` / `NextResponse` style handlers.
- Role-based redirects: dashboards are split by role under `src/app/dashboard/{student,trainer,admin}` — use middleware in `src/middleware.ts` to enforce access.
- Shared services: business logic often lives in `src/lib/*` (e.g., `auth-service.ts`), keep handlers thin and reuse these libs.
- UI primitives: `src/components/ui` holds shadcn-style components; prefer composing these over ad-hoc markup.

Integration points & environment variables

- Database: MongoDB — set `MONGODB_URI` to your connection string (see `README.md`)
- Auth: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `JWT_SECRET`
- AI services (optional): `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` — chatbot integrations are optional; code expects keys in env when used
- File uploads: local `public/uploads` in dev; production should swap to cloud storage (S3, etc.)

Patterns to follow when editing code

- Keep API handlers thin; call into `src/lib/*` services for DB/auth logic.
- Respect role checks in middleware — modify `src/middleware.ts` if adding new protected routes.
- When changing DB models update `prisma/schema.prisma` and run `npm run db:push` + `npm run db:generate`.
- Reuse `ChatbotComponent.tsx` for chatbot UIs; maintain consistent message schema stored via `src/app/api/chatbot`.

Examples (where to look)

- Auth endpoints & logic: `src/app/api/auth/*`, `src/lib/auth.ts`, `src/lib/auth-service.ts`
- Attendance + face flow: `src/app/api/attendance/route.ts`, `src/app/recognition/*`, `src/app/dashboard/student/register-photo` and `src/app/dashboard/*/attendance` pages
  -- Mongoose models: `src/models` (look for `User`, `Student`, `Trainer`, `Attendance`, `FaceRecognition`)
- Commands & workflows: `COMMANDS_REFERENCE.md`, `QUICK_START.md`, `IMPLEMENTATION_GUIDE.md` (these contain exact scripts and troubleshooting tips)

What NOT to change without coordination

- Global auth middleware (`src/middleware.ts`), Prisma schema without syncing steps, and public environment secrets. Any change touching these should include the matching DB and env updates.

Testing & validation hints

- Manual test accounts listed in `QUICK_START.md` (admin/test accounts) — useful for quick smoke tests.
- Use a MongoDB client (MongoDB Compass, `mongosh`, or `mongo`) to inspect collections after running attendance edge cases.

If you make a patch

- Run `npm install` (if you added deps), `npm run db:generate` if Prisma types changed, and `npm run dev` to smoke-test locally.
- Add or update entries in `COMMANDS_REFERENCE.md` when you introduce new scripts.

Questions for maintainers (ask when unsure)

- Which AI/chatbot provider should be considered canonical (OpenAI vs Anthropic) for new chatbot features?
- Are there plans to replace SQLite with Postgres in staging/production (affects migrations)?

End of file — please ask maintainers for clarification if any section is unclear.
