"use client";

export default function Theme() {
  function changeTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("ryb-theme",next); } catch {}
  }
  return <button className="switch" aria-label="Switch between dark and light themes" title="Switch theme" onClick={changeTheme}>
    <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden>
      <g className="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></g>
      <path className="moon" d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>
    </svg>
  </button>;
}
