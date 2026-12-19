import type { Metadata } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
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

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"], // lets us stretch it to "Expanded"
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solodevx.vercel.app"),
  title: "solo.devx — Full-stack developer",
  description: "Full-stack developer. Build it. Break it.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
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