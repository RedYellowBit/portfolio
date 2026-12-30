// Adapted from Ashutoshx7's ImageRevealList, MIT (public/vengeance-license.txt).
import { projects, type Story } from "../data/selected";

export function PressLink({href,children,label}:{href:string;children:string;label?:string}) {
  return <a aria-label={label} className="link-hover link-hover--slide" href={href}>{children}<span aria-hidden>↗</span></a>;
}

export function Photo({item}:{item:Story}){
  return <div className="exposure"><img src={`/${item.image}.jpg`} alt={item.title+" application preview"} width="852" height="541"/></div>;
}

export function ImageRevealList({active,select}:{active:number;select:(index:number)=>void}){
  return <ol className="stories">
    {projects.map((item,i)=><li key={item.repo} className={active===i?"selected":""}
      onPointerEnter={e=>{if(e.pointerType==="mouse" && matchMedia("(hover:hover) and (min-width:761px)").matches)select(i)}}
      onFocus={()=>{if(matchMedia("(min-width:761px)").matches)select(i)}}>
      <article>
        <h3><button aria-label={"Preview "+item.title} aria-pressed={i===active} onClick={()=>select(i)}>
          <span className="num">0{i+1}</span>{item.title}
        </button></h3>
        <p>{item.text}</p>
        {active===i && <div className="smallPhoto"><Photo item={item}/></div>}
        <small>{item.subtitle}</small>
        <div className="byline">
          <PressLink label={item.title+" on GitHub"} href={"https://github.com/RedYellowBit/"+item.repo}>GitHub</PressLink>
          {item.demo && <PressLink label={item.title+" live demo"} href={item.demo}>Demo</PressLink>}
        </div>
      </article>
    </li>)}
  </ol>;
}
