"use client";

import { useState } from "react";
import { projects } from "../data/selected";
import { Mascot } from "./mascot";
import Print from "./print";

function Link({href,children}:{href:string;children:string}) {
  return <a className="link-hover link-hover--slide" href={href}>{children} ↗</a>;
}

function Preview({i}:{i:number}) {
  const [name,slug,tools,description,demo] = projects[i];
  return <section className="preview" aria-label={name}>
    <Print index={i}/>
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
      <strong><i/>RedYellowBit</strong>
      <nav><Link href="https://github.com/RedYellowBit">GitHub</Link><Link href="https://www.linkedin.com/in/bhagya-yelleti">LinkedIn</Link></nav>
    </header>
    <div className="intro">
      <img src="/portrait.svg" width="132" height="145" alt="ASCII skeleton with headphones and a hot drink"/>
      <div><h1>hey, i’m <em>bhagya!</em></h1>
      <p>I like building things with AI, breaking things to understand them, and making the web a little more interesting.</p></div>
    </div>
    <div className="label">Selected work <span>/ 08</span></div>
    <div className="work">
      <div className="index">{projects.map(([name],i)=>
        <div key={name} className={i===active?"current":""}>
          <button aria-pressed={i===active} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}
            onPointerEnter={e=>{if(e.pointerType==="mouse")setActive(i)}}>
            <span>0{i+1}</span>{name}<b aria-hidden>→</b>
          </button>
          {active===i && <div className="inline"><Preview i={i}/></div>}
        </div>)}</div>
    </div>
    <footer>Bhagya Yelleti <span aria-hidden>✳ ✳ ✳</span></footer>
  </main>;
}
