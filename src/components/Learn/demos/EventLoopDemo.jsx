"use client";

import { useState } from "react";
import { useSound } from "../../../providers/SoundProvider";
import styles from "./Demos.module.css";

/* Step-through of a tiny program, showing the call stack, the microtask
   queue (promises) and the task queue (setTimeout), plus the console. */
const CODE = [
  "console.log('A');",
  "setTimeout(() => console.log('B'), 0);",
  "Promise.resolve().then(() => console.log('C'));",
  "console.log('D');",
];

const STEPS = [
  { line: null, stack: [], micro: [], tasks: [], log: [], note: "Press Next to run the script one step at a time." },
  { line: 0, stack: ["script", "console.log('A')"], micro: [], tasks: [], log: ["A"], note: "Synchronous code runs straight away on the call stack." },
  { line: 1, stack: ["script", "setTimeout(…)"], micro: [], tasks: ["() => log('B')"], log: ["A"], note: "setTimeout hands the callback to the browser. Even with 0 ms it goes to the task queue, not the stack." },
  { line: 2, stack: ["script", "Promise.then(…)"], micro: ["() => log('C')"], tasks: ["() => log('B')"], log: ["A"], note: "A resolved promise schedules its .then callback in the microtask queue." },
  { line: 3, stack: ["script", "console.log('D')"], micro: ["() => log('C')"], tasks: ["() => log('B')"], log: ["A", "D"], note: "Still synchronous, so D prints before anything queued." },
  { line: null, stack: [], micro: ["() => log('C')"], tasks: ["() => log('B')"], log: ["A", "D"], note: "The script finished and the stack is empty. Now the event loop looks at the queues…" },
  { line: 2, stack: ["() => log('C')"], micro: [], tasks: ["() => log('B')"], log: ["A", "D", "C"], note: "Microtasks always run first: the whole microtask queue is drained before the next task." },
  { line: 1, stack: ["() => log('B')"], micro: [], tasks: [], log: ["A", "D", "C", "B"], note: "Only then does the loop take the next task: B prints last. Final order: A, D, C, B." },
];

function Column({ title, items, tone }) {
  return (
    <div className={styles.col}>
      <p className={styles.colTitle}>{title}</p>
      <ul className={styles.colList}>
        {items.length === 0 && <li className={styles.empty}>empty</li>}
        {items.map((it, i) => (
          <li key={`${it}-${i}`} className={`${styles.chip} ${styles[tone]}`}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default function EventLoopDemo() {
  const [i, setI] = useState(0);
  const { play } = useSound();
  const step = STEPS[i];

  const go = (n) => { play(n > i ? "click" : "pop"); setI(n); };

  return (
    <div className={styles.demo}>
      <pre className={styles.codeList}>
        {CODE.map((l, n) => (
          <code key={n} className={step.line === n ? styles.lineActive : undefined}>{l}</code>
        ))}
      </pre>

      <div className={styles.loopGrid}>
        <Column title="Call stack" items={[...step.stack].reverse()} tone="stack" />
        <Column title="Microtask queue" items={step.micro} tone="micro" />
        <Column title="Task queue" items={step.tasks} tone="task" />
        <div className={styles.col}>
          <p className={styles.colTitle}>Console</p>
          <pre className={styles.console}>{step.log.map((l) => `> ${l}`).join("\n") || " "}</pre>
        </div>
      </div>

      <p className={styles.note} aria-live="polite">{step.note}</p>

      <div className={styles.controls}>
        <button type="button" className={styles.btn} onClick={() => go(0)} disabled={i === 0}>Reset</button>
        <button type="button" className={styles.btn} onClick={() => go(i - 1)} disabled={i === 0}>← Back</button>
        <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => go(i + 1)} disabled={i === STEPS.length - 1}>
          Next →
        </button>
        <span className={styles.counter}>Step {i} / {STEPS.length - 1}</span>
      </div>
    </div>
  );
}
