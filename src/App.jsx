// import React, { useEffect } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { TextPlugin } from 'gsap/TextPlugin';
// import Lenis from '@studio-freight/lenis';

// // Components
// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import Stats from './components/Stats';
// import About from './components/About';
// import Experience from './components/Experience';
// import Projects from './components/Projects';
// import Footer from './components/Footer';
// import Skills from './components/Skills';
// gsap.registerPlugin(ScrollTrigger, TextPlugin);

// function App() {
//   useEffect(() => {
//     // Smooth Scroll Init
//     const lenis = new Lenis({
//         duration: 1.2,
//         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
//     });
//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     // Global Scroll Reveal Animation
//     // Yeh pure App mein jahan bhi '.gs-reveal' class hai wahan kaam karega
//     gsap.utils.toArray('.gs-reveal').forEach((elem) => {
//       gsap.fromTo(elem, 
//         { y: 50, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1, ease: "power3.out",
//           scrollTrigger: { trigger: elem, start: "top 85%" }
//         }
//       );
//     });
//   }, []);

//   return (
//     <div className="antialiased selection:bg-accent selection:text-bg">
//       <Navbar />
      
//       {/* Background Grids & Orbs */}
//       <div className="bg-grid fixed inset-0 -z-10"></div>
//       <div className="glow-orb orb-1 fixed"></div>
//       <div className="glow-orb orb-2 fixed"></div>

//       <main className="px-6 md:px-12 lg:px-24">
//         <Hero />
//         <Stats />
//         <About />
//         <Experience />
//         <Skills />
//         <Projects />
//         <Footer />
//       </main>
//     </div>
//   );
// }

// export default App;


import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Works from './components/Works';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.fromTo(".hero-anim", 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.2 }
    );

    document.querySelectorAll(".gs-reveal").forEach((elem) => {
      gsap.fromTo(elem,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: elem, start: "top 85%" }
        }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <Experience />
        <Works />
      </main>
      <Footer />
    </>
  );
}

export default App;