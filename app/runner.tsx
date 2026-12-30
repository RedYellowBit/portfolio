"use client";
import { useEffect, useRef } from "react";

// One full stride. Each pose specifies the knee, boot, elbow and hand.
// The opposing limbs use the same poses half a stride later.
const gait = [
  [8,7,12,13,-6,6,-10,10],
  [5,8,6,15,-5,7,-8,11],
  [1,8,0,16,-3,7,1,11],
  [-3,7,-6,15,2,6,8,4],
  [-5,6,-12,11,5,5,11,0],
  [-3,6,-12,5,4,6,10,2],
  [2,5,-6,8,1,7,6,7],
  [7,4,3,10,-3,6,-4,11],
];

export default function Runner() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=root.current!;
    const allowed=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const limbs=Array.from(el.querySelectorAll<SVGPathElement>("[data-limb]"));
    const body=el.querySelector<SVGGElement>("[data-body]")!;
    let x=0,y=0,tx=0,ty=0,speed=0,dir=1,travel=0,last=0,frame=0,pose=-1;
    function step(n:number){
      if(pose===n)return;
      pose=n;
      const lift=n<0?0:[-1,0,0,-1,-2,-3,-3,-2][n];
      body.setAttribute("transform",`translate(0 ${lift})`);
      for(let i=0;i<2;i++){
        const [kx,ky,fx,fy,ex,ey,hx,hy]=n<0 ?
          (i?[3,8,5,16,3,7,4,12]:[-2,8,-4,16,-3,7,-2,12]) : gait[(n+4*i)%8];
        limbs[i*3].setAttribute("d",`M0 0 L${kx} ${ky} L${fx} ${fy}`);
        limbs[i*3+1].setAttribute("d",`M${fx} ${fy-3}v3h4`);
        limbs[i*3+2].setAttribute("d",`M0 -11 l${ex} ${ey} L${hx} ${hy-11}`);
      }
    }
    function tick(t:number){
      const dt=Math.min(.034,(t-last)/1000 || .016);last=t;
      const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
      if(Math.abs(dx)>2)dir=dx>0?1:-1;
      const target=Math.min(285,Math.sqrt(2*1450*d));
      speed+=Math.max(-1700*dt,Math.min(1250*dt,target-speed));
      const dist=Math.min(d,speed*dt);
      if(d){x+=dx*dist/d;y+=dy*dist/d;}
      travel+=dist;
      const running=d-dist>.5;
      step(running?Math.floor(travel/6)%8:-1);
      el.style.transform=`translate3d(${Math.round(x)-28}px,${Math.round(y)-57}px,0) scaleX(${dir})`;
      el.classList.toggle("rest",!running);
      if(running)frame=requestAnimationFrame(tick);
      else {frame=0;speed=0;}
    }
    function track(e:PointerEvent){
      if(!allowed.matches||e.pointerType!=="mouse")return;
      tx=Math.max(30,Math.min(innerWidth-30,e.clientX+(e.clientX<innerWidth-90?43:-43)));
      ty=Math.max(62,Math.min(innerHeight-4,e.clientY+30));
      if(el.hidden){x=Math.max(30,tx-125);y=ty;el.hidden=false;}
      if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}
    }
    function hide(){el.hidden=true;cancelAnimationFrame(frame);frame=speed=0;}
    window.addEventListener("pointermove",track);
    document.documentElement.addEventListener("pointerleave",hide);
    window.addEventListener("blur",hide);
    allowed.addEventListener("change",hide);
    return ()=>{hide();window.removeEventListener("pointermove",track);
      document.documentElement.removeEventListener("pointerleave",hide);
      window.removeEventListener("blur",hide);allowed.removeEventListener("change",hide);};
  },[]);
  return <div className="runner" aria-hidden ref={root} hidden>
    <svg viewBox="0 0 56 60" stroke="#211c17" strokeLinecap="round" strokeLinejoin="round" fill="#211c17">
      <ellipse cx="28" cy="58" rx="13" ry="1.5" opacity=".22" stroke="none"/>
      <g transform="translate(28 40)"><g data-body="">
        {[0,1].map(i=><g key={i} fill="none" stroke={i?"#211c17":"#75614e"}>
          <path data-limb="" strokeWidth="3.4"/><path data-limb="" strokeWidth="4.3"/><path data-limb="" strokeWidth="4"/>
        </g>)}
        <path d="M-4-13L5-12L5 2Q0 6-11 2L-7-2Z"/>
        <g className="idle">
          <path fill="#64362a" d="M-8-23q-9 2-8 11l-5 6q10 3 14-7l5-4"/>
          <path stroke="#fbebcb" strokeWidth=".8" d="M-13-21Q-9-28 5-26L18-24L11-19Q3-14-13-21"/>
          <path fill="#f4ce99" strokeWidth="1.6" d="M-6-22Q-5-10 5-12Q13-13 11-24Z"/>
          <circle cx="7" cy="-18" r="1.1"/><path d="M-9-20L-5-30L-16-32L-6-37Q2-37 10-23Z" stroke="#f5dfbf" strokeWidth=".8"/>
          <path d="M-7-26L7-27L10-23L-9-21Z" fill="#aa281e"/>
          <path fill="#893a26" d="M-8-20L3-21L-5-13L-11-10Z"/>
          <path stroke="#991d18" strokeWidth="4" fill="none" d="M6-12L-4-11Q-11-15-17-12L-23-14"/>
          <path stroke="#f5d99e" strokeWidth="2" d="M-3-13v4m-8-6v3m-7-3v4"/>
        </g>
      </g></g>
    </svg>
  </div>;
}
