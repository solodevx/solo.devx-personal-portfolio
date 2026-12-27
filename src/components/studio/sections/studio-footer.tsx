import Link from "next/link";
import { FaFigma, FaGithub, FaLinkedinIn, FaMedium, FaThreads, FaXTwitter } from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import { Alien } from "../alien";
import { LazyVideo } from "../lazy-video";
import { Logo } from "@/components/logo";
import { CraftedBy } from "@/components/crafted-by";

const SOCIAL = [
  [FaGithub, "GitHub", "https://github.com/solodevx"],
  [FaLinkedinIn, "LinkedIn", "https://www.linkedin.com/in/chukwunnoso-isu/"],
  [FaXTwitter, "X", "https://x.com/_solodevx"],
  [FaThreads, "Threads", "https://www.threads.com/@solodevx"],
  [FaMedium, "Medium", "https://medium.com/@chukwunnoso.isu"],
  [SiSubstack, "Substack", "https://substack.com/@solodevx"],
  [FaFigma, "Figma", "https://www.figma.com/@solodevx"],
] as const;

const COLS: [string, [string, string][]][] = [
  [
    "Studio",
    [
      ["Services", "#services"],
      ["Work", "#work"],
      ["How I work", "#process"],
      ["Tools", "#tools"],
      ["FAQ", "#faq"],
    ],
  ],
  [
    "Earth",
    [
      ["Projects", "/#work"],
      ["About", "/#about"],
      ["Blog", "/blog"],
      ["Contact", "/#contact"],
    ],
  ],
];

const TREE = [
  [0, "app/"],
  [1, "page.tsx"],
  [1, "api/"],
  [2, "quote/route.ts"],
  [1, "studio/"],
  [2, "page.tsx"],
  [0, "middleware.ts"],
] as const;

const CODE = [
  ["k", "export const"],
  ["f", " headers = ["],
  ["s", '  { key: "Content-Security-Policy",'],
  ["s", "    value: \"default-src 'self'\" },"],
  ["s", '  { key: "X-Frame-Options", value: "DENY" },'],
  ["s", '  { key: "Strict-Transport-Security",'],
  ["s", '    value: "max-age=63072000" },'],
  ["f", "];"],
  ["c", ""],
  ["c", "// built to last, tested to break"],
  ["k", "export default async function"],
  ["f", " launch() {"],
  ["f", "  await test();  await secure();"],
  ["f", "  return ship();"],
  ["f", "}"],
] as const;

export function StudioFooter() {
  return (
    <footer className="sfoot" data-sec="footer">
      <LazyVideo
        className="sf-bg"
        src="/studio/footer-earth.mp4"
        poster="/studio/footer-earth-poster.jpg"
      />
      <div className="sf-cta">
        <div className="sf-copy" data-rv="up">
          <p className="sf-pill mono">
            <i /> START A PROJECT
          </p>
          <h2>
            Your next build
            <br />
            starts here.
          </h2>
          <p className="sf-lede">
            Websites, web apps, security and AI. Tell me what you need and I&apos;ll reply within 24
            hours.
          </p>
          <a href="#quote" className="sf-btn">
            Get a quote
          </a>
        </div>
        <div className="sf-panel" aria-hidden="true">
          <div className="sf-win">
            <div className="sf-tree">
              <p className="sf-tab mono">▦ Files</p>
              {TREE.map(([d, n], i) => (
                <p key={i} className="mono" style={{ paddingLeft: 12 + d * 14 }}>
                  {n.endsWith("/") ? "▾ " : "· "}
                  {n}
                </p>
              ))}
            </div>
            <div className="sf-code">
              <p className="sf-tab mono">{"</>"} Code</p>
              {CODE.map(([t, l], i) => (
                <p key={i} className="mono">
                  <span className="ln">{i + 1}</span>
                  <span className={t}>{l}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sf-cols" data-rv="up">
        <div className="sf-brand">
          <p className="sf-logo">
            <Logo className="sf-mark" />
            solo.devx <span>studio</span>
          </p>
          <p className="sf-blurb">
            One developer, start to finish.
            <br />
            Built to last, tested to break.
          </p>
          <div className="sf-social">
            {SOCIAL.map(([Icon, label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
        {COLS.map(([title, links]) => (
          <div key={title} className="sf-col">
            <p>{title}</p>
            {links.map(([l, h]) =>
              h.startsWith("/") ? (
                <Link key={l} href={h}>
                  {l}
                </Link>
              ) : (
                <a key={l} href={h}>
                  {l}
                </a>
              )
            )}
          </div>
        ))}
        <div className="sf-col sf-mail">
          <p>Say hello</p>
          <a className="sf-field" href="mailto:chukwunnoso.isu@gmail.com">
            <span>chukwunnoso.isu@gmail.com</span>
            <b aria-hidden="true">→</b>
          </a>
          <small>Replies within 24 hours</small>
          <Link href="/" data-earth className="sf-earth mono">
            ← BACK TO EARTH
          </Link>
        </div>
      </div>

      <div className="sf-bottom">
        <div className="sf-legal">
          <p className="mono">
            © 2026 <b>[solo.devx]</b> studio
          </p>
          <p className="mono">
            <Alien text="Build it. Break it. Iterate." />
          </p>
        </div>
        <p className="sf-word" data-rv="word" aria-hidden="true">
          studio
        </p>
        <CraftedBy />
      </div>
    </footer>
  );
}