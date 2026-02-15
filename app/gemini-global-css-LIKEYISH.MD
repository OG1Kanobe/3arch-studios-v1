@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
--background: #0d0d0d;
--foreground: #f2f2f2;
--bronze: #8c7356;
}

body {
background-color: var(--background);
color: var(--foreground);
font-family: 'Inter', sans-serif;
overflow-x: hidden;
-webkit-font-smoothing: antialiased;
}

/_ Luxury Grain Overlay _/
body::before {
content: '';
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-image: url('https://grainy-gradients.vercel.app/noise.svg');
opacity: 0.03;
pointer-events: none;
z-index: 50;
}

.font-serif {
font-family: 'Times New Roman', Times, serif;
}

/_ The $20k Arch Morph _/
.arch-card {
clip-path: inset(0% 0% 0% 0% round 12px);
transition: clip-path 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (min-width: 768px) {
.group:hover .arch-card {
clip-path: inset(0% 0% 0% 0% round 500px 500px 12px 12px);
}
}

html {
scroll-behavior: smooth;
}
::-webkit-scrollbar {
display: none;
}
