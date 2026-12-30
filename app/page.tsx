"use client";

import { useState } from "react";
import { projects } from "../data/selected";
import { ImageRevealList, PressLink, Photo } from "./reveal";
import { Portrait } from "./portrait";
import Runner from "./runner";

export default function Gazette(){
  const [active,select]=useState(3);
  const [still,freeze]=useState(false);
  const index=active<0?3:active;
  const item=projects[index];
  return <main className={still?"still":""}>
    {!still && <Runner/>}
    <header>
      <div className="bar">
        <span className="volume">Vol. I &nbsp; • &nbsp; No. 01</span>
        <span className="edition"><span aria-hidden>✦</span> The midnight edition <span aria-hidden>✦</span></span>
        <nav aria-label="Social links">
          <PressLink href="https://github.com/RedYellowBit">GitHub</PressLink>
          <PressLink href="https://www.linkedin.com/in/bhagya-yelleti">LinkedIn</PressLink>
          <PressLink href="mailto:yelletibhagya@gmail.com">Email</PressLink>
        </nav>
      </div>
      <h1><i>The</i> RedYellowBit Gazette</h1>
    </header>
    <section className="lead" aria-label="From the editor">
      <div className="letter">
        <div className="rubric"><span aria-hidden>✳</span> From the editor</div>
        <h2>Hey, I'm <em>Bhagya.</em></h2>
        <p>I like building things with AI, breaking things to understand them, and making the web a little more interesting.</p>
      </div>
      <figure className="picture">
        <Portrait/>
        <figcaption><span>Tired Skully</span> <span aria-hidden>◆</span> Coffee break</figcaption>
      </figure>
      <aside>
        <div className="strip">
          <h2>In focus</h2>
          <div className="arrows">
            <button aria-label="Previous project" onClick={()=>select((index+7)%8)}>←</button>
            <button aria-label="Next project" onClick={()=>select((index+1)%8)}>→</button>
          </div>
        </div>
        <Photo key={item.repo} item={item}/>
        <div className="caption" aria-live="polite"><span>Fig. 0{index+1}</span> {item.title}</div>
      </aside>
    </section>
    <div className="sectionBar">
      <h2>Selected projects</h2><span className="rule"/>
      <button className="motion" aria-pressed={still} onClick={()=>freeze(!still)}>{still?"▶ Resume motion":"Ⅱ Pause motion"}</button>
    </div>
    <ImageRevealList active={active} select={i=>select(i===active && matchMedia("(max-width:760px)").matches ? -1 : i)}/>
    <footer>Bhagya Yelleti <span aria-hidden>❦</span> <span>RedYellowBit</span></footer>
  </main>;
}
