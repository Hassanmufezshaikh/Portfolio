"use client";

import { useRef, useState } from "react";
import { useSound } from "../../providers/SoundProvider";
import styles from "./Learn.module.css";

/* Runs Python in the browser with Pyodide (CPython compiled to WebAssembly).
   Nothing is downloaded until the reader clicks "Run"; after that the
   runtime is cached for every runner on the page. print() output is
   captured and shown below the code. Imports like `pydantic` are loaded
   automatically from Pyodide's package index. */

const PYODIDE_VERSION = "0.27.8";
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodidePromise = null;
// Pyodide has one global stdout, so runs are queued: each runner owns the
// output stream for the duration of its own run.
let runQueue = Promise.resolve();
function loadPyodideOnce() {
  if (!pyodidePromise) {
    pyodidePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${PYODIDE_URL}pyodide.js`;
      script.async = true;
      script.onload = () => window.loadPyodide({ indexURL: PYODIDE_URL }).then(resolve, reject);
      script.onerror = () => {
        pyodidePromise = null;
        reject(new Error("Couldn't load the Python runtime. Check your connection and try again."));
      };
      document.head.appendChild(script);
    });
  }
  return pyodidePromise;
}

export default function PythonRunner({ code, title = "main.py", editable = true }) {
  const [source, setSource] = useState(code.trim());
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | running | done | error
  const { play } = useSound();
  const outRef = useRef(null);

  const run = () => {
    play("pop");
    setOutput("");
    setStatus("loading");
    runQueue = runQueue.then(execute, execute);
    return runQueue;
  };

  const execute = async () => {
    try {
      setStatus("loading");
      const py = await loadPyodideOnce();
      setStatus("running");
      let buffer = "";
      py.setStdout({ batched: (line) => { buffer += line + "\n"; setOutput(buffer); } });
      py.setStderr({ batched: (line) => { buffer += line + "\n"; setOutput(buffer); } });
      // Load any imported packages (e.g. pydantic) quietly.
      await py.loadPackagesFromImports(source, { messageCallback: () => {} });
      await py.runPythonAsync(source);
      setStatus("done");
      if (!buffer) setOutput("(no output)");
    } catch (err) {
      setStatus("error");
      // Python tracebacks are long; the last lines carry the useful message.
      const msg = String(err?.message ?? err).trim().split("\n").slice(-6).join("\n");
      setOutput((prev) => prev + msg);
    } finally {
      outRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  const busy = status === "loading" || status === "running";

  return (
    <figure className={styles.runner}>
      <div className={styles.runnerBar}>
        <span className={styles.runnerTitle}>
          <span className={styles.pyDot} aria-hidden="true" /> {title}
        </span>
        <span className={styles.runnerActions}>
          {source !== code.trim() && (
            <button type="button" className={styles.runnerGhost} onClick={() => setSource(code.trim())} data-sound="click">
              Reset
            </button>
          )}
          <button type="button" className={styles.runBtn} onClick={run} disabled={busy} data-sound="none">
            {status === "loading" ? "Loading Python…" : status === "running" ? "Running…" : "Run ▶"}
          </button>
        </span>
      </div>
      {editable ? (
        <textarea
          className={styles.runnerCode}
          value={source}
          onChange={(e) => setSource(e.target.value)}
          spellCheck={false}
          rows={Math.min(28, source.split("\n").length + 1)}
          aria-label={`Editable Python code: ${title}`}
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              const t = e.currentTarget;
              const { selectionStart: s, selectionEnd: en } = t;
              const next = source.slice(0, s) + "    " + source.slice(en);
              setSource(next);
              requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 4; });
            }
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run();
          }}
        />
      ) : (
        <pre className={styles.runnerCode}><code>{source}</code></pre>
      )}
      {(output || busy) && (
        <pre ref={outRef} className={`${styles.runnerOutput} ${status === "error" ? styles.runnerError : ""}`} aria-live="polite">
          {output || (status === "loading" ? "Downloading the Python runtime (first run only)…" : "…")}
        </pre>
      )}
      <figcaption className={styles.figcaption}>
        Runs real Python in your browser via Pyodide. Edit the code and press Run (or Ctrl+Enter).
      </figcaption>
    </figure>
  );
}
