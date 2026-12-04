"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  BaseEdge,
  Handle,
  Position,
  getSmoothStepPath,
} from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import SectionLabel from "../UI/SectionLabel";
import content from "../../content/architecture.json";
import styles from "./Architecture.module.css";

/* An end-to-end AI request drawn with React Flow:
   React UI → REST → FastAPI → agent triage → RAG / tools / Gemini → checks → response.
   The diagram is read-only (no drag, pan or zoom) so the page keeps scrolling normally;
   each step is a button that explains what happens there. */

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/* Handles on all four sides; the layout decides which pair an edge uses. */
const SIDES = [
  ["l", Position.Left],
  ["r", Position.Right],
  ["t", Position.Top],
  ["b", Position.Bottom],
];

function StepNode({ id, data }) {
  return (
    <>
      {SIDES.map(([key, pos]) => (
        <Handle key={`t-${key}`} id={`t-${key}`} type="target" position={pos} className={styles.handle} isConnectable={false} />
      ))}
      <button
        type="button"
        className={`nodrag nopan ${styles.node} ${data.compact ? styles.nodeCompact : ""} ${data.active ? styles.nodeActive : ""} ${data.dim ? styles.nodeDim : ""}`}
        aria-pressed={data.active}
        aria-controls="architecture-panel"
        onClick={() => data.onSelect(id)}
        onFocus={() => data.onSelect(id)}
      >
        <span className={styles.badge} aria-hidden="true">{data.badge}</span>
        <span className={styles.nodeText}>
          <span className={styles.role}>{data.role}</span>
          <span className={styles.title}>{data.title}</span>
        </span>
      </button>
      {SIDES.map(([key, pos]) => (
        <Handle key={`s-${key}`} id={`s-${key}`} type="source" position={pos} className={styles.handle} isConnectable={false} />
      ))}
    </>
  );
}

/* Smooth-step wire with a "packet" travelling along it. */
function SignalEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data }) {
  const [path] = getSmoothStepPath({
    sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition,
    borderRadius: 14,
    // The loop back to the client runs round the outside of the triage branches.
    offset: data.loop ? (data.compact ? 150 : 190) : 20,
  });
  const cls = [styles.edge, data.loop && styles.edgeLoop, data.active && styles.edgeActive, data.dim && styles.edgeDim]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <BaseEdge id={id} path={path} className={cls} />
      {data.animate && !data.dim && (
        <circle r={data.active ? 4.5 : 3.5} className={styles.packet}>
          <animateMotion dur={data.loop ? "6s" : "2.4s"} begin={`-${data.delay}s`} repeatCount="indefinite" path={path} />
        </circle>
      )}
    </>
  );
}

const nodeTypes = { step: StepNode };
const edgeTypes = { signal: SignalEdge };

function Architecture() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState(null);

  const layout = isMobile ? "mobile" : "desktop";
  const current = content.nodes.find((n) => n.id === active);

  // Nodes connected to the active one stay lit; everything else dims.
  const linked = useMemo(() => {
    if (!active) return null;
    const set = new Set([active]);
    content.edges.forEach((e) => {
      if (e.source === active) set.add(e.target);
      if (e.target === active) set.add(e.source);
    });
    return set;
  }, [active]);

  const nodes = useMemo(
    () =>
      content.nodes.map((n) => {
        const [x, y] = content.layouts[layout][n.id];
        return {
          id: n.id,
          type: "step",
          position: { x, y },
          data: {
            ...n,
            compact: isMobile,
            active: active === n.id,
            dim: Boolean(linked && !linked.has(n.id)),
            onSelect: setActive,
          },
        };
      }),
    [layout, isMobile, active, linked],
  );

  const edges = useMemo(
    () =>
      content.edges.map((e, i) => {
        // Desktop flows left → right, mobile top → bottom; the loop goes round the outside.
        const [out, into] = e.loop
          ? isMobile ? ["r", "r"] : ["b", "b"]
          : isMobile ? ["b", "t"] : ["r", "l"];
        const touches = active && (e.source === active || e.target === active);
        return {
          id: `${e.source}-${e.target}`,
          source: e.source,
          target: e.target,
          sourceHandle: `s-${out}`,
          targetHandle: `t-${into}`,
          type: "signal",
          data: {
            loop: Boolean(e.loop),
            compact: isMobile,
            active: Boolean(touches),
            dim: Boolean(active && !touches),
            animate: !reduceMotion,
            delay: (i * 0.35) % 2.4,
          },
        };
      }),
    [isMobile, active, reduceMotion],
  );

  return (
    <section id="how-it-works" className={styles.architecture} aria-label="How my apps work">
      <SectionLabel title={content.sectionTitle} />
      <p className={styles.intro}>{content.intro}</p>

      <div className={styles.layout}>
        <div className={`${styles.canvas} ${isMobile ? styles.canvasMobile : ""}`}>
          <ReactFlow
            key={layout}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            fitViewOptions={{ padding: isMobile ? { x: "20px", y: "16px" } : "28px" }}
            minZoom={0.2}
            maxZoom={1.2}
            nodesDraggable={false}
            nodesConnectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            elementsSelectable={false}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            onPaneClick={() => setActive(null)}
            proOptions={{ hideAttribution: true }}
            aria-label="Architecture diagram"
          >
            <Background gap={22} size={1} color="var(--color-border)" />
          </ReactFlow>
        </div>

        <aside id="architecture-panel" className={styles.panel} aria-live="polite">
          {current ? (
            <>
              <p className={styles.panelEyebrow}>
                Step {content.nodes.indexOf(current) + 1} of {content.nodes.length} · {current.role}
              </p>
              <h3 className={styles.panelTitle}>{current.title}</h3>
              <p className={styles.panelBody}>{current.what}</p>
              {current.fact && (
                <p className={styles.panelFact}>
                  <span className={styles.panelFactLabel}>What I&apos;ve built</span>
                  {current.fact}
                </p>
              )}
            </>
          ) : (
            <>
              <p className={styles.panelEyebrow}>Overview</p>
              <h3 className={styles.panelTitle}>{content.defaultPanel.title}</h3>
              <p className={styles.panelBody}>{content.defaultPanel.body}</p>
              <p className={styles.hint}>{content.hint}</p>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

export default Architecture;
