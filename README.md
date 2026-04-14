# OrgMind Copilot

This app is a Vite + React + Supabase project with authentication and multiple knowledge features.

## Environment Variables

Create a `.env` file in the project root with:

```env
VITE_SUPABASE_URL="https://<project-ref>.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="<supabase-anon-key>"
VITE_SUPABASE_PROJECT_ID="<project-ref>"
```

## Current Backend Status

- Auth is connected to Supabase (`sign up`, `sign in`, `reset password`, `sign out`).
- `Knowledge Search` calls a Supabase Edge Function: `knowledge-search`.
- Dashboard, Decisions, Experts, Knowledge Gaps, Admin, and Drafting pages still use mock/static data in `src/data/mockData.ts` or inline arrays.

## What Is Required For Production Readiness

### 1) Supabase Database Schema (minimum)

Create and secure these tables (with RLS policies):

- `profiles` (user profile + role)
- `decisions`
- `experts`
- `knowledge_gaps`
- `connectors`
- `audit_logs`
- `search_history`
- `dashboard_metrics`
- `documents` (knowledge sources metadata)

Each table should include:

- `id` UUID primary key
- `created_at` and `updated_at` timestamps
- `org_id` UUID for multi-tenant isolation

### 2) Supabase Auth + Authorization

- Enable email authentication and email templates.
- Add app roles in `profiles` (`admin`, `manager`, `employee`).
- Enforce Row Level Security by `org_id` and role.
- Restrict Admin page routes/actions to admins only.

### 3) Edge Functions

Implement these Supabase functions:

- `knowledge-search` (already referenced in UI)
- `draft-generate` (for Drafting Assistant)
- `connector-sync` (trigger ingestion for data sources)
- `metrics-refresh` (recompute KPI snapshots)

### 4) External API Keys (only if you use them)

Depending on your integrations/features:

- LLM provider key (OpenAI/Anthropic/Gemini) for AI search/drafting
- Embedding/model key (if separate from chat model)
- Vector DB credentials (if not using pgvector in Supabase)
- Connector keys:
  - Google Drive OAuth client ID/secret
  - Notion integration token
  - Confluence API token
  - SharePoint / Microsoft Graph credentials
- Optional telemetry/monitoring keys (Sentry, PostHog, etc.)

Store server-only secrets in Supabase project secrets (not in client `.env`).

### 5) Frontend Changes Needed

- Replace imports from `src/data/mockData.ts` with Supabase queries/hooks.
- Add loading/error/empty states for all pages.
- Use React Query for caching, invalidation, and optimistic updates.
- Add pagination/filtering server-side for large lists.

### 6) Deployment and Ops

- Set production env vars in hosting platform.
- Configure Supabase redirect URLs for auth callbacks.
- Add CI checks: lint, test, build.
- Add error monitoring and audit logging coverage.
- Backup strategy and retention policy for Supabase.

## Local Development

```bash
npm install
npm run dev

## Supabase Edge Functions

Deploy required functions:

```bash
supabase functions deploy knowledge-search
supabase functions deploy draft-generate
```

Set required server secrets:

```bash
supabase secrets set AI_GATEWAY_API_KEY=your_server_key
supabase secrets set AI_GATEWAY_URL=https://your-ai-gateway.example.com/v1/chat/completions
```

## Security Checklist

- Keep `.env` uncommitted (repo now ignores `.env*` except `.env.example`).
- Never place provider secrets in frontend `VITE_*` variables.
- Rotate any API keys that were previously stored in plaintext in local env files.
```

## Build

```bash
npm run build
```
