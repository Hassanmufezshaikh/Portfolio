"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Demos.module.css";

/* Move the pointer (or drag a finger) over the pad. Each row is a timeline:
   every raw event, then what a debounced and a throttled handler let through. */
const WINDOW_MS = 4000;
const WAIT = 300;

export default function DebounceDemo() {
  const [events, setEvents] = useState({ raw: [], debounced: [], throttled: [] });
  const [now, setNow] = useState(0);
  const debounceTimer = useRef(null);
  const lastThrottle = useRef(-Infinity);
  const startRef = useRef(null);
  const lastEventRef = useRef(-Infinity);

  // Animate the timelines only while there's something on screen (no idle re-renders).
  useEffect(() => {
    let raf;
    const tick = () => {
      if (startRef.current != null) {
        const t = performance.now() - startRef.current;
        if (t - lastEventRef.current < WINDOW_MS + WAIT) setNow(t);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(debounceTimer.current); };
  }, []);

  const push = (key, t) =>
    setEvents((e) => ({ ...e, [key]: [...e[key].filter((x) => t - x < WINDOW_MS), t] }));

  const onMove = () => {
    if (startRef.current == null) startRef.current = performance.now();
    const t = performance.now() - startRef.current;
    lastEventRef.current = t;
    push("raw", t);

    // Throttle: at most one call per WAIT ms (leading edge).
    if (t - lastThrottle.current >= WAIT) {
      lastThrottle.current = t;
      push("throttled", t);
    }

    // Debounce: only fire WAIT ms after the events stop.
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => push("debounced", performance.now() - startRef.current), WAIT);
  };

  const rows = [
    ["Raw events", "raw"],
    ["Throttled (300 ms)", "throttled"],
    ["Debounced (300 ms)", "debounced"],
  ];

  return (
    <div className={styles.demo}>
      <div className={styles.pad} onPointerMove={onMove} role="img" aria-label="Move your pointer over this area to generate events">
        Move your pointer here ↝
      </div>
      <div className={styles.timelines}>
        {rows.map(([label, key]) => (
          <div key={key} className={styles.timeline}>
            <span className={styles.timelineLabel}>
              {label} <b>{events[key].length}</b>
            </span>
            <div className={styles.track}>
              {events[key]
                .filter((t) => now - t < WINDOW_MS)
                .map((t) => (
                  <span key={t} className={`${styles.tick} ${styles[`tick_${key}`]}`} style={{ right: `${((now - t) / WINDOW_MS) * 100}%` }} />
                ))}
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>
        Throttle keeps a steady rhythm while you move. Debounce waits for you to stop, then fires once.
      </p>
    </div>
  );
}
