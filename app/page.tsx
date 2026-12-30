"use client";

import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";
import { projects } from "../data/selected";

export default function Home() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const reduced = useReducedMotion();
  return (
    <main onPointerMove={event => {
      if (event.pointerType === "mouse" && !reduced) {
        x.set(event.clientX - 300);
        y.set(event.clientY - 300);
      }
    }} className="relative bg-[#050505] text-[#FAFAFA] antialiased overflow-hidden selection:bg-purple-500/30 font-inter">
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[150px] hidden md:block motion-reduce:!hidden" />
      <motion.nav
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="fixed top-0 w-full z-50 mix-blend-difference"
      >
        <div className="max-w-[1600px] mx-auto px-8 md:px-12 h-24 flex items-center justify-between">
          <Link href="/" className="font-outfit font-bold text-2xl tracking-tighter hover:opacity-70 transition-opacity">
            [ bhagya. ]
          </Link>
          <div className="flex gap-4">
            <Link aria-label="GitHub profile" href="https://github.com/RedYellowBit" target="_blank" className="p-2 text-white hover:text-white/60 transition-colors">
              <Github className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[90svh] py-28 flex flex-col justify-center px-8 md:px-12 z-10 snap-center">
        <div className="max-w-[1600px] mx-auto w-full">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={false}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-outfit text-[clamp(2.75rem,10vw,10rem)] font-bold tracking-tighter leading-[0.85] uppercase"
              >
                Bhagya <br className="md:hidden" /> Yelleti
              </motion.h1>
            </div>
          </motion.div>
          <p className="mt-8 max-w-xl text-xl text-white/75">I build AI tools, backend services and web apps. I like finding out what happens when a model gets it wrong or a request arrives twice.</p>
          <a href="#work" className="inline-flex py-4 mt-6 underline underline-offset-8">Explore my work</a>
        </div>
      </section>

      <section id="work" className="relative max-w-6xl mx-auto px-6 py-24">
        <h2 className="font-outfit text-4xl md:text-6xl font-bold mb-10">Selected projects</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <article key={project.repo} className="flex flex-col p-6 md:p-9 rounded-3xl bg-gradient-to-br from-indigo-950/50 to-black border border-white/15 hover:border-indigo-400">
              <span aria-hidden className="font-mono text-indigo-300">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-outfit text-3xl font-bold tracking-tight my-4">{project.title}</h3>
              <p className="text-white/75 mb-6 grow">{project.description}</p>
              <div className="flex gap-6 underline underline-offset-4">
                <a className="py-3" aria-label={project.title + " source"} href={`https://github.com/RedYellowBit/${project.repo}`}>Source</a>
                {project.demo && <a className="py-3 inline-flex items-center gap-1 text-indigo-200" aria-label={project.title + " demo"} href={project.demo}>Demo <ExternalLink size={16} /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <footer className="relative text-center border-t border-white/15 py-16">
        <a className="p-4 underline underline-offset-4" href="https://github.com/RedYellowBit">More on GitHub</a>
      </footer>
    </main>
  );
}
