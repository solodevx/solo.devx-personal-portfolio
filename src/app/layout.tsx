import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";
import { Cursor } from "@/components/cursor";
import "./globals.css";
import { Loader } from "@/components/loader";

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
  title: "solo.devx — Full-stack developer",
  description: "Full-stack developer. Build it. Break it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("sdx-seen"))document.documentElement.dataset.seen="1"}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <Loader />
          <Cursor />
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}