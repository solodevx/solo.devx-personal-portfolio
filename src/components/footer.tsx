import Link from "next/link";
import { site } from "@/data/site";
import { FooterYear } from "./footer-year";
import { PrivacyBadge } from "./privacy-badge";

export function Footer() {
  const socials = site.socials.filter((s) => s.href); // hide empty ones

  return (
    <footer className="relative overflow-hidden border-t border-line">
      {/* Top line: shield · © year [solo.devx] · slogan | links */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-5 px-6 pb-4 pt-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-3">
          <PrivacyBadge />
          <p className="font-mono text-xs text-muted">
            © <FooterYear /> <span className="text-accent">[solo.devx]</span> ·
            Build it. Break it. Iterate.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="text-muted transition-colors hover:text-fg"
            >
              Email
            </a>
          )}
          <Link
            href="/privacy"
            className="text-muted transition-colors hover:text-fg"
          >
            Privacy
          </Link>
        </nav>
      </div>

      {/* Giant faded wordmark */}
      <p aria-hidden="true" className="footer-mark headline select-none">
        SOLO.
        <br />
        DEVX
      </p>

      {/* Very bottom: almost invisible until hovered */}
      <Link
        href="/studio"
        className="absolute bottom-4 right-6 z-10 font-mono text-[11px] tracking-[0.15em] text-muted/30 transition-colors duration-300 hover:text-accent md:right-10"
      >
        crafted by solo.devx
      </Link>
    </footer>
  );
}