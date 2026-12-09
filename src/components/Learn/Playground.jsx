"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";
import { useTheme } from "../../providers/ThemeProvider";
import useMediaQuery from "../../lib/useMediaQuery";
import styles from "./Learn.module.css";

/* Live code editor + preview (CodeSandbox Sandpack).
   Sandpack is ~200 kB, so it's only downloaded when the playground scrolls
   near the viewport. Usage in MDX:
     <Playground template="static" files={{ "/index.html": `...`, "/styles.css": `...` }} />
   template: "static" (HTML/CSS), "vanilla" (JS), "react". */
const Sandpack = dynamic(() => import("@codesandbox/sandpack-react").then((m) => m.Sandpack), {
  ssr: false,
  loading: () => <div className={styles.playgroundLoading}>Loading playground…</div>,
});

const lightTheme = {
  colors: {
    surface1: "#ffffff", surface2: "#f3f1fa", surface3: "#e9e6f5",
    clickable: "#575d6c", base: "#14161c", disabled: "#a3a8b6",
    hover: "#14161c", accent: "hsl(248 72% 52%)",
  },
  syntax: {
    plain: "#1e2030", comment: { color: "#6e7781", fontStyle: "italic" },
    keyword: "#cf222e", tag: "#116329", punctuation: "#57606a",
    definition: "#8250df", property: "#0550ae", static: "#0a3069", string: "#0a3069",
  },
  font: { mono: "var(--font-mono)", body: "var(--font-body)", size: "14px", lineHeight: "1.6" },
};

const darkTheme = {
  colors: {
    surface1: "#0f152b", surface2: "#172042", surface3: "#26315c",
    clickable: "#97a3c4", base: "#e8ecf8", disabled: "#5b6688",
    hover: "#e8ecf8", accent: "hsl(190 95% 72%)",
  },
  syntax: {
    plain: "#e8ecf8", comment: { color: "#768390", fontStyle: "italic" },
    keyword: "#f47067", tag: "#8ddb8c", punctuation: "#adbac7",
    definition: "#dcbdfb", property: "#6cb6ff", static: "#96d0ff", string: "#96d0ff",
  },
  font: { mono: "var(--font-mono)", body: "var(--font-body)", size: "14px", lineHeight: "1.6" },
};

export default function Playground({ template = "static", files, height = 360, caption, showConsole = false }) {
  const { theme } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "400px" });
  // Sandpack stacks editor above preview on phones; a shorter editor keeps it usable.
  const isPhone = useMediaQuery("(max-width: 640px)");
  const editorHeight = isPhone ? Math.min(height, 260) : height;

  return (
    <figure ref={ref} className={styles.playground}>
      {inView ? (
        <Sandpack
          template={template}
          files={files}
          theme={theme === "dark" ? darkTheme : lightTheme}
          options={{
            editorHeight,
            showLineNumbers: true,
            showTabs: true,
            wrapContent: true,
            showConsole,
            showConsoleButton: true,
          }}
        />
      ) : (
        <div className={styles.playgroundLoading} style={{ height: editorHeight }}>Loading playground…</div>
      )}
      {caption && <figcaption className={styles.figcaption}>{caption}</figcaption>}
    </figure>
  );
}
