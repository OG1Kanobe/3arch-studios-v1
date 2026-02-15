'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
const [scrollProgress, setScrollProgress] = useState(0);
const [activeArch, setActiveArch] = useState(1);
const [revealQuote, setRevealQuote] = useState(false);
const [hoveredProject, setHoveredProject] = useState<number | null>(null);
const quoteRef = useRef<HTMLDivElement>(null);

useEffect(() => {
const handleScroll = () => {
const scrolled = window.scrollY;
const maxScroll =
document.documentElement.scrollHeight - window.innerHeight;
const progress = (scrolled / maxScroll) \* 100;
setScrollProgress(progress);

      // Reveal quote on scroll
      if (quoteRef.current) {
        const rect = quoteRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
          setRevealQuote(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);

}, []);

const scrollToSection = (id: string) => {
const element = document.getElementById(id);
if (element) {
element.scrollIntoView({ behavior: 'smooth' });
}
};

const projects = [
{
title: 'Skyline Sanctuary',
location: 'Dubai Marina',
image:
'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=90',
description: 'Where vertical living meets horizontal calm',
},
{
title: 'The Monolith Estate',
location: 'Beverly Hills',
image:
'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=90',
description: 'Brutalist poetry in stone and glass',
},
{
title: 'Villa Luminosa',
location: 'Lake Como',
image:
'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=90',
description: 'Light as the primary material',
},
{
title: 'The Gradient House',
location: 'Malibu',
image:
'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=90',
description: 'Dissolving boundaries between inside and horizon',
},
{
title: 'Zenith Penthouse',
location: 'Manhattan',
image:
'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=90',
description: 'Urban sophistication redefined',
},
{
title: 'Desert Mirage',
location: 'Palm Springs',
image:
'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=90',
description: 'Modernist homage to the void',
},
];

const arches = [
{
number: 'I',
title: 'The Arch of Provenance',
phase: 'Phase 1: Inception',
philosophy:
'Luxury begins with a deep respect for the site, the constraints, and the raw intent of the inhabitant.',
value:
'We perform a forensic audit of the project\'s potential. We identify the "unseen" opportunities in the land and the law before a single line is drawn. This is where we anchor your investment in technical certainty.',
},
{
number: 'II',
title: 'The Arch of Atmosphere',
phase: 'Phase 2: Concept',
philosophy:
'Beyond floor plans lies the "soul" of a space—the interplay of light, volume, and texture.',
value:
"We engineer sensory environments. Our AI-driven design tools simulate how light moves through your home at 4 PM in mid-winter. We bring your vision to life with a cinematic clarity that most firms can't even imagine.",
},
{
number: 'III',
title: 'The Arch of Precision',
phase: 'Phase 3: Design Development',
philosophy:
'A vision is only as good as its execution. In the elite tier, there is no room for "close enough."',
value:
"We provide a technical roadmap so detailed that it removes the contractor's ability to fail. We define every millimetre, every finish, and every junction. We don't just design; we provide the uncompromising blueprint for your legacy.",
},
];

const faqs = [
{
q: 'What distinguishes 3Arch Studios from traditional architecture firms?',
a: 'We exist at the intersection of architectural rigor and digital innovation. Our process transforms abstract vision into technical reality through forensic site analysis, AI-driven atmospheric simulation, and millimetre-perfect execution documentation.',
},
{
q: 'What is your typical project timeline?',
a: 'Elite residential projects typically span 6-18 months from inception to design completion. We refuse to compress the process—each arch demands its proper ceremony. Rush degrades precision, and precision is our signature.',
},
{
q: 'Do you work internationally?',
a: 'Yes. Our digital infrastructure allows us to deliver the same forensic attention to detail whether your site is in Dubai, London, or Los Angeles. We travel to site for all critical phases.',
},
{
q: 'What is your investment threshold?',
a: 'Our process is calibrated for projects where architectural excellence is the primary investment criterion. We typically engage with construction budgets beginning at $2M USD.',
},
];

return (
<main className="bg-obsidian text-limestone">
{/_ Progress Bar _/}
<div className="fixed top-0 left-0 w-full h-[1px] bg-pewter/10 z-50">
<div
className="h-full bg-bronze transition-all duration-500 ease-out"
style={{ width: `${scrollProgress}%` }}
/>
</div>

      {/* Navigation - Ultra Minimal */}
      <nav className="fixed top-0 left-0 right-0 z-40 mix-blend-difference">
        <div className="container mx-auto px-12 py-8 flex justify-between items-center">
          <button
            onClick={() => scrollToSection('entrance')}
            className="nav-logo text-xl tracking-[0.4em] font-light"
          >
            3ARCH
          </button>
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => scrollToSection('entrance')}
              className="nav-dot"
              title="Entrance"
            ></button>
            <button
              onClick={() => scrollToSection('arches')}
              className="nav-dot"
              title="Arches"
            ></button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="nav-dot"
              title="Portfolio"
            ></button>
            <button
              onClick={() => scrollToSection('contact')}
              className="nav-dot"
              title="Enquire"
            ></button>
          </div>
        </div>
      </nav>

      {/* 01. The Entrance - Hero Section */}
      <section
        id="entrance"
        className="h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=2000&q=90"
            alt="Architectural elegance"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/80 to-obsidian"></div>
        </div>

        <div className="container mx-auto px-12 text-center relative z-10">
          <div className="hero-content max-w-6xl mx-auto">
            <h1 className="text-[clamp(3rem,10vw,11rem)] font-light tracking-tight mb-12 leading-[0.85]">
              Your Vision,
              <br />
              Architecturally
              <br />
              Engineered.
            </h1>
            <p className="text-[clamp(1rem,2vw,1.5rem)] text-mist max-w-2xl mx-auto mb-16 font-light leading-relaxed tracking-wide">
              Where uncompromising precision meets the poetry of space
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="cta-button-hero"
            >
              BEGIN YOUR LEGACY
            </button>
          </div>
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
          <div className="scroll-indicator"></div>
        </div>
      </section>

      {/* 02. The Essence - Quote Reveal (Sticky) */}
      <section className="sticky-section min-h-screen flex items-center justify-center py-32 px-12">
        <div
          ref={quoteRef}
          className={`quote-reveal ${revealQuote ? 'revealed' : ''}`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="quote-ornament mb-16"></div>
            <blockquote className="text-[clamp(1.5rem,4vw,3.5rem)] font-light leading-[1.3] text-center">
              3Arch Studios exists at the intersection of architectural rigor
              and digital innovation. We specialize in the high-stakes
              transition from abstract vision to technical reality.
            </blockquote>
            <div className="quote-ornament mt-16"></div>
          </div>
        </div>
      </section>

      {/* 03. The Protocol - 3 Interactive Arches */}
      <section
        id="arches"
        className="sticky-section min-h-screen py-32 px-12 relative flex items-center"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="text-[clamp(3rem,8vw,7rem)] font-light mb-8 leading-tight">
              The Three Arches
            </h2>
            <p className="text-2xl text-mist font-light tracking-wide">
              Our tripartite methodology
            </p>
          </div>

          <div className="arches-interactive">
            {/* Arch 1 - Provenance */}
            <div
              className={`arch-interactive ${activeArch === 1 ? 'active' : ''}`}
              onMouseEnter={() => setActiveArch(1)}
            >
              <svg viewBox="0 0 300 200" className="arch-svg-interactive">
                <defs>
                  <linearGradient
                    id="archGrad1"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--bronze)"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--bronze)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 200 Q 20 40 150 40 Q 280 40 280 200"
                  fill="url(#archGrad1)"
                  stroke="var(--bronze)"
                  strokeWidth="1"
                  className="arch-path-interactive"
                />
              </svg>
              <div className="arch-info">
                <div className="arch-number-roman">I</div>
                <h3 className="arch-title-interactive">Provenance</h3>
                <p className="arch-subtitle">Phase 1: Inception</p>
                <p className="arch-description">
                  We perform a forensic audit of the project's potential.
                  Identifying unseen opportunities in the land and the law
                  before a single line is drawn.
                </p>
              </div>
            </div>

            {/* Arch 2 - Atmosphere */}
            <div
              className={`arch-interactive ${activeArch === 2 ? 'active' : ''}`}
              onMouseEnter={() => setActiveArch(2)}
            >
              <svg viewBox="0 0 300 200" className="arch-svg-interactive">
                <defs>
                  <linearGradient
                    id="archGrad2"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--bronze)"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--bronze)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 200 Q 20 40 150 40 Q 280 40 280 200"
                  fill="url(#archGrad2)"
                  stroke="var(--bronze)"
                  strokeWidth="1"
                  className="arch-path-interactive"
                />
              </svg>
              <div className="arch-info">
                <div className="arch-number-roman">II</div>
                <h3 className="arch-title-interactive">Atmosphere</h3>
                <p className="arch-subtitle">Phase 2: Concept</p>
                <p className="arch-description">
                  We engineer sensory environments. AI-driven design tools
                  simulate how light moves through your home at 4 PM in
                  mid-winter.
                </p>
              </div>
            </div>

            {/* Arch 3 - Precision */}
            <div
              className={`arch-interactive ${activeArch === 3 ? 'active' : ''}`}
              onMouseEnter={() => setActiveArch(3)}
            >
              <svg viewBox="0 0 300 200" className="arch-svg-interactive">
                <defs>
                  <linearGradient
                    id="archGrad3"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--bronze)"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--bronze)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 200 Q 20 40 150 40 Q 280 40 280 200"
                  fill="url(#archGrad3)"
                  stroke="var(--bronze)"
                  strokeWidth="1"
                  className="arch-path-interactive"
                />
              </svg>
              <div className="arch-info">
                <div className="arch-number-roman">III</div>
                <h3 className="arch-title-interactive">Precision</h3>
                <p className="arch-subtitle">Phase 3: Design Development</p>
                <p className="arch-description">
                  We provide a technical roadmap so detailed it removes the
                  contractor's ability to fail. The uncompromising blueprint for
                  your legacy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. The Portfolio - Square Images with Arch Transformation */}
      <section id="portfolio" className="py-32 px-12 bg-pewter/5">
        <div className="container mx-auto mb-20">
          <h2 className="text-[clamp(3rem,8vw,7rem)] font-light text-center mb-8 leading-tight">
            Selected Works
          </h2>
          <p className="text-2xl text-mist text-center font-light tracking-wide">
            Projects that define the future of residential luxury
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="portfolio-card"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`portfolio-image-container ${
                  hoveredProject === index ? 'hovered' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-image-square"
                />
                <div className="portfolio-info">
                  <div className="text-xs tracking-[0.4em] text-bronze mb-2 uppercase">
                    {project.location}
                  </div>
                  <h3 className="text-3xl font-light mb-2">{project.title}</h3>
                  <p className="text-mist italic text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Section - Sticky */}
      <section className="sticky-section min-h-screen flex items-center px-12 bg-gradient-to-b from-obsidian to-pewter/10">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="testimonial-ornament mb-12"></div>
          <blockquote className="text-[clamp(1.25rem,3vw,2.5rem)] font-light leading-relaxed mb-16">
            They didn't just design our home. They engineered an experience.
            Every detail, from the way morning light enters the bedroom to the
            acoustic quality of the living space, was calculated with surgical
            precision.
          </blockquote>
          <div className="text-pewter">
            <div className="font-light tracking-[0.3em] text-sm mb-2">
              MARCUS & ELENA ROTHSCHILD
            </div>
            <div className="text-xs text-mist tracking-wider">
              Villa Luminosa, Lake Como
            </div>
          </div>
          <div className="testimonial-ornament mt-12"></div>
        </div>
      </section>

      {/* 05. The Gateway - CTA Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center py-32 px-12 relative"
      >
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000&q=90"
            alt="Architecture"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-[clamp(3rem,8vw,6rem)] font-light mb-8 leading-tight">
            Begin Your Journey
          </h2>
          <p className="text-xl text-mist mb-20 leading-relaxed font-light max-w-3xl mx-auto tracking-wide">
            Elite residential design begins with a single question. Tell us
            where you envision your legacy, and we'll reveal what's possible.
          </p>

          <div className="inquiry-form-elegant">
            <input
              type="text"
              placeholder="Where is your project located?"
              className="inquiry-input-elegant"
            />
            <button className="cta-button-minimal mt-12">
              INITIATE CONSULTATION
            </button>
          </div>

          <div className="mt-20 flex justify-center gap-12 text-sm text-pewter font-light tracking-wider">
            <a href="mailto:studio@3arch.com" className="contact-link">
              studio@3arch.com
            </a>
            <span className="opacity-30">|</span>
            <a href="tel:+1234567890" className="contact-link">
              +1 (234) 567-890
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-12">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-[clamp(3rem,8vw,6rem)] font-light mb-24 text-center leading-tight">
            Frequently Asked
          </h2>

          <div className="faq-list-elegant">
            {faqs.map((faq, index) => (
              <details key={index} className="faq-item-elegant group">
                <summary className="faq-question-elegant">
                  <span>{faq.q}</span>
                  <span className="faq-icon-elegant">→</span>
                </summary>
                <div className="faq-answer-elegant">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-12 border-t border-pewter/5">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            <div>
              <div className="text-2xl font-light tracking-[0.4em] mb-6">
                3ARCH
              </div>
              <p className="text-mist text-sm leading-loose font-light">
                Architectural rigor.
                <br />
                Digital innovation.
                <br />
                Uncompromising precision.
              </p>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.4em] mb-6 text-bronze uppercase font-light">
                Navigation
              </h4>
              <div className="flex flex-col gap-3 text-sm font-light">
                <button
                  onClick={() => scrollToSection('entrance')}
                  className="text-left footer-link"
                >
                  The Entrance
                </button>
                <button
                  onClick={() => scrollToSection('arches')}
                  className="text-left footer-link"
                >
                  The Three Arches
                </button>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-left footer-link"
                >
                  Portfolio
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-left footer-link"
                >
                  Enquire
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.4em] mb-6 text-bronze uppercase font-light">
                Connect
              </h4>
              <div className="flex flex-col gap-3 text-sm font-light">
                <a href="mailto:studio@3arch.com" className="footer-link">
                  studio@3arch.com
                </a>
                <a href="tel:+1234567890" className="footer-link">
                  +1 (234) 567-890
                </a>
                <div className="flex gap-6 mt-4 text-xs tracking-wider">
                  <a href="#" className="footer-link">
                    Instagram
                  </a>
                  <a href="#" className="footer-link">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-pewter/5 pt-12 text-center text-xs text-mist font-light tracking-wider">
            <p>© 2026 3Arch Studios — Architecture as an art form</p>
          </div>
        </div>
      </footer>
    </main>

);
}
