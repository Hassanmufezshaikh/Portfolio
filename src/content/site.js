/* Single source for site-wide identity. Change SITE_URL when a custom domain is live. */
export const SITE_URL = "https://hassanmufez.netlify.app";
export const NAME = "Hassan Mufez Shaikh";
export const SHORT_NAME = "Hassan Mufez";
export const TITLE = "Full Stack Developer";
export const DESCRIPTION =
  "Full Stack Developer building React/Next.js frontends, Python/FastAPI backends and AI agent apps. 3+ years shipping production software. Based in Bengaluru, open to remote.";
export const EMAIL = "hassanskh.dev@gmail.com";
export const SAME_AS = [
  "https://github.com/Hassanmufezshaikh",
  "https://www.linkedin.com/in/hassanmufezshaikh/",
  "https://x.com/MufezA",
];

/* "Email me" opens Gmail's compose window instead of mailto:, which does
   nothing on computers without a desktop mail app. */
export const EMAIL_SUBJECT = "Hello Hassan";
export const GMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(EMAIL_SUBJECT)}`;
