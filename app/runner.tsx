"use client";
import { useEffect, useRef, useState } from "react";

// One stride in profile. During stance the planted boot travels eight
// drawing units backwards per frame, matching the distance advanced.
const ankles = [
  [17,121],[9,121],[1,121],[-7,121],[-15,120],[-23,115],[-30,108],[-33,101],
  [-32,94],[-27,91],[-19,89],[-10,91],[0,95],[13,101],[22,110],[23,115]
];
const hips = [72,74,76,75,72,69,68,69];
const unit = 82 / 116;

function Leg({phase,hip,far}:{phase:number;hip:number;far:boolean}){
  const [x,y]=phase<0 ? (far?[-7,121]:[6,121]) : ankles[phase];
  const dy=y-hip, length=Math.hypot(x,dy);
  // Two equal-length segments meet at a forward-bending knee.
  const bend=Math.sqrt(Math.max(0,26.1**2-length**2/4));
  const kx=x/2+bend*dy/length, ky=hip+dy/2-bend*x/length;
  const toe=phase<0?0:[-10,0,0,0,7,23,43,57,65,67,59,44,24,7,-10,-14][phase];
  return <g data-leg={far?"rear":"front"}>
    <path d={`M0 0L${kx} ${ky-hip}`} transform={`translate(0 ${hip})`} stroke={far?"#775640":"#b88b66"} strokeWidth="8"/>
    <path d={`M${kx} ${ky} L${x} ${y}`} stroke={far?"#29232a":"#443c40"} strokeWidth="6.4"/>
    <path d={`M${kx} ${ky} l${(x-kx)*.17} ${(y-ky)*.17}`} stroke="#292329" strokeWidth="7.6"/>
    <g transform={`translate(${x} ${y}) rotate(${toe})`}>
      <path fill="#201c20" d="M-3.7-5H3L5 0L11 2Q13 3 11 5H-4Z"/>
      <path d="M-4 4H11M1-2L5 0" stroke="#906d51" strokeWidth="1"/>
    </g>
  </g>;
}

function Arm({phase,far}:{phase:number;far:boolean}){
  const swing=phase<0?0:Math.cos((phase-1)*Math.PI/8);
  const angle=phase<0?(far?-8:9):20+swing*53;
  const elbow=phase<0?-14:-82+20*swing;
  return <g data-arm={far?"rear":"front"} transform={`translate(${far?5:0} -31) rotate(${angle})`}>
    <path d="M-5 0Q-2-6 4-2L5 17L-4 20Z" fill={far?"#211e25":"#37313a"} stroke="#1a171b"/>
    <g transform={`translate(0 17) rotate(${elbow})`}>
      <path d="M-2.6 15L-2.5 22Q-3 25 1 25L4 23L3 19L2 15Z" fill="#d49a6d" stroke="#643f30" strokeWidth=".8"/>
      <path fill="#f4e7d0" d="M-4 14H4V18H-4Z"/>
      <path d="M-4-2L-6 16H5L4-3Q1-6-4-2Z" fill={far?"#211e25":"#403943"} stroke="#1b1920"/>
      <path d="M-3 0L-4 13" stroke="#685a58"/>
    </g>
  </g>;
}

function Student({frame}:{frame:number}){
  const rest=frame<0;
  const hip=rest?70:hips[frame%8], opposite=rest?-1:(frame+8)%16;
  const flutter=rest?0:Math.sin(frame*Math.PI/4);
  const lean=rest?0:14+flutter;
  return <svg viewBox="-66 0 116 136" strokeLinecap="round" strokeLinejoin="round" data-pose={frame}>
    <ellipse cx="0" cy="126.5" rx={rest?17:21+flutter*2} ry="2.2" fill="#382a20" opacity=".2"/>
    <g transform={`translate(0 ${hip})`}>
      <path data-robe="" fill="#241f27" d={rest?
        "M-7-30Q-13-20-13 13L-14 31L0 36L9 26L4-21Z":
        `M2-32C-21-32 -23 ${8+flutter*4} -50 ${9+flutter*5}Q-38 21 -41 ${22+flutter*4}L-24 18L-22 23L2 13Z`}/>
      {!rest&&<path fill="#51434a" d={`M-4-16Q-21 13 -43 ${13+flutter*5}L-33 18Q-18 14-4-16`}/>}
    </g>
    <Leg phase={opposite} hip={hip} far/>
    <Leg phase={frame} hip={hip} far={false}/>
    <g transform={`translate(0 ${hip})`}>
      <path fill="#302a31" d={`M-7-7L7-7L${rest?12:17} 15Q5 21 ${rest?-14:-22} ${16+flutter*2}Z`}/>
      {[-10,-4,2,8].map(x=><path key={x} d={`M${x*.48} -3L${x*1.52} 16`} stroke="#63565b" strokeWidth="1.4"/>)}
      <g transform={`rotate(${lean})`}>
        <g className="breath">
          <Arm phase={opposite} far/>
          <path d="M-7-34Q0-39 8-32L10-24L7-7L-6-5Z" fill="#f5ead4" stroke="#352933"/>
          <path d="M-7-36L2-27L7-18L7-4L-9-2L-14 10L-15-2L-10-31Z" fill="#28252e"/>
          <path d="M-7-34L2-15L-7-22L-5-25L-10-27Z" fill="#534952"/>
          <path d="M-5-38L-4-33L3-30L6-35L5-41Z" fill="#b57658"/>
          <path fill="#e1a579" stroke="#45271e" strokeWidth="1.1" d="M-7-48Q-5-59 6-54Q10-53 10-48L12-44L10-43L9-39Q8-36 3-38L-5-41Z"/>
          <path d="M6-47L9-47M7-46L8-45M8-41H10" stroke="#39201a" strokeWidth=".95"/>
          <path data-hair="" transform={`rotate(${rest?0:17+flutter*7} -5 -49)`} fill="#5c3021" stroke="#351e1a"
            d="M8-53Q4-60-5-57Q-13-56-12-50Q-18-48-16-43Q-22-40-19-35Q-26-30-20-25Q-20-20-14-19Q-16-25-10-26Q-6-27-7-34Q-2-37-3-41Q3-44 3-51L10-49Z"/>
          <path fill="none" stroke="#925434" strokeWidth="1.6" transform={`rotate(${rest?0:17+flutter*7} -5 -49)`}
            d="M4-54Q-5-56-7-47T-13-37Q-11-33-17-29M-4-53Q-12-51-11-47L-15-42M0-48Q-1-43-6-41L-9-34"/>
          <path fill="#781d2d" d={`M-6-36Q-18-31 -22 ${-27+flutter*3}L${rest?-14:-34} ${rest?-15:-29+flutter*3}L${rest?-11:-32} ${rest?-11:-24+flutter*3}Q-19-19-2-30Z`}/>
          <path fill="#852239" d="M-8-37Q0-33 7-37L9-31L4-28L-8-32Z"/>
          <path d="M-4-35L-5-32M2-34L1-30M7-35L6-31M-14-30L-12-27" stroke="#e8b447" strokeWidth="2.2"/>
          <path d="M1-28L5-31L9-24L6-25Z" fill="#fff6df"/>
          <Arm phase={frame} far={false}/>
        </g>
      </g>
    </g>
  </svg>;
}

export default function Runner(){
  const root=useRef<HTMLDivElement>(null);
  const [pose,setPose]=useState(-1);
  useEffect(()=>{
    const el=root.current!;
    const allowed=matchMedia("(hover:hover) and (pointer:fine) and (min-width:761px) and (prefers-reduced-motion:no-preference)");
    let x=0,y=0,tx=0,ty=0,speed=0,dir=1,travel=0,last=0,id=0,previous=-1;
    function tick(t:number){
      const dt=Math.max(0,Math.min(.035,(t-last)/1000));last=t;
      const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
      if(Math.abs(dx)>3)dir=dx>0?1:-1;
      const target=Math.min(260,Math.sqrt(2*970*d));
      speed+=Math.max(-1150*dt,Math.min(850*dt,target-speed));
      const dist=Math.min(d,speed*dt);
      if(d){x+=dx*dist/d;y+=dy*dist/d}
      travel+=dist;
      const running=d-dist>.3;
      const next=running?Math.floor(travel/(8*unit))%16:-1;
      if(next!==previous){previous=next;setPose(next)}
      el.style.transform=`translate3d(${x-66*unit}px,${y-126*unit}px,0) scaleX(${dir})`;
      el.classList.toggle("rest",!running);
      if(running)id=requestAnimationFrame(tick);
      else{id=0;speed=0}
    }
    function track(e:PointerEvent){
      if(!allowed.matches||e.pointerType!=="mouse")return;
      tx=Math.min(innerWidth-48,Math.max(48,e.clientX+46));
      ty=Math.max(94,Math.min(innerHeight-8,e.clientY+49));
      if(el.hidden){x=Math.max(48,tx-130);y=ty;el.hidden=false}
      if(!id){last=performance.now();id=requestAnimationFrame(tick)}
    }
    function hide(){el.hidden=true;cancelAnimationFrame(id);id=speed=0;}
    window.addEventListener("pointermove",track);
    document.documentElement.addEventListener("pointerleave",hide);
    window.addEventListener("blur",hide);
    allowed.addEventListener("change",hide);
    return ()=>{hide();window.removeEventListener("pointermove",track);
      document.documentElement.removeEventListener("pointerleave",hide);
      window.removeEventListener("blur",hide);allowed.removeEventListener("change",hide);};
  },[]);
  return <div className="runner" aria-hidden ref={root} hidden><Student frame={pose}/></div>;
}
