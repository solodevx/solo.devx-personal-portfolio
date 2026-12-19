import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaThreads, FaMedium } from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import { site } from "@/data/site";
import { SUBSTACK } from "@/lib/blog-links";
import { FooterYear } from "../footer-year";
import { CraftedBy } from "../crafted-by";
import { Logo } from "../logo";

const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  Threads: FaThreads,
  Medium: FaMedium,
  Substack: SiSubstack,
} as const;

const medium =
  site.socials.find((s) => s.label === "Medium")?.href ?? "https://medium.com/@chukwunnoso.isu";

// The blog's own footer: only what a reader needs
export function BlogFooter() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-line">
      <div className="relative z-20 mx-auto grid max-w-7xl gap-10 px-6 pt-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div>
          <p className="flex items-center gap-2.5 text-xl font-semibold text-fg">
            <Logo className="h-7 w-auto" />
            Xcripte
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Notes on building, breaking and securing the web, written by a developer in Lagos.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-sm font-semibold text-fg">Keep reading</p>
          <a
            href={SUBSTACK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <SiSubstack className="h-4 w-4" /> Newsletter on Substack ↗
          </a>
          <a
            href={medium}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <FaMedium className="h-4 w-4" /> More on Medium ↗
          </a>
          <Link href="/blog" className="text-sm text-muted transition-colors hover:text-fg">
            All notes
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-sm font-semibold text-fg">solo.devx</p>
          <Link href="/" className="text-sm text-muted transition-colors hover:text-fg">
            Main
          </Link>
          <Link href="/studio" className="text-sm text-muted transition-colors hover:text-fg">
            Studio
          </Link>
          <Link href="/privacy" className="text-sm text-muted transition-colors hover:text-fg">
            Privacy
          </Link>
        </div>
      </div>

      <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-5 px-6 pb-4 pt-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-mono text-xs text-muted">
          © <FooterYear /> <span className="text-accent">[xcripte]</span> · by solo.devx
        </p>
        <nav aria-label="Social links" className="flex items-center gap-5">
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
        </nav>
      </div>

      <p aria-hidden="true" className="footer-mark mark-right headline mt-10 select-none md:mt-14">
        XCRIPTE
      </p>

      <CraftedBy side="left" />
    </footer>
  );
}