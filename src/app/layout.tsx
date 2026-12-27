import type { Metadata, Viewport } from "next";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL, ldJson, siteGraph } from "@/lib/seo";
import { Suspense } from "react";
import Script from "next/script";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";
import { Cursor } from "@/components/cursor";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Chat } from "@/components/chat";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollPill } from "@/components/scroll-pill";
import { SiteChrome, NotOnBlog, OnlyOnBlog } from "@/components/site-chrome";
import { BlogFooter } from "@/components/blog/blog-footer";

// Fonts live in the project (src/fonts), so pages don't wait on Google's servers
const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }], // lets us stretch it to "Expanded"
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: "solo.devx",
  keywords: [
    "freelance web developer",
    "full-stack developer",
    "hire web developer",
    "Next.js developer",
    "React developer",
    "remote web developer",
    "web developer Nigeria",
    "web developer Lagos",
    "website security",
    "solo.devx",
    "Solomon Isu",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Solomon Isu", url: SITE_URL }],
  creator: "Solomon Isu",
  publisher: "solo.devx",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: "solo.devx",
    locale: "en_GB",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@_solodevx",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4fb" },
    { media: "(prefers-color-scheme: dark)", color: "#07060c" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ldJson(siteGraph()) }}
        />
        <ThemeProvider>
          <Suspense fallback={null}>
            <SiteChrome>
              <SmoothScroll />
              <ScrollPill />
              <NotOnBlog>
                <Cursor />
              </NotOnBlog>
              <Nav />
            </SiteChrome>
          </Suspense>
          {children}
          <Suspense fallback={null}>
            <SiteChrome>
              <NotOnBlog>
                <Footer />
                <Chat />
              </NotOnBlog>
              <OnlyOnBlog>
                <BlogFooter />
              </OnlyOnBlog>
            </SiteChrome>
          </Suspense>
        </ThemeProvider>
        {/* Umami visitor counter: only runs when NEXT_PUBLIC_UMAMI_ID is set */}
        {process.env.NEXT_PUBLIC_UMAMI_ID && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_ID}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}