import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaThreads } from "react-icons/fa6";
import { site } from "@/data/site";
import { FooterYear } from "./footer-year";
import { PrivacyBadge } from "./privacy-badge";
import { CraftedBy } from "./crafted-by";

const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  Threads: FaThreads,
} as const;

export function Footer() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-5 px-6 pb-4 pt-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-3">
          <PrivacyBadge />
          <p className="font-mono text-xs text-muted">
            © <FooterYear /> <span className="text-accent">[solo.devx]</span> ·
            Build it. Break it. Iterate.
          </p>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-5">
          {socials.map((s) => {
            const Icon = icons[s.label as keyof typeof icons];
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted transition-colors hover:text-fg"
              >
                {Icon ? <Icon className="h-4.5 w-4.5" /> : s.label}
              </a>
            );
          })}
          <Link
            href="/privacy"
            className="text-sm text-muted transition-colors hover:text-fg"
          >
            Privacy
          </Link>
        </nav>
      </div>

      <p aria-hidden="true" className="footer-mark headline select-none">
        SOLO.
        <br />
        DEVX
      </p>

      <CraftedBy />
    </footer>
  );
}