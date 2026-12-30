"use client";

import { useState } from "react";
import { projects } from "../data/selected";
import { Mascot } from "./mascot";
import Theme from "./theme";
import Print from "./print";

function Link({href,children}:{href:string;children:string}) {
  return <a className="link-hover link-hover--slide" href={href}>{children} ↗</a>;
}

function Preview({i}:{i:number}) {
  const [name,slug,tools,description,demo] = projects[i];
  return <section className="preview" aria-label={name}>
    <div className="plateArt"><Print index={i}/></div>
    <h2>{name}</h2>
    <p>{description}</p>
    <small>{tools}</small>
    <div className="links">
      <Link href={"https://github.com/RedYellowBit/"+slug}>Source</Link>
      {demo && <Link href={demo}>Live demo</Link>}
    </div>
  </section>;
}

export default function Home() {
  const [active,setActive] = useState(0);
  return <main>
    <Mascot/>
    <header>
      <strong><svg viewBox="0 0 32 32" fill="currentColor" aria-hidden><path d="M22 26A13 13 0 1 1 13 2Q3 19 22 26M23 2L25 8L31 10L25 12L23 18L21 12L15 10L21 8Z"/></svg>RedYellowBit</strong>
      <nav><Link href="https://github.com/RedYellowBit">GitHub</Link><Link href="https://www.linkedin.com/in/bhagya-yelleti">LinkedIn</Link><Theme/></nav>
    </header>
    <div className="intro">
      <div className="portrait"><img src="/avatar.png" width="460" height="460" alt="Bhagya's GitHub avatar"/></div>
      <svg className="sky" viewBox="0 0 180 160" aria-hidden>
        <path stroke="currentColor" opacity=".4" fill="none" strokeDasharray="2 4" d="M20 111L65 87L96 108L129 49L154 78L96 108"/>
        <g fill="currentColor" className="constellation">{[[20,111],[65,87],[96,108],[129,49],[154,78],[59,33],[144,126]].map(([x,y],i)=><path key={x} transform={`translate(${x} ${y}) scale(${[.5,1,.6,1.25,.55,.4,.35][i]})`} d="M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12"/>)}</g>
      </svg>
      <div><h1>hey, i’m <em>bhagya!</em></h1>
      <p>I like building things with AI, breaking things to understand them, and making the web a little more interesting.</p></div>
    </div>
    <div className="label">Selected work <span>/ 08</span></div>
    <div className="work">
      <div className="index">{projects.map(([name],i)=>
        <div key={name} className={i===active?"current":""}>
          <button aria-pressed={i===active} onFocus={e=>{if(matchMedia("(min-width:721px)").matches && e.currentTarget.matches(":focus-visible"))setActive(i)}} onClick={()=>setActive(i)}
            onPointerEnter={e=>{if(e.pointerType==="mouse" && matchMedia("(hover:hover) and (min-width:721px)").matches)setActive(i)}}>
            <span>0{i+1}</span>{name}<b aria-hidden>→</b>
          </button>
          {active===i && <div className="inline"><Preview i={i}/></div>}
        </div>)}</div>
    </div>
    <footer>Bhagya Yelleti <span aria-hidden>✳ ✳ ✳</span></footer>
  </main>;
}
