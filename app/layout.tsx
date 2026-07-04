/**
 * Root Layout Component
 *
 * This is the root layout file for the Next.js App Router. It wraps all pages
 * and defines global configurations including:
 * - SEO metadata (title, description, Open Graph, Twitter Cards)
 * - Google Fonts optimization using next/font
 * - Global styles via globals.css
 * - Common layout structure (Header, Footer)
 */

import type { Metadata } from "next";
import "./globals.css";

// Google Fonts Configuration
// next/font automatically optimizes fonts by self-hosting them, reducing layout shift
// and improving performance. Fonts are converted to CSS variables for easy use.
import { Cormorant_Upright, Open_Sans } from "next/font/google";

// components
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Primary font: Cormorant Upright (elegant serif for headings)
// Used for titles and headings throughout the site
const cormorant_upright = Cormorant_Upright({
  subsets: ["latin"], // Only load Latin character subset for performance
  weight: ["300", "400", "500", "600", "700"], // Available font weights
  variable: "--font-cormorant_upright", // CSS variable name for Tailwind
});

// Secondary font: Open Sans (clean sans-serif for body text)
// Used for body text, descriptions, and UI elements
const open_sans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"], // Extended weight range
  variable: "--font-open_sans", // CSS variable name for Tailwind
});

/**
 * SEO Metadata Configuration
 *
 * Comprehensive metadata setup for search engine optimization (SEO) and
 * social media sharing. This includes:
 * - Page titles with template support for dynamic pages
 * - Meta descriptions for search results
 * - Open Graph tags for Facebook/LinkedIn sharing
 * - Twitter Card tags for Twitter sharing
 * - Keywords for SEO
 * - Author information
 * - Robots directives for search engine crawling
 */
export const metadata: Metadata = {
  // Title configuration with template support
  // Template allows child pages to set their own title with site name appended
  title: {
    default: "Ember & Bean | Artisan Coffee House",
    template: "%s | Ember & Bean", // %s will be replaced with page-specific title
  },
  description:
    "Ember & Bean is a modern coffee shop landing page with warm visuals, signature brews, handcrafted menu highlights, and a premium frontend experience.",
  keywords: [
    "Ember & Bean",
    "coffee shop",
    "coffee house",
    "artisan coffee",
    "specialty coffee",
    "espresso",
    "latte",
    "cappuccino",
    "cold brew",
    "frontend",
  ],
  authors: [{ name: "Ember & Bean" }],
  creator: "Ember & Bean",
  publisher: "Ember & Bean",
  metadataBase: new URL("https://emberandbean.vercel.app"),
  alternates: {
    canonical: "/",
  },
  // Open Graph metadata for social media sharing (Facebook, LinkedIn, etc.)
  // These tags control how the site appears when shared on social platforms
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://emberandbean.vercel.app",
    siteName: "Ember & Bean",
    title: "Ember & Bean | Artisan Coffee House",
    description:
      "A premium coffee shop frontend with a cinematic hero, curated menu, and polished storytelling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ember & Bean | Artisan Coffee House",
    description:
      "A premium coffee shop frontend with a cinematic hero, curated menu, and polished storytelling.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  // Robots meta tags - Controls search engine crawling and indexing
  robots: {
    index: true,
    follow: true,
  },
  category: "Food & Beverage",
  applicationName: "Ember & Bean",
};

/**
 * RootLayout Component
 *
 * The root layout component that wraps all pages in the application.
 * This component:
 * - Provides the HTML structure (<html>, <body>)
 * - Applies font CSS variables to the body element for global font usage
 * - Renders the Header and Footer components that appear on every page
 * - Renders page-specific content via the {children} prop
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // Page content from individual route files
}>) {
  return (
    <html lang="en">
      {/* Font variables are applied to body so they're available throughout the app */}
      <body className={`${cormorant_upright.variable} ${open_sans.variable}`}>
        <Header />
        {/* {children} renders the page component (e.g., page.tsx content) */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
