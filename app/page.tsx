"use client";

import { useState } from "react";
import { projects } from "../data/selected";
import { ImageRevealList, PressLink, Photo } from "./reveal";
import { Portrait } from "./portrait";
import Runner from "./runner";

export default function Gazette(){
  const [index,select]=useState(3);
  const [expanded,expand]=useState(-1);
  const [still,freeze]=useState(false);
  const item=projects[index];
  return <main className={still?"still":""}>
    {!still && <Runner/>}
    <header>
      <div className="bar">
        <span className="edition">The midnight edition</span>
        <nav aria-label="Contact">
          <PressLink href="https://github.com/RedYellowBit">GitHub</PressLink>
          <PressLink href="https://www.linkedin.com/in/bhagya-yelleti">LinkedIn</PressLink>
          <PressLink href="mailto:yelletibhagya@gmail.com">Email</PressLink>
        </nav>
      </div>
      <h1><i>The</i> RedYellowBit Gazette</h1>
    </header>
    <section className="lead" aria-label="From the editor">
      <div className="letter">
        <h2>Hey, I'm <em>Bhagya.</em></h2>
        <p>I like building things with AI, breaking things to understand them, and making the web a little more interesting.</p>
      </div>
      <figure className="picture"><Portrait/></figure>
      <aside aria-label="Project photographs">
        <Photo key={item.repo} item={item}/>
        <div className="strip">
          <span className="caption" aria-live="polite">{item.title}</span>
          <div className="arrows">
            <button aria-label="Previous project" onClick={()=>select((index+projects.length-1)%projects.length)}>←</button>
            <button aria-label="Next project" onClick={()=>select((index+1)%projects.length)}>→</button>
          </div>
        </div>
      </aside>
    </section>
    <div className="sectionBar">
      <h2>Selected projects</h2>
      <button className="motion" aria-pressed={still} onClick={()=>freeze(!still)}>{still?"▶ Resume motion":"Ⅱ Pause motion"}</button>
    </div>
    <ImageRevealList active={index} select={select} expanded={expanded} expand={expand}/>
    <footer>Bhagya Yelleti<span>RedYellowBit</span></footer>
  </main>;
}
