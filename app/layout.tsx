import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/content/site-config";
import "./globals.css";

const title = `${siteConfig.name} — ${siteConfig.role}`;
const description = siteConfig.pitch;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: title,
    template: `%s · ${siteConfig.name}`,
  },
  description,
  applicationName: `${siteConfig.name} · CV`,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    siteConfig.name,
    "technical co-founder",
    "software engineer",
    "vibe coding",
    "AI builder",
    "full-stack developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title,
    description,
    siteName: `${siteConfig.name} · CV`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: siteConfig.socials.x?.handle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.email}`,
  url: siteConfig.siteUrl,
  ...(siteConfig.location ? { address: siteConfig.location } : {}),
  sameAs: Object.values(siteConfig.socials)
    .filter(Boolean)
    .map((s) => s!.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#top"
            className="sr-only rounded-md bg-accent px-4 py-2 text-accent-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
        <Analytics />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
