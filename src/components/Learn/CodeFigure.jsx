"use client";

import { useRef, useState } from "react";
import { useSound } from "../../providers/SoundProvider";
import styles from "./Learn.module.css";

/* Wraps a rehype-pretty-code block: adds a language badge and a copy button.
   The highlighted HTML itself is rendered on the server. */
export default function CodeFigure({ children, ...props }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const { play } = useSound();

  const copy = async () => {
    const text = ref.current?.querySelector("pre code")?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers / insecure contexts
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    play("copy");
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure ref={ref} {...props} className={styles.codeFigure}>
      {children}
      <button type="button" className={styles.copyBtn} onClick={copy} aria-label="Copy code">
        {copied ? "Copied!" : "Copy"}
      </button>
    </figure>
  );
}
