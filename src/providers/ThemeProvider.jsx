"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

const ThemeContext = createContext({ theme: "light", setTheme: () => {}, toggleTheme: () => {} });

/* Runs in <head> before React hydrates so the first paint already has the
   right theme. Light is the default; a saved choice wins. Kept tiny and
   self-contained because it's inlined as a string. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=(t==='dark'||t==='light')?t:'light'}catch(e){document.documentElement.dataset.theme='light'}})();`;

/* The <html data-theme> attribute is the single source of truth (the inline
   script sets it before hydration). React subscribes to it as an external
   store, so every component re-renders when it changes. */
function subscribe(onChange) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getSnapshot = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerSnapshot = () => "light";

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next) => {
    const root = document.documentElement;
    // Freeze transitions for a frame so every border/shadow flips at once.
    root.classList.add("theme-switching");
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked (private mode) */ }
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
