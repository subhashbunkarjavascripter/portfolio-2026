import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="py-32 px-6 md:px-12 relative z-10 border-t border-white/40">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 lg:gap-8">
        
        {/* Left Side: Big Text & Buttons */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-8 text-gradient-dark gs-reveal">
            LET'S<br/>TALK.
          </h2>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="mailto:subhashbunkar300@gmail.com" 
              className="liquid-pill px-6 py-2 text-xs font-bold text-slate-700 hover:text-purple-600 transition-colors cursor-pointer"
            >
              Email
            </a>
            <a 
              href="https://github.com/subhashbunkarjavascripter" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="liquid-pill px-6 py-2 text-xs font-bold text-slate-700 hover:text-purple-600 transition-colors cursor-pointer"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/subhash-bunkar-1a2654254/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="liquid-pill px-6 py-2 text-xs font-bold text-slate-700 hover:text-purple-600 transition-colors cursor-pointer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side: Detailed Contact Panel */}
        <div className="w-full lg:w-auto text-left lg:text-right liquid-panel p-6 md:p-10 shadow-xl">
          <div className="space-y-6 mb-10">
            
            {/* Phone */}
            <div>
              <p className="text-slate-500 text-[10px] md:text-xs tracking-widest font-bold uppercase mb-1">Phone</p>
              <p className="text-slate-800 text-lg md:text-xl font-bold">+91 9685293189</p>
            </div>

            {/* Email */}
            <div>
              <p className="text-slate-500 text-[10px] md:text-xs tracking-widest font-bold uppercase mb-1">Email</p>
              <a 
                href="mailto:subhashbunkar300@gmail.com" 
                className="text-slate-700 text-sm md:text-base font-medium hover:text-purple-600 transition-colors break-all"
              >
                subhashbunkar300@gmail.com
              </a>
            </div>

            {/* LinkedIn */}
            <div>
              <p className="text-slate-500 text-[10px] md:text-xs tracking-widest font-bold uppercase mb-1">LinkedIn</p>
              <a 
                href="https://www.linkedin.com/in/subhash-bunkar-1a2654254/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-700 text-sm md:text-base font-medium hover:text-purple-600 transition-colors break-all"
              >
                linkedin.com/in/subhash-bunkar-1a2654254
              </a>
            </div>

            {/* Location */}
            <div>
              <p className="text-slate-500 text-[10px] md:text-xs tracking-widest font-bold uppercase mb-1">Location</p>
              <p className="text-slate-700 text-sm md:text-base font-medium">Bhopal, MP, India</p>
            </div>

          </div>
          
          {/* Copyright */}
          <div className="pt-6 border-t border-white/40">
            <p className="text-slate-500 text-[10px] md:text-xs tracking-widest font-bold uppercase">
              &copy; 2026 SUBHASH BUNKAR.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;