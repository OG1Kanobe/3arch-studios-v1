@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@300;400;500&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
--obsidian: #0d0d0d;
--pewter: #a6a6a6;
--limestone: #f2f2f2;
--bronze: #8c7356;
--mist: #d4d4d4;
}

- {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  }

html {
scroll-behavior: smooth;
overflow-x: hidden;
}

body {
font-family: 'Crimson Text', serif;
background: var(--obsidian);
color: var(--limestone);
overflow-x: hidden;
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
}

h1,
h2,
h3,
h4,
h5,
h6 {
font-family: 'Cormorant', serif;
font-weight: 300;
}

/_ Custom Color Classes _/
.bg-obsidian {
background-color: var(--obsidian);
}
.bg-pewter {
background-color: var(--pewter);
}
.bg-limestone {
background-color: var(--limestone);
}
.bg-bronze {
background-color: var(--bronze);
}
.text-obsidian {
color: var(--obsidian);
}
.text-pewter {
color: var(--pewter);
}
.text-limestone {
color: var(--limestone);
}
.text-bronze {
color: var(--bronze);
}
.text-mist {
color: var(--mist);
}

/_ Ultra-Minimal Navigation _/
.nav-logo {
color: var(--limestone);
transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-logo:hover {
letter-spacing: 0.6em;
color: var(--bronze);
}

.nav-dot {
width: 8px;
height: 8px;
border-radius: 50%;
background: var(--pewter);
border: 1px solid transparent;
transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
cursor: pointer;
margin: 0 8px;
}

.nav-dot:hover {
background: var(--bronze);
transform: scale(1.5);
box-shadow: 0 0 20px rgba(140, 115, 86, 0.4);
}

/_ Hero Section _/
.hero-content h1 {
animation: heroFadeIn 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
opacity: 0;
}

.hero-content p {
animation: heroFadeIn 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
opacity: 0;
}

.hero-content button {
animation: heroFadeIn 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
opacity: 0;
}

@keyframes heroFadeIn {
from {
opacity: 0;
transform: translateY(60px);
filter: blur(10px);
}
to {
opacity: 1;
transform: translateY(0);
filter: blur(0);
}
}

/_ Scroll Indicator _/
.scroll-indicator {
width: 1px;
height: 60px;
background: linear-gradient(180deg, transparent, var(--bronze), transparent);
animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {
0%,
100% {
opacity: 0.3;
transform: scaleY(0.8);
}
50% {
opacity: 1;
transform: scaleY(1);
}
}

/_ CTA Button - Hero _/
.cta-button-hero {
padding: 20px 60px;
background: transparent;
border: 1px solid var(--bronze);
color: var(--bronze);
font-family: 'Cormorant', serif;
font-size: 11px;
letter-spacing: 0.4em;
cursor: pointer;
position: relative;
overflow: hidden;
transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
backdrop-filter: blur(10px);
}

.cta-button-hero::before {
content: '';
position: absolute;
top: 50%;
left: 50%;
width: 0;
height: 0;
border-radius: 50%;
background: var(--bronze);
transform: translate(-50%, -50%);
transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1),
height 0.8s cubic-bezier(0.16, 1, 0.3, 1);
z-index: -1;
}

.cta-button-hero:hover {
color: var(--obsidian);
letter-spacing: 0.5em;
border-color: var(--bronze);
}

.cta-button-hero:hover::before {
width: 400px;
height: 400px;
}

/_ Quote Reveal with Ornaments _/
.quote-reveal {
opacity: 0;
transform: translateY(100px);
transition: all 2s cubic-bezier(0.16, 1, 0.3, 1);
}

.quote-reveal.revealed {
opacity: 1;
transform: translateY(0);
}

.quote-ornament {
width: 100px;
height: 1px;
background: linear-gradient(90deg, transparent, var(--bronze), transparent);
margin: 0 auto;
position: relative;
}

.quote-ornament::before,
.quote-ornament::after {
content: '';
position: absolute;
width: 4px;
height: 4px;
background: var(--bronze);
border-radius: 50%;
top: 50%;
transform: translateY(-50%);
}

.quote-ornament::before {
left: 0;
}

.quote-ornament::after {
right: 0;
}

.quote-reveal.revealed .quote-ornament {
animation: ornamentExpand 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards;
}

@keyframes ornamentExpand {
from {
width: 100px;
}
to {
width: 200px;
}
}

/_ Sticky Sections _/
.sticky-section {
position: relative;
z-index: 1;
}

/_ Three Interactive Arches _/
.arches-interactive {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
gap: 60px;
margin-top: 60px;
}

.arch-interactive {
position: relative;
cursor: pointer;
transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
padding: 40px 32px;
border: 1px solid var(--pewter);
border-radius: 4px;
background: linear-gradient(
180deg,
rgba(166, 166, 166, 0.01) 0%,
transparent 100%
);
}

.arch-interactive:hover,
.arch-interactive.active {
border-color: var(--bronze);
transform: translateY(-12px);
background: linear-gradient(
180deg,
rgba(140, 115, 86, 0.03) 0%,
transparent 100%
);
box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.arch-svg-interactive {
width: 100%;
height: 200px;
margin-bottom: 32px;
opacity: 0.3;
transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.arch-interactive:hover .arch-svg-interactive,
.arch-interactive.active .arch-svg-interactive {
opacity: 1;
transform: scale(1.05);
}

.arch-path-interactive {
stroke-dasharray: 1000;
stroke-dashoffset: 1000;
transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.arch-interactive:hover .arch-path-interactive,
.arch-interactive.active .arch-path-interactive {
stroke-dashoffset: 0;
stroke-width: 2;
}

.arch-info {
text-align: center;
}

.arch-number-roman {
font-family: 'Cormorant', serif;
font-size: 80px;
font-weight: 300;
color: var(--pewter);
opacity: 0.15;
line-height: 1;
margin-bottom: 20px;
transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.arch-interactive:hover .arch-number-roman,
.arch-interactive.active .arch-number-roman {
opacity: 0.3;
color: var(--bronze);
transform: scale(1.1);
}

.arch-title-interactive {
font-size: 32px;
font-weight: 400;
margin-bottom: 8px;
color: var(--limestone);
transition: color 0.6s ease;
}

.arch-interactive:hover .arch-title-interactive,
.arch-interactive.active .arch-title-interactive {
color: var(--bronze);
}

.arch-subtitle {
font-size: 11px;
letter-spacing: 0.3em;
color: var(--pewter);
text-transform: uppercase;
margin-bottom: 24px;
}

.arch-description {
font-size: 15px;
color: var(--mist);
line-height: 1.8;
font-weight: 400;
}

/_ Portfolio Grid - Square to Arch Transformation _/
.portfolio-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
gap: 48px;
max-width: 1400px;
margin: 0 auto;
}

.portfolio-card {
position: relative;
}

.portfolio-image-container {
position: relative;
width: 100%;
aspect-ratio: 1;
overflow: hidden;
border-radius: 12px;
transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
cursor: pointer;
}

.portfolio-image-container.hovered {
border-radius: 12px 12px 0 0;
border-top-left-radius: 50%;
border-top-right-radius: 50%;
transform: translateY(-8px);
box-shadow: 0 40px 80px rgba(0, 0, 0, 0.6);
}

.portfolio-image-square {
width: 100%;
height: 100%;
object-fit: cover;
transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
filter: grayscale(0.3);
}

.portfolio-image-container.hovered .portfolio-image-square {
transform: scale(1.1);
filter: grayscale(0);
}

.portfolio-info {
position: absolute;
bottom: 0;
left: 0;
right: 0;
padding: 40px 32px;
background: linear-gradient(
180deg,
transparent 0%,
rgba(13, 13, 13, 0.95) 40%
);
transform: translateY(100%);
transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.portfolio-image-container.hovered .portfolio-info {
transform: translateY(0);
}

/_ Testimonial Ornament _/
.testimonial-ornament {
width: 60px;
height: 60px;
margin: 0 auto;
position: relative;
}

.testimonial-ornament::before,
.testimonial-ornament::after {
content: '';
position: absolute;
width: 100%;
height: 1px;
background: linear-gradient(90deg, transparent, var(--bronze), transparent);
top: 50%;
left: 0;
}

.testimonial-ornament::after {
transform: rotate(90deg);
}

/_ CTA Section - Minimal _/
.inquiry-form-elegant {
max-width: 700px;
margin: 0 auto;
}

.inquiry-input-elegant {
width: 100%;
background: transparent;
border: none;
border-bottom: 1px solid var(--pewter);
padding: 32px 0;
font-size: 28px;
color: var(--limestone);
font-family: 'Cormorant', serif;
font-weight: 300;
text-align: center;
transition: all 0.6s ease;
letter-spacing: 0.02em;
}

.inquiry-input-elegant::placeholder {
color: var(--pewter);
opacity: 0.5;
}

.inquiry-input-elegant:focus {
outline: none;
border-bottom-color: var(--bronze);
border-bottom-width: 2px;
letter-spacing: 0.03em;
}

.cta-button-minimal {
padding: 18px 50px;
background: transparent;
border: 1px solid var(--pewter);
color: var(--limestone);
font-family: 'Cormorant', serif;
font-size: 10px;
letter-spacing: 0.4em;
cursor: pointer;
transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.cta-button-minimal:hover {
border-color: var(--bronze);
color: var(--bronze);
letter-spacing: 0.5em;
transform: scale(1.05);
}

.contact-link {
transition: all 0.4s ease;
position: relative;
}

.contact-link::after {
content: '';
position: absolute;
bottom: -4px;
left: 0;
width: 0;
height: 1px;
background: var(--bronze);
transition: width 0.4s ease;
}

.contact-link:hover {
color: var(--bronze);
}

.contact-link:hover::after {
width: 100%;
}

/_ FAQ Section - Elegant _/
.faq-list-elegant {
display: flex;
flex-direction: column;
gap: 0;
}

.faq-item-elegant {
border-bottom: 1px solid var(--pewter);
padding: 40px 0;
transition: all 0.5s ease;
}

.faq-item-elegant:hover {
border-bottom-color: var(--bronze);
}

.faq-question-elegant {
display: flex;
justify-content: space-between;
align-items: center;
cursor: pointer;
font-size: 24px;
font-weight: 400;
color: var(--limestone);
list-style: none;
user-select: none;
font-family: 'Cormorant', serif;
gap: 40px;
transition: color 0.4s ease;
}

.faq-question-elegant::-webkit-details-marker {
display: none;
}

.faq-item-elegant:hover .faq-question-elegant {
color: var(--bronze);
}

.faq-icon-elegant {
font-size: 28px;
color: var(--bronze);
transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
font-weight: 300;
flex-shrink: 0;
}

.faq-item-elegant[open] .faq-icon-elegant {
transform: rotate(90deg);
}

.faq-answer-elegant {
margin-top: 28px;
padding-left: 0;
font-size: 17px;
line-height: 1.9;
color: var(--mist);
animation: answerFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
font-weight: 400;
}

@keyframes answerFadeIn {
from {
opacity: 0;
transform: translateY(-20px);
}
to {
opacity: 1;
transform: translateY(0);
}
}

/_ Footer _/
.footer-link {
transition: all 0.4s ease;
position: relative;
display: inline-block;
}

.footer-link::after {
content: '';
position: absolute;
bottom: -2px;
left: 0;
width: 0;
height: 1px;
background: var(--bronze);
transition: width 0.4s ease;
}

.footer-link:hover {
color: var(--bronze);
}

.footer-link:hover::after {
width: 100%;
}

/_ Responsive Design _/
@media (max-width: 1024px) {
.arches-interactive {
grid-template-columns: 1fr;
gap: 40px;
}

.portfolio-grid {
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 32px;
}
}

@media (max-width: 768px) {
.arch-number-roman {
font-size: 60px;
}

.arch-title-interactive {
font-size: 26px;
}

.arch-description {
font-size: 14px;
}

.portfolio-grid {
grid-template-columns: 1fr;
}

.inquiry-input-elegant {
font-size: 22px;
}

.faq-question-elegant {
font-size: 20px;
}

.faq-answer-elegant {
font-size: 15px;
}
}

/_ Selection Styling _/
::selection {
background: var(--bronze);
color: var(--obsidian);
}

::-moz-selection {
background: var(--bronze);
color: var(--obsidian);
}

/_ Custom Scrollbar - Minimal _/
::-webkit-scrollbar {
width: 6px;
height: 6px;
}

::-webkit-scrollbar-track {
background: var(--obsidian);
}

::-webkit-scrollbar-thumb {
background: var(--pewter);
border-radius: 3px;
transition: background 0.3s ease;
}

::-webkit-scrollbar-thumb:hover {
background: var(--bronze);
}

/_ Accessibility _/
\*:focus-visible {
outline: 1px solid var(--bronze);
outline-offset: 6px;
}

/_ Smooth Animations _/
@media (prefers-reduced-motion: no-preference) {
html {
scroll-behavior: smooth;
}
}

@media (prefers-reduced-motion: reduce) {
_,
_::before,
\*::after {
animation-duration: 0.01ms !important;
animation-iteration-count: 1 !important;
transition-duration: 0.01ms !important;
}
}
