// Filled from .env.local / Vercel. Both are public IDs, not secrets.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2026-12-01";
export const sanityReady = /^[a-z0-9]+$/.test(projectId);