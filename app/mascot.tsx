import { Witch } from "./witch";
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
    <Witch/>
  </div>;
}
