"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./env";
import { schemaTypes } from "./schema";

// The admin dashboard at /admin. Only people you invite in Sanity can log in.
export default defineConfig({
  name: "solodevx",
  title: "solo.devx · Blog admin",
  basePath: "/admin",
  projectId: projectId || "missing",
  dataset,
  apiVersion,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
});