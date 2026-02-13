import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

/**
 * Global metadata for the Amaranto site.
 * Includes SEO tags, favicon configuration, and PWA manifest.
 */
export const metadata: Metadata = {
  title: "Amaranto - Nutrición Materno-Infantil",
  description:
    "Acompañamiento integral en nutrición materno-infantil. Lactancia, alimentación complementaria y crianza con amor.",

  /* ── Favicons & Icons ────────────────────────────────── */
  icons: {
    /** Default favicon served to all browsers */
    icon: [
      { url: "/favicon_io/favicon.ico", sizes: "any" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    /** Apple touch icon for iOS home‑screen bookmarks */
    apple: "/favicon_io/apple-touch-icon.png",
  },

  /* ── PWA Web Manifest ────────────────────────────────── */
  manifest: "/favicon_io/site.webmanifest",

};

/**
 * Viewport configuration for mobile browser chrome.
 * Separated from metadata per Next.js 14+ requirements.
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-viewport
 */
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-background-light text-gray-800 font-display antialiased selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
