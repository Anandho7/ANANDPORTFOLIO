import React, { useEffect, useState } from 'react';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div class="min-h-screen bg-[#0B0F14] text-white font-sans">
      <header class="fixed top-0 left-0 right-0 z-40 bg-[#0B0F14]/80 backdrop-blur-md border-b border-cyan-500/20 py-4 px-8 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded bg-emerald-950 border border-emerald-500 flex items-center justify-center font-bold text-emerald-400">A</div>
          <span class="font-bold tracking-wider font-mono">ANANDH M // PCB ENGINEER</span>
        </div>
        <nav class="hidden md:flex gap-6 font-mono text-xs text-slate-300">
          <a href="#about" class="hover:text-emerald-400">ABOUT</a>
          <a href="#skills" class="hover:text-emerald-400">SKILLS</a>
          <a href="#workflow" class="hover:text-emerald-400">WORKFLOW</a>
          <a href="#projects" class="hover:text-emerald-400">PROJECTS</a>
          <a href="#contact" class="hover:text-emerald-400">CONTACT</a>
        </nav>
      </header>

      <main class="pt-32 px-8 max-w-6xl mx-auto">
        <section class="py-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          <div class="space-y-6">
            <span class="px-3 py-1 bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-mono rounded-full">PCB DESIGN ENGINEER</span>
            <h1 class="text-5xl font-extrabold font-mono tracking-tight">ANANDH M</h1>
            <p class="text-xl text-slate-300 font-light italic">"Transforming Ideas into Reliable PCB Hardware."</p>
            <div class="flex gap-4 pt-4">
              <a href="mailto:pandim6836@gmail.com" class="btn-pcb-primary">CONTACT ME</a>
              <a href="#projects" class="btn-pcb-secondary">VIEW PROJECTS</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
