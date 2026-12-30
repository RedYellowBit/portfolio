import { useEffect, useRef } from "react";

export function Mascot() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const media = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    function move() {
      x += (tx - x) * .14;
      y += (ty - y) * .14;
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.max(-12,Math.min(12,(tx-x)/6))}deg)`;
      frame = Math.abs(tx-x)+Math.abs(ty-y) > .25 ? requestAnimationFrame(move) : 0;
    }
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      el.hidden = true;
    }
    function track(e: PointerEvent) {
      if (!media.matches || e.pointerType !== "mouse") return hide();
      tx = e.clientX + (e.clientX > innerWidth-72 ? -60 : 21);
      ty = e.clientY + (e.clientY > innerHeight-76 ? -64 : 22);
      if (el.hidden) { x=tx; y=ty; el.hidden=false; }
      el.classList.toggle("happy", !!(e.target as Element).closest("a,button"));
      if (!frame) move();
    }
    window.addEventListener("pointermove", track);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change",hide);
    return () => {
      hide();
      window.removeEventListener("pointermove",track);
      document.documentElement.removeEventListener("pointerleave",hide);
      window.removeEventListener("blur",hide);
      media.removeEventListener("change",hide);
    };
  }, []);
  return <div ref={ref} hidden aria-hidden className="pet">
    <svg viewBox="0 0 40 42" fill="#fff8df" stroke="#281f1c" strokeWidth="2" strokeLinejoin="round">
      <path d="M7 19Q6 3 20 3T33 19" fill="none" strokeWidth="5"/>
      <path d="M9 24Q6 8 20 8T31 24L26 28V34H14V28Z"/>
      <path fill="#ee4733" d="M4 17H9V28H4L2 24V20ZM36 17H31V28H36L38 24V20Z"/>
      <path d="M6 17Q6 3 20 3T34 17" fill="none" stroke="#ffc13b"/>
      <path d="M18 26L20 24L22 26M18 31V34M22 31V34" fill="none"/>
      <g className="eyes" fill="#281f1c"><circle cx="15" cy="20" r="2"/><circle cx="25" cy="20" r="2"/></g>
      <path className="smile" d="M12 21L15 18L18 21M22 21L25 18L28 21" fill="none"/>
      <path d="M11 40Q20 33 29 40M20 34V42" fill="none"/>
    </svg>
  </div>;
}
