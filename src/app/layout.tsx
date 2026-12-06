import SoundToggle from "@/components/sound-toggle";
import SmoothScroll from "@/components/smooth-scroll";
import CursorFollow from "@/components/cursor-follow";
import Footer from "@/components/footer";
import HighlighterCanvas from "@/components/highlighter-canvas";
import { introBootScript } from "@/components/intro/intro-config";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

// Display italic for the home hero headline (stand-in for the reference site's TRJN DaVinci).
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  variable: "--font-display",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Arms the first-visit home intro before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geist.variable,
          geistMono.variable,
          sourceSerif4.variable,
          playfair.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            {/* Case study transition: the home page shrinks inside .site-frame over this backdrop. */}
            <div className="case-backdrop" aria-hidden="true" />
            <div className="site-frame">
              <Navbar />
              <main className="site-shell">{children}</main>
              <Footer />
            </div>
            {modal}
          </TooltipProvider>
        </ThemeProvider>
        <SmoothScroll />
        <SoundToggle />
        <HighlighterCanvas />
        <CursorFollow />
      </body>
    </html>
  );
}
