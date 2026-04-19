import React from 'react';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto w-full">
        <p className="hero-anim text-slate-500 tracking-[0.2em] text-sm uppercase font-bold mb-2">Software Engineer</p>
        
        <h1 className="font-display font-bold text-[13vw] md:text-[8vw] leading-[0.9] tracking-tighter uppercase">
          <div className="overflow-hidden"><span className="hero-anim inline-block text-gradient-dark">Subhash</span></div>
          <div className="overflow-hidden"><span className="hero-anim inline-block text-gradient-dark">Bunkar.</span></div>
        </h1>
        
        <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
          <p className="hero-anim text-slate-600 text-lg md:text-xl font-medium leading-relaxed max-w-xl">
            Architecting high-performance digital ecosystems. Specializing in <span className="text-slate-900 font-bold">MERN Stack, GenAI</span>, and scalable software.
          </p>
          
          {/* Yahan 'self-end' aur 'shrink-0' add kiya gaya hai */}
          <a href="#contact" className="hero-anim self-end shrink-0 liquid-btn-purple w-24 h-24 md:w-28 md:h-28 flex items-center justify-center shadow-xl hover-target transition-transform hover:scale-105">
            <span className="text-xs md:text-sm uppercase tracking-widest font-bold">Hire Me</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;