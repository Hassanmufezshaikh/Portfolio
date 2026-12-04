"use client";

import { Fragment, useState } from "react";
import styles from "./Pipeline.module.css";

/* React UI → FastAPI → Gemini agent, with signals travelling between steps.
   Hover, focus or tap a step to pause the flow and read what Hassan built with it.
   A tap fires focus and then click, so click must set the step, not toggle it,
   or the fact would vanish again straight away on touch screens. */
function Pipeline({ steps, hint }) {
  const [active, setActive] = useState(null);
  const current = steps.find((s) => s.id === active);

  return (
    <div className={`${styles.pipeline} ${active ? styles.paused : ""}`}>
      <ol className={styles.track} onMouseLeave={() => setActive(null)}>
        {steps.map((step, i) => (
          <Fragment key={step.id}>
            {i > 0 && (
              <li className={styles.wire} aria-hidden="true">
                <span className={styles.signal} style={{ "--delay": `${i * -0.7}s` }} />
                <span className={styles.signal} style={{ "--delay": `${i * -0.7 - 1.2}s` }} />
              </li>
            )}
            <li className={styles.stepItem}>
              <button
                type="button"
                className={`${styles.node} ${active === step.id ? styles.nodeActive : ""}`}
                aria-pressed={active === step.id}
                aria-describedby="pipeline-caption"
                onMouseEnter={() => setActive(step.id)}
                onFocus={() => setActive(step.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(step.id)}
              >
                <span className={styles.role}>{step.role}</span>
                <span className={styles.label}>{step.label}</span>
              </button>
            </li>
          </Fragment>
        ))}
      </ol>

      <p id="pipeline-caption" className={styles.caption} aria-live="polite">
        {current ? current.fact : hint}
      </p>
    </div>
  );
}

export default Pipeline;
