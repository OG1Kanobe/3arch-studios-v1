'use client';
import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';

const luxEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Home() {
  const [activeArch, setActiveArch] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const yTranslate = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pillars = [
    {
      title: 'Provenance',
      meta: 'Forensic Inception',
      body: 'We forensic-audit the DNA of your site. Our inception phase anchors your vision in technical truth, identifying legislative and structural constraints before they become liabilities.',
      detail: 'Site analysis, regulatory navigation, feasibility studies',
    },
    {
      title: 'Atmosphere',
      meta: 'Sensory Engineering',
      body: 'Beyond aesthetics, we sculpt volume and light. Using AI-driven simulations, we preview the sensory soul of your environment with cinematic clarity.',
      detail: 'Light simulation, acoustic modeling, spatial psychology',
    },
    {
      title: 'Precision',
      meta: 'Technical Fidelity',
      body: 'The final blueprint. We deliver uncompromising documentation and material specifications, removing the capacity for contractor error across global borders.',
      detail:
        'ISO-standard documentation, material specification, contractor briefings',
    },
  ];

  const projects = [
    {
      name: 'The Limestone Sanctuary',
      loc: 'Gauteng, SA',
      img: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1200',
      year: '2025',
      category: 'Private Residence',
    },
    {
      name: 'Obsidian Heights',
      loc: 'Dubai, UAE',
      img: 'https://images.unsplash.com/photo-1600607687644-c7171bb3e39b?q=80&w=1200',
      year: '2024',
      category: 'Ultra-Luxury Tower',
    },
    {
      name: 'The Brutalist Gallery',
      loc: 'London, UK',
      img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200',
      year: '2025',
      category: 'Private Gallery',
    },
    {
      name: 'Atlantic Monolith',
      loc: 'Cape Town, SA',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200',
      year: '2024',
      category: 'Coastal Estate',
    },
    {
      name: 'Desert Mirage',
      loc: 'Palm Springs, USA',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200',
      year: '2025',
      category: 'Private Villa',
    },
    {
      name: 'Nordic Sanctuary',
      loc: 'Oslo, Norway',
      img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200',
      year: '2024',
      category: 'Mountain Retreat',
    },
  ];

  const testimonials = [
    {
      quote:
        "They didn't just design our home. They engineered an experience that responds to light like a living organism.",
      author: 'Marcus & Elena Rothschild',
      project: 'Villa Luminosa, Lake Como',
    },
    {
      quote:
        'The precision was surgical. Every millimetre accounted for. This is architecture as absolute certainty.',
      author: 'David Chen',
      project: 'Zenith Tower, Singapore',
    },
  ];

  return (
    <main className="relative bg-[#0D0D0D] text-[#F2F2F2] selection:bg-[#8C7356] selection:text-[#0D0D0D]">
      {/* --- ELITE NAV --- */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-[60] px-6 md:px-12 py-8 flex justify-between items-center transition-all duration-700 ${
          scrolled
            ? 'bg-[#0D0D0D]/95 backdrop-blur-xl border-b border-white/5'
            : 'bg-gradient-to-b from-[#0D0D0D] to-transparent'
        }`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-serif text-2xl tracking-tighter"
        >
          3ARCH<span className="text-[#8C7356]">.</span>
        </motion.div>
        <div className="hidden lg:flex gap-12 text-[9px] tracking-[0.4em] uppercase text-[#A6A6A6]">
          <a
            href="#about"
            className="hover:text-white transition-colors duration-300"
          >
            Manifesto
          </a>
          <a
            href="#framework"
            className="hover:text-white transition-colors duration-300"
          >
            The Arches
          </a>
          <a
            href="#process"
            className="hover:text-white transition-colors duration-300"
          >
            Process
          </a>
          <a
            href="#curation"
            className="hover:text-white transition-colors duration-300"
          >
            Curation
          </a>
          <a
            href="#testimonials"
            className="hover:text-white transition-colors duration-300"
          >
            Voices
          </a>
          <a
            href="#faq"
            className="hover:text-white transition-colors duration-300"
          >
            Intelligence
          </a>
        </div>
        <a
          href="#contact"
          className="text-[10px] tracking-[0.3em] uppercase bg-[#8C7356] px-8 py-4 hover:bg-white hover:text-black transition-all duration-500 shadow-2xl"
        >
          Enquire
        </a>
      </motion.nav>

      {/* --- HERO: THE STATEMENT --- */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-24 overflow-hidden">
        <motion.div
          style={{ y: yTranslate, opacity }}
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
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex flex-col md:flex-row gap-12 items-start md:items-center"
          >
            <p className="max-w-md text-[#A6A6A6] text-xs md:text-sm tracking-[0.2em] leading-relaxed uppercase font-light">
              We specialize in the high-stakes transition from abstract vision
              to technical reality.
            </p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 96 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="h-[1px] bg-[#8C7356]/40 hidden md:block"
            />
            <span className="text-[10px] tracking-[0.5em] text-[#444] uppercase">
              Based in South Africa // Serving the World
            </span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#8C7356] to-transparent"
          />
        </motion.div>
      </section>

      {/* --- MANIFESTO QUOTE --- */}
      <section id="about" className="py-60 px-6 md:px-24 bg-[#0a0a0a]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-100px', once: true }}
          transition={{ duration: 1.5, ease: luxEase }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-12"
          >
            The 3Arch Ethos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-6xl font-light leading-[1.1] tracking-tight"
          >
            &quot;3Arch Studios exists at the intersection of <span className="text-[#8C7356] italic">architectural rigor</span>
            and{' '}
            <span className="text-[#8C7356] italic">digital innovation</span>.
            We serve the discerning few who demand more than aesthetic—they
            demand certainty.&quot;
          </motion.p>
        </motion.div>
      </section>

      {/* --- INTERACTIVE ARCHES SECTION --- */}
      <section id="framework" className="py-40 px-6 md:px-24 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-6">
            Our Framework
          </h2>
          <h3 className="text-5xl md:text-7xl font-serif italic">
            The Three Arches
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: luxEase }}
            className="relative h-[500px] md:h-[700px] flex items-end gap-4 md:gap-8"
          >
            {pillars.map((_, i) => (
              <motion.div
                key={i}
                onMouseEnter={() => setActiveArch(i)}
                onClick={() => setActiveArch(i)}
                animate={{
                  height: activeArch === i ? '100%' : '50%',
                  backgroundColor: activeArch === i ? '#8C7356' : '#1a1a1a',
                }}
                transition={{ duration: 0.7, ease: luxEase }}
                className="flex-grow rounded-t-full cursor-pointer border border-white/5 relative overflow-hidden group"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeArch === i ? 0.1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#8C7356] to-transparent"
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: luxEase }}
            className="min-h-[400px] flex flex-col justify-center"
          >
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
                <p className="text-[#A6A6A6] text-xl font-light leading-relaxed max-w-lg mb-8">
                  {pillars[activeArch].body}
                </p>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="border-l-2 border-[#8C7356]/30 pl-6"
                >
                  <p className="text-[#666] text-sm tracking-wide">
                    {pillars[activeArch].detail}
                  </p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* --- PROCESS TIMELINE --- */}
      <section
        id="process"
        className="py-40 px-6 md:px-24 bg-[#0a0a0a] border-t border-white/5"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-32"
          >
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-6">
              The Journey
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif italic">
              Our Process
            </h3>
          </motion.div>

          <div className="space-y-24">
            {[
              {
                phase: '01',
                title: 'Initial Consultation',
                desc: '60-minute discovery session to understand your vision, site, and aspirations.',
              },
              {
                phase: '02',
                title: 'Site Analysis',
                desc: 'Comprehensive forensic audit of regulatory, structural, and environmental factors.',
              },
              {
                phase: '03',
                title: 'Concept Development',
                desc: 'AI-driven simulations and atmospheric modeling with cinematic visualizations.',
              },
              {
                phase: '04',
                title: 'Design Development',
                desc: 'Detailed technical documentation to ISO standards for global execution.',
              },
              {
                phase: '05',
                title: 'Contractor Liaison',
                desc: 'Direct briefings and oversight to ensure millimetre-perfect realization.',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: luxEase }}
                className="grid md:grid-cols-[120px_1fr] gap-8 border-b border-white/5 pb-12"
              >
                <div className="text-[#8C7356] text-5xl font-serif">
                  {step.phase}
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl mb-4 font-serif">
                    {step.title}
                  </h4>
                  <p className="text-[#A6A6A6] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CURATION: THE PORTFOLIO --- */}
      <section
        id="curation"
        className="py-40 px-6 md:px-24 border-t border-white/5"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-baseline mb-32 gap-8"
        >
          <h2 className="text-5xl md:text-8xl font-serif italic">Curation.</h2>
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#444]">
            Selected Rendered Works 2024-2026
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32 max-w-[1600px] mx-auto">
          {projects.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.1, duration: 1, ease: luxEase }}
              className="group cursor-pointer"
            >
              <div className="arch-card aspect-square overflow-hidden bg-[#111] mb-8 relative">
                <img
                  src={item.img}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s] ease-out"
                  alt={item.name}
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent flex items-end p-8"
                >
                  <span className="text-[#8C7356] text-xs tracking-[0.3em] uppercase">
                    {item.category}
                  </span>
                </motion.div>
              </div>
              <div className="flex justify-between items-start border-b border-white/10 pb-6">
                <div>
                  <h4 className="text-2xl md:text-3xl font-serif italic mb-2 group-hover:text-[#8C7356] transition-colors duration-500">
                    {item.name}
                  </h4>
                  <p className="text-[9px] tracking-[0.4em] uppercase text-[#444]">
                    {item.loc}
                  </p>
                </div>
                <span className="text-[10px] text-[#8C7356] tracking-[0.2em] uppercase">
                  {item.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section
        id="testimonials"
        className="py-40 px-6 md:px-24 bg-[#0a0a0a] border-t border-white/5"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-6">
            Client Voices
          </h2>
          <h3 className="text-5xl md:text-7xl font-serif italic">
            Testimonials
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-20 max-w-6xl mx-auto">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 1, ease: luxEase }}
              className="relative"
            >
              <div className="text-[#8C7356] text-8xl font-serif absolute -top-8 -left-4 opacity-20">
              &quot;
              </div>
              <p className="text-2xl md:text-3xl font-light leading-relaxed mb-12 relative z-10">
                {test.quote}
              </p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-serif text-lg mb-1">{test.author}</p>
                <p className="text-[#666] text-xs tracking-[0.3em] uppercase">
                  {test.project}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- INTELLIGENCE (FAQ) --- */}
      <section id="faq" className="py-40 px-6 md:px-24">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.6em] uppercase text-[#8C7356] mb-24 text-center"
          >
            Inquiry Intelligence
          </motion.h2>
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
              {
                q: 'What is your typical investment threshold?',
                a: 'Our services begin at projects with construction budgets of $2M USD and above. We work with clients who understand that architectural excellence is an investment in legacy, not an expense.',
              },
              {
                q: 'Do you work internationally?',
                a: 'Yes. Our digital infrastructure and ISO-standard documentation allow us to deliver the same forensic attention to detail whether your site is in Johannesburg, London, or Los Angeles.',
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: luxEase }}
                className="group"
              >
                <h4 className="text-2xl md:text-3xl font-serif mb-6 group-hover:text-[#8C7356] transition-colors duration-500">
                  {faq.q}
                </h4>
                <p className="text-[#A6A6A6] font-light leading-relaxed text-lg border-l border-[#8C7356]/30 pl-8">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- INCEPTION (CTA) --- */}
      <section
        id="contact"
        className="py-60 px-6 text-center bg-[#0a0a0a] border-t border-white/5"
      >
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: luxEase }}
        >
          <h2 className="text-6xl md:text-[10vw] font-serif tracking-tighter leading-none mb-16">
            Ready for <br />{' '}
            <span className="italic text-[#8C7356]">Inception?</span>
          </h2>
          <p className="text-[#A6A6A6] max-w-2xl mx-auto mb-16 text-lg font-light leading-relaxed">
            Elite residential design begins with a conversation. Tell us about
            your vision, and we&apos;ll reveal what&apos;s architecturally possible.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-20 py-8 bg-[#8C7356] text-white text-[10px] tracking-[0.5em] uppercase hover:bg-white hover:text-black transition-all duration-700 shadow-2xl"
          >
            Request Private Consultation
          </motion.button>
        </motion.div>
      </section>

      {/* --- ELITE FOOTER --- */}
      <footer className="p-10 md:p-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[8px] tracking-[0.5em] text-[#333] uppercase gap-8">
        <div>© 2026 3ARCH STUDIOS // PRIVATE CONSULTANCY</div>
        <div className="flex gap-12">
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Instagram
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Behance
          </a>
        </div>
        <div className="hidden lg:block italic text-[#666]">
          Designed for the Discerning Few.
        </div>
      </footer>
    </main>
  );
}
