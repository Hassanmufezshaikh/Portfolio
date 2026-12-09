import { Outfit, JetBrains_Mono, Source_Serif_4, Sriracha } from "next/font/google";
import "../src/styles/global.css";
import LenisProvider from "../src/providers/LenisProvider";
import { ThemeProvider, themeInitScript } from "../src/providers/ThemeProvider";
import { SoundProvider } from "../src/providers/SoundProvider";

// Self-hosted at build time by next/font: no layout shift, no third-party request.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-jetbrains", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-source-serif", display: "swap" });
const sriracha = Sriracha({ subsets: ["latin"], weight: "400", variable: "--font-sriracha", display: "swap" });
const fontVars = [outfit, jetbrains, sourceSerif, sriracha].map((f) => f.variable).join(" ");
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
  themeColor: "#FBFAF7",
  colorScheme: "light dark",
  viewportFit: "cover",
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
    <html lang="en" data-theme="light" className={fontVars} suppressHydrationWarning>
      <head>
        {/* Must run before paint: applies the saved theme so there's no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeProvider>
          <SoundProvider>
            <LenisProvider>{children}</LenisProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
