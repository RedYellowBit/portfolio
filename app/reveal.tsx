// Adapted from Ashutoshx7's ImageRevealList, MIT (public/vengeance-license.txt).
import { projects, type Story } from "../data/selected";

export function PressLink({href,children,label}:{href:string;children:string;label?:string}) {
  return <a aria-label={label} className="link-hover link-hover--slide" href={href}>{children}<span aria-hidden>↗</span></a>;
}

export function Photo({item}:{item:Story}){
  return <div className="exposure"><img src={`/${item.image}.jpg`} alt={item.title+" application preview"} width="852" height="541"/></div>;
}

type RevealProps = {
  active:number;
  select:(index:number)=>void;
  expanded:number;
  expand:(index:number)=>void;
};

export function ImageRevealList({active,select,expanded,expand}:RevealProps){
  function story(item:Story,i:number){
    const open=expanded===i;
    return <li key={item.repo} className={active===i?"selected":""}
      onPointerEnter={e=>{if(e.pointerType==="mouse" && matchMedia("(hover:hover) and (min-width:761px)").matches)select(i)}}
      onFocus={()=>{if(matchMedia("(min-width:761px)").matches)select(i)}}>
      <article>
        <h3>
          <button className="desktop" aria-label={"Preview "+item.title} aria-pressed={active===i} onClick={()=>select(i)}>{item.title}</button>
          <button className="compact" aria-label={"Preview "+item.title} aria-expanded={open} aria-controls={item.image} onClick={()=>expand(open?-1:i)}>{item.title}<span aria-hidden>{open?"−":"+"}</span></button>
        </h3>
        <p>{item.text}</p>
        <div className="smallPhoto" id={item.image} hidden={!open}>{open && <Photo item={item}/>}</div>
        <small>{item.subtitle}</small>
        <div className="byline">
          <PressLink label={item.title+" on GitHub"} href={"https://github.com/RedYellowBit/"+item.repo}>GitHub</PressLink>
          {item.demo && <PressLink label={item.title+" live demo"} href={item.demo}>Demo</PressLink>}
        </div>
      </article>
    </li>;
  }
  return <>
    <ul className="features">{projects.slice(0,4).map(story)}</ul>
    <section className="more"><h2>More projects</h2>
      <ul>{projects.slice(4).map((item,i)=>story(item,i+4))}</ul>
    </section>
  </>;
}
