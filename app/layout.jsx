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

// Short enough to stay readable in a browser tab next to the HM avatar icon.
const fullTitle = `${SHORT_NAME} — ${TITLE}`;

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
  themeColor: "#0B1020",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=JetBrains+Mono:wght@400;500&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
