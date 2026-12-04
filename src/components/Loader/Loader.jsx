import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Loader.module.css";

const name = "YOUR NAME"; /* ✏️ REPLACE: your name */
const letters = name.split("");

function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2200;
    const interval = 20;
    const step = 100 / (duration / interval);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className={styles.loader}
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.content}>
        <div className={styles.name} aria-label={name}>
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              className={styles.letter}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3 + i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </div>

        <div className={styles.progressBar}>
          <motion.div
            className={styles.progressFill}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, ease: "linear" }}
          />
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={styles.loadingText}>Loading Portfolio</span>
        <span className={styles.percentage}>{Math.round(progress)}</span>
      </div>
    </motion.div>
  );
}

export default Loader;
