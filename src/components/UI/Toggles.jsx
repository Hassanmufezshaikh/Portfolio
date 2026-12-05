"use client";

import { useTheme } from "../../providers/ThemeProvider";
import { useSound } from "../../providers/SoundProvider";
import styles from "./Toggles.module.css";

/* Sun ↔ moon. The sun's rays retract and a "bite" mask slides over the
   circle to make the crescent, so it morphs instead of swapping icons. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { play } = useSound();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`${styles.iconBtn} ${isDark ? styles.dark : ""}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Light theme" : "Dark theme"}
      onClick={() => {
        play(isDark ? "toggleOn" : "toggleOff");
        toggleTheme();
      }}
    >
      <svg className={styles.sunMoon} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <mask id="moon-bite">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className={styles.bite} cx="24" cy="4" r="7" fill="black" />
        </mask>
        <circle className={styles.core} cx="12" cy="12" r="5" mask="url(#moon-bite)" fill="currentColor" />
        <g className={styles.rays} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.4" y2="4.6" />
        </g>
      </svg>
    </button>
  );
}

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      className={`${styles.iconBtn} ${enabled ? "" : styles.muted}`}
      aria-label={enabled ? "Mute sounds" : "Turn sounds on"}
      aria-pressed={enabled}
      title={enabled ? "Sounds on" : "Sounds off"}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
        <g className={styles.waves}>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </g>
        <g className={styles.cross}>
          <line x1="16" y1="9" x2="22" y2="15" />
          <line x1="22" y1="9" x2="16" y2="15" />
        </g>
      </svg>
    </button>
  );
}
