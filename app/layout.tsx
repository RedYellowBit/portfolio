import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./gazette.css";

const press = Playfair_Display({subsets:["latin"],weight:["800","900"],style:["normal","italic"],variable:"--press"});
export const metadata:Metadata={
  title:"The RedYellowBit Gazette | Bhagya Yelleti",
  description:"Bhagya Yelleti's selected work in AI, backend systems and the web.",
  icons:{icon:"/ink.svg"}
};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" className={press.variable}><body>{children}</body></html>;
}
