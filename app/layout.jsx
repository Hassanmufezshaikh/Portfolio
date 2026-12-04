import "../src/styles/global.css";
import LenisProvider from "../src/providers/LenisProvider";
import {
  SITE_URL,
  NAME,
  SHORT_NAME,
  TITLE,
  DESCRIPTION,
  EMAIL,
  SAME_AS,
} from "../src/content/site";

const fullTitle = `${NAME} — ${TITLE}`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: fullTitle,
    template: `%s | ${SHORT_NAME}`,
  },
  description: DESCRIPTION,
  authors: [{ name: NAME, url: SITE_URL }],
  openGraph: {
    type: "website",
    siteName: NAME,
    title: fullTitle,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: DESCRIPTION,
    creator: "@MufezA",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport = {
  themeColor: "#0A0B0D",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: NAME,
      url: `${SITE_URL}/`,
      description: DESCRIPTION,
    },
    {
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        name: NAME,
        alternateName: SHORT_NAME,
        url: `${SITE_URL}/`,
        jobTitle: TITLE,
        email: `mailto:${EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "Infosys BPM" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Sahyadri College of Engineering & Management",
        },
        knowsAbout: [
          "React", "Next.js", "TypeScript", "Python", "FastAPI",
          "AI Agents", "Google ADK", "Gemini", "MCP", "Docker", "Kubernetes",
        ],
        sameAs: SAME_AS,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
