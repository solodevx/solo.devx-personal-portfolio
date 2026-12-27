import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaThreads, FaMedium, FaFigma } from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import { site } from "@/data/site";
import { FooterYear } from "./footer-year";
import { PrivacyBadge } from "./privacy-badge";
import { CraftedBy } from "./crafted-by";
import { Logo } from "./logo";

const cols: [string, [string, string][]][] = [
  [
    "Explore",
    [
      ["Projects", "#work"],
      ["About", "#about"],
      ["Experience", "#experience"],
      ["Certificates", "#certificates"],
      ["Blog", "/blog"],
    ],
  ],
  [
    "Studio",
    [
      ["Services", "/studio#services"],
      ["How I work", "/studio#process"],
      ["Tools", "/studio#tools"],
      ["FAQ", "/studio#faq"],
      ["Get a quote", "/studio#quote"],
    ],
  ],
];

const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  Threads: FaThreads,
  Medium: FaMedium,
  Substack: SiSubstack,
  Figma: FaFigma,
} as const;

export function Footer() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-line">
      <div className="relative z-20 mx-auto grid max-w-7xl gap-8 px-6 pt-10 md:grid-cols-[1.4fr_.8fr_.8fr_1.2fr] md:px-10 md:pt-12">
        <div>
          <p className="flex items-center gap-2.5 text-xl font-semibold text-fg">
            <Logo className="h-7 w-auto" />
            solo.devx
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            One developer, start to finish.
            <br />
            Built to last, tested to break.
          </p>
        </div>
        {cols.map(([title, links]) => (
          <div key={title} className="flex flex-col gap-2.5">
            <p className="mb-1 text-sm font-semibold text-fg">{title}</p>
            {links.map(([label, href]) =>
              href.startsWith("/") ? (
                <Link
                  key={label}
                  href={href}
                  className="text-sm text-muted transition-colors hover:text-fg"
                >
                  {label}
                </Link>
              ) : (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-muted transition-colors hover:text-fg"
                >
                  {label}
                </a>
              )
            )}
          </div>
        ))}
        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-sm font-semibold text-fg">Say hello</p>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center justify-between gap-3 rounded-xl border border-line py-1.5 pl-3.5 pr-1.5 text-sm text-fg transition-colors hover:border-accent"
          >
            <span className="truncate">{site.email}</span>
            <span
              aria-hidden="true"
              className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-accent text-white"
            >
              →
            </span>
          </a>
          <span className="text-xs text-muted">Replies within 24 hours</span>
        </div>
      </div>
      <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-5 px-6 pb-4 pt-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-3">
          <PrivacyBadge />
          <p className="font-mono text-xs text-muted">
            © <FooterYear /> <span className="text-accent">[solo.devx]</span> · Build it. Break it.
            Iterate.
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
                {Icon ? <Icon className="h-4.5 w-4.5" aria-hidden="true" /> : s.label}
              </a>
            );
          })}
          <Link href="/privacy" className="text-sm text-muted transition-colors hover:text-fg">
            Privacy
          </Link>
        </nav>
      </div>

      <p aria-hidden="true" className="footer-mark headline mt-10 select-none md:mt-14">
        SOLO.
        <br />
        DEVX
      </p>

      <CraftedBy />
    </footer>
  );
}