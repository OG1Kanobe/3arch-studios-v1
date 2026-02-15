'use client';
import React, { useState, useEffect } from 'react';
import {
motion,
AnimatePresence,
useScroll,
useTransform,
} from 'framer-motion';

const luxEase = [0.22, 1, 0.36, 1];

export default function Home() {
const [activeArch, setActiveArch] = useState(0);
const { scrollYProgress } = useScroll();
const yTranslate = useTransform(scrollYProgress, [0, 1], [0, -100]);

const pillars = [
{
title: 'Provenance',
meta: 'Forensic Inception',
body: 'We forensic-audit the DNA of your site. Our inception phase anchors your vision in technical truth, identifying legislative and structural constraints before they become liabilities.',
},
{
title: 'Atmosphere',
meta: 'Sensory Engineering',
body: 'Beyond aesthetics, we sculpt volume and light. Using AI-driven simulations, we preview the sensory soul of your environment with cinematic clarity.',
},
{
title: 'Precision',
meta: 'Technical Fidelity',
body: 'The final blueprint. We deliver uncompromising documentation and material specifications, removing the capacity for contractor error across global borders.',
},
];

return (
<main className="relative bg-[#0D0D0D] text-[#F2F2F2] selection:bg-[#8C7356]">
{/_ --- ELITE NAV --- _/}
<nav className="fixed top-0 w-full z-[60] px-6 md:px-12 py-8 flex justify-between items-center bg-gradient-to-b from-[#0D0D0D] to-transparent">
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
className="font-serif text-2xl tracking-tighter" >
3ARCH<span className="text-[#8C7356]">.</span>
</motion.div>
<div className="hidden lg:flex gap-12 text-[9px] tracking-[0.4em] uppercase text-[#A6A6A6]">
<a href="#about" className="hover:text-white transition-colors">
Manifesto
</a>
<a href="#framework" className="hover:text-white transition-colors">
The Arches
</a>
<a href="#curation" className="hover:text-white transition-colors">
Curation
</a>
<a href="#faq" className="hover:text-white transition-colors">
Intelligence
</a>
</div>
<a
          href="#contact"
          className="text-[10px] tracking-[0.3em] uppercase bg-[#8C7356] px-8 py-4 hover:bg-white hover:text-black transition-all duration-500 shadow-2xl"
        >
Enquire
</a>
</nav>

      {/* --- HERO: THE STATEMENT --- */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-24 overflow-hidden">
        <motion.div
          style={{ y: yTranslate }}
          className="absolute right-[-5%] top-[10%] w-[60%] h-[80%] opacity-20 pointer-events-none"
        >
          <img
            src="https://images.unsplash.com/photo-1600607687940-47a04b629571?q=80&w=2000"
            className="w-full h-full object-cover grayscale"
            alt="Structural Hero"
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: luxEase }}
            className="text-[14vw] md:text-[10vw] font-serif leading-[0.8] tracking-tighter"
          >
            Architecting <br />{' '}
            <span className="italic text-[#8C7356] ml-[5vw]">The Legacy.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex flex-col md:flex-row gap-12 items-start md:items-center"
          >
            <p className="max-w-md text-[#A6A6A6] text-xs md:text-sm tracking-[0.2em] leading-relaxed uppercase font-light">
              We specialize in the high-stakes transition from abstract vision
              to technical reality.
            </p>
            <div className="h-[1px] w-24 bg-[#8C7356]/40 hidden md:block" />
            <span className="text-[10px] tracking-[0.5em] text-[#444] uppercase">
              Based in South Africa // Serving the World
            </span>
          </motion.div>
        </div>
      </section>

      {/* --- MANIFESTO QUOTE --- */}
      <section id="about" className="py-60 px-6 md:px-24 bg-[#0a0a0a]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-100px' }}
          transition={{ duration: 1.5, ease: luxEase }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-12">
            The 3Arch Ethos
          </h2>
          <p className="text-3xl md:text-6xl font-light leading-[1.1] tracking-tight">
            "3Arch Studios exists at the intersection of{' '}
            <span className="text-[#8C7356] italic">architectural rigor</span>{' '}
            and{' '}
            <span className="text-[#8C7356] italic">digital innovation</span>.
            We serve the discerning few who demand more than aesthetic—they
            demand certainty."
          </p>
        </motion.div>
      </section>

      {/* --- INTERACTIVE ARCHES SECTION --- */}
      <section id="framework" className="py-40 px-6 md:px-24 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative h-[500px] md:h-[700px] flex items-end gap-4 md:gap-8">
            {pillars.map((_, i) => (
              <motion.div
                key={i}
                onMouseEnter={() => setActiveArch(i)}
                onClick={() => setActiveArch(i)}
                animate={{
                  height: activeArch === i ? '100%' : '50%',
                  backgroundColor: activeArch === i ? '#8C7356' : '#1a1a1a',
                }}
                className="flex-grow rounded-t-full cursor-pointer transition-all duration-700 border border-white/5"
              />
            ))}
          </div>

          <div className="min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArch}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.8, ease: luxEase }}
              >
                <span className="text-[#8C7356] text-[10px] tracking-[0.5em] uppercase mb-6 block">
                  Arch {activeArch + 1}
                </span>
                <h3 className="text-6xl md:text-8xl font-serif mb-6">
                  {pillars[activeArch].title}
                </h3>
                <h4 className="text-[#A6A6A6] text-xs tracking-[0.4em] uppercase mb-10 italic">
                  {pillars[activeArch].meta}
                </h4>
                <p className="text-[#A6A6A6] text-xl font-light leading-relaxed max-w-lg">
                  {pillars[activeArch].body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- CURATION: THE PORTFOLIO --- */}
      <section
        id="curation"
        className="py-40 px-6 md:px-24 border-t border-white/5"
      >
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 gap-8">
          <h2 className="text-5xl md:text-8xl font-serif italic">Curation.</h2>
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#444]">
            Selected Rendered Works 2026
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-20 gap-y-40">
          {[
            {
              name: 'The Limestone Sanctuary',
              loc: 'Gauteng, SA',
              img: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1200',
            },
            {
              name: 'Obsidian Heights',
              loc: 'Dubai, UAE',
              img: 'https://images.unsplash.com/photo-1600607687644-c7171bb3e39b?q=80&w=1200',
            },
            {
              name: 'The Brutalist Gallery',
              loc: 'London, UK',
              img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200',
            },
            {
              name: 'Atlantic Monolith',
              loc: 'Cape Town, SA',
              img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-none"
            >
              <div className="arch-card aspect-[3/4] overflow-hidden bg-[#111]">
                <img
                  src={item.img}
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s] ease-out"
                  alt={item.name}
                />
              </div>
              <div className="mt-10 flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                  <h4 className="text-3xl font-serif italic mb-2">
                    {item.name}
                  </h4>
                  <p className="text-[9px] tracking-[0.4em] uppercase text-[#444]">
                    {item.loc}
                  </p>
                </div>
                <span className="text-[10px] text-[#8C7356] tracking-[0.2em] uppercase">
                  Private Brief
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- INTELLIGENCE (FAQ) --- */}
      <section id="faq" className="py-40 px-6 md:px-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-24 text-center text-center">
            Inquiry Intelligence
          </h2>
          <div className="space-y-16">
            {[
              {
                q: 'What is your global operational model?',
                a: 'We specialize in the high-fidelity intellectual property of design. Our Phase 3 documentation is engineered to ISO-standards, allowing contractors in London, Dubai, or Cape Town to execute your vision with zero loss in translation.',
              },
              {
                q: 'How does 3Arch leverage AI in the process?',
                a: 'AI is our engine for precision. We use proprietary algorithms to simulate real-world physics—light diffraction, acoustics, and thermal performance—long before construction begins.',
              },
            ].map((faq, i) => (
              <div key={i} className="group">
                <h4 className="text-2xl font-serif mb-6 group-hover:text-[#8C7356] transition-colors">
                  {faq.q}
                </h4>
                <p className="text-[#A6A6A6] font-light leading-relaxed text-lg border-l border-[#8C7356]/30 pl-8">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- INCEPTION (CTA) --- */}
      <section id="contact" className="py-60 px-6 text-center">
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5 }}
        >
          <h2 className="text-6xl md:text-[10vw] font-serif tracking-tighter leading-none mb-16">
            Ready for <br /> <span className="italic">Inception?</span>
          </h2>
          <button className="px-20 py-8 bg-[#8C7356] text-white text-[10px] tracking-[0.5em] uppercase hover:bg-white hover:text-black transition-all duration-700 shadow-2xl">
            Request Private Consultation
          </button>
        </motion.div>
      </section>

      {/* --- ELITE FOOTER --- */}
      <footer className="p-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[8px] tracking-[0.5em] text-[#333] uppercase gap-8">
        <div>© 2026 3ARCH STUDIOS // PRIVATE CONSULTANCY</div>
        <div className="flex gap-12">
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Behance
          </a>
        </div>
        <div className="hidden lg:block italic">
          Designed for the Discerning Few.
        </div>
      </footer>
    </main>

);
}
