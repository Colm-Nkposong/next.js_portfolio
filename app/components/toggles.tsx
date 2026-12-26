"use client";

/* The current setting lives on <html>, and CSS shows the matching label. */

function flip(name: "theme" | "motion", a: string, b: string) {
  const root = document.documentElement;
  const next = root.dataset[name] === a ? b : a;
  root.dataset[name] = next;
  try {
    localStorage.setItem(name, next);
  } catch {
    // Storage can be blocked. The setting still applies to this visit.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="quiet toggle"
      onClick={() => flip("theme", "dark", "light")}
    >
      <span className="when-dark">Light mode</span>
      <span className="when-light">Dark mode</span>
    </button>
  );
}

export function MotionToggle() {
  return (
    <button
      type="button"
      className="quiet toggle motion-toggle"
      onClick={() => flip("motion", "off", "on")}
    >
      <span className="when-moving">Pause background motion</span>
      <span className="when-paused">Play background motion</span>
    </button>
  );
}
