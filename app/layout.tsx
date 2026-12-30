import { IM_Fell_English } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

import "./night.css";
const book = IM_Fell_English({subsets:["latin"],weight:"400",style:["normal","italic"],variable:"--book"});

export const metadata: Metadata = {
  icons: { icon: "/icon.svg" },
  title: "Bhagya Yelleti / RedYellowBit",
  description: "Selected AI, backend and web projects by Bhagya Yelleti.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={book.variable} suppressHydrationWarning>
    <body><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('ryb-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/>{children}</body></html>;
}
