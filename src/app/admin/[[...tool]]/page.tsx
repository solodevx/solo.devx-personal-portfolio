import { sanityReady } from "@/sanity/env";
import { Studio } from "./studio";

export { metadata, viewport } from "next-sanity/studio";

export default function AdminPage() {
  if (!sanityReady)
    return (
      <main
        style={{
          maxWidth: 560,
          margin: "15vh auto",
          padding: 24,
          fontFamily: "system-ui",
          lineHeight: 1.6,
        }}
      >
        <h1>Blog admin isn&apos;t connected yet</h1>
        <p>Add NEXT_PUBLIC_SANITY_PROJECT_ID to .env.local (and Vercel), then restart the site.</p>
      </main>
    );
  return <Studio />;
}