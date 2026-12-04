import "../src/styles/global.css";
import LenisProvider from "../src/providers/LenisProvider";

export const metadata = {
  metadataBase: new URL("https://www.mohdkhan.com"),
  title: {
    default: "Mohammed Khan — Frontend Engineer",
    template: "%s | Mohammed Khan",
  },
  description:
    "Frontend Engineer building performant, accessible web experiences with React, TypeScript, and Next.js.",
  authors: [{ name: "Mohammed Khan" }],
  openGraph: {
    type: "website",
    siteName: "Mohammed Khan",
    title: "Mohammed Khan — Frontend Engineer",
    description:
      "Frontend Engineer building performant, accessible web experiences with React, TypeScript, and Next.js.",
    url: "https://www.mohdkhan.com/",
    images: [{ url: "/images/profile.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Khan — Frontend Engineer",
    description:
      "Frontend Engineer building performant, accessible web experiences with React, TypeScript, and Next.js.",
    images: ["/images/profile.png"],
  },
  alternates: {
    canonical: "https://www.mohdkhan.com/",
  },
  icons: {
    icon: "/images/profile-sm.png",
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          name: "Mohammed Khan",
          url: "https://www.mohdkhan.com/",
          description:
            "Frontend Engineer building performant, accessible web experiences with React, TypeScript, and Next.js.",
        },
        {
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: "Mohammed Khan",
            url: "https://www.mohdkhan.com/",
            jobTitle: "Frontend Engineer",
            email: "mohdkhan09.work@gmail.com",
            knowsAbout: [
              "React",
              "JavaScript",
              "TypeScript",
              "Next.js",
              "TailwindCSS",
              "GSAP",
              "Web Performance",
              "Accessibility",
            ],
            sameAs: [
              "https://github.com/mohd-khan09",
              "https://www.linkedin.com/in/mohammed-khan-627402203/",
              "https://x.com/MohammedKh35842",
            ],
          },
        },
      ],
    }),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: "Mohammed Khan",
                  url: "https://www.mohdkhan.com/",
                  description:
                    "Frontend Engineer building performant, accessible web experiences with React, TypeScript, and Next.js.",
                },
                {
                  "@type": "ProfilePage",
                  mainEntity: {
                    "@type": "Person",
                    name: "Mohammed Khan",
                    url: "https://www.mohdkhan.com/",
                    jobTitle: "Frontend Engineer",
                    email: "mohdkhan09.work@gmail.com",
                    knowsAbout: [
                      "React", "JavaScript", "TypeScript", "Next.js",
                      "TailwindCSS", "GSAP", "Web Performance", "Accessibility",
                    ],
                    sameAs: [
                      "https://github.com/mohd-khan09",
                      "https://www.linkedin.com/in/mohammed-khan-627402203/",
                      "https://x.com/MohammedKh35842",
                    ],
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
