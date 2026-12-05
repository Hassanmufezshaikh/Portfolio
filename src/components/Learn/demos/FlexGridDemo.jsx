"use client";

import { useState } from "react";
import styles from "./Demos.module.css";

/* Same five cards, laid out with Flexbox or Grid. Flip the controls to see
   how each algorithm reacts to the same content. */
const ITEMS = ["Short", "A much longer card", "Mid", "Card", "Another long one"];

export default function FlexGridDemo() {
  const [mode, setMode] = useState("flex");
  const [wrap, setWrap] = useState(true);
  const [grow, setGrow] = useState(true);
  const [cols, setCols] = useState(3);

  const containerStyle =
    mode === "flex"
      ? { display: "flex", flexWrap: wrap ? "wrap" : "nowrap", gap: 12 }
      : { display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 };
  const itemStyle = mode === "flex" ? { flexGrow: grow ? 1 : 0 } : {};

  const cssText =
    mode === "flex"
      ? `.container {\n  display: flex;\n  flex-wrap: ${wrap ? "wrap" : "nowrap"};\n  gap: 12px;\n}\n.item { flex-grow: ${grow ? 1 : 0}; }`
      : `.container {\n  display: grid;\n  grid-template-columns: repeat(${cols}, 1fr);\n  gap: 12px;\n}`;

  return (
    <div className={styles.demo}>
      <div className={styles.controls} role="group" aria-label="Layout controls">
        <div className={styles.segmented}>
          {["flex", "grid"].map((m) => (
            <button key={m} type="button" data-sound="click" aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m === "flex" ? "Flexbox" : "Grid"}
            </button>
          ))}
        </div>
        {mode === "flex" ? (
          <>
            <label className={styles.check}>
              <input type="checkbox" data-sound="pop" checked={wrap} onChange={(e) => setWrap(e.target.checked)} /> flex-wrap
            </label>
            <label className={styles.check}>
              <input type="checkbox" data-sound="pop" checked={grow} onChange={(e) => setGrow(e.target.checked)} /> flex-grow: 1
            </label>
          </>
        ) : (
          <label className={styles.range}>
            columns: {cols}
            <input type="range" min="1" max="5" value={cols} onChange={(e) => setCols(Number(e.target.value))} />
          </label>
        )}
      </div>

      <div className={styles.stage} style={containerStyle}>
        {ITEMS.map((t, i) => (
          <div key={t} className={styles.box} style={{ ...itemStyle, "--i": i }}>
            {t}
          </div>
        ))}
      </div>

      <pre className={styles.cssOut}><code>{cssText}</code></pre>
    </div>
  );
}
