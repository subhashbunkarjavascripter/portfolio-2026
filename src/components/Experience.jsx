import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-gradient-dark">Professional <br/>Journey.</h2>
        
        <div className="space-y-8">
          {/* Hyntex Technologies */}
          <div className="liquid-panel p-8 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gs-reveal hover-target group transition-all duration-500 hover:bg-white/30">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <span className="liquid-pill px-4 py-1.5 text-xs font-bold text-purple-600 mb-4 inline-block shadow-sm">Jan 2026 - Present</span>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">Hyntex Technologies</h3>
              <p className="text-slate-500 font-medium text-sm">MEAN Stack Developer</p>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-slate-600 text-sm leading-relaxed font-medium mb-3">
                Engineered <strong>Hyntex Easy Bill</strong> (Offline PC Billing Software) with GST support. Led full-featured E-commerce Kotlin app with Node.js backend.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Architected internal tools and integrated Razorpay for optimized secure transactions.
              </p>
            </div>
            {/* Hover Arrow Icon */}
            <div className="absolute right-6 top-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <div className="w-10 h-10 liquid-pill flex items-center justify-center shadow-sm">
                 <i className="fa-solid fa-arrow-up-right text-purple-600 text-lg"></i>
               </div>
            </div>
          </div>

          {/* VisionQ */}
          <div className="liquid-panel p-8 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gs-reveal hover-target group transition-all duration-500 hover:bg-white/30">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <span className="liquid-pill px-4 py-1.5 text-xs font-bold text-cyan-600 mb-4 inline-block shadow-sm">Dec 2024 - Dec 2025</span>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">VisionQ Technology</h3>
              <p className="text-slate-500 font-medium text-sm">MEAN Stack Developer</p>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-slate-600 text-sm leading-relaxed font-medium mb-3">
                Developed cutting-edge <strong>Voice Cloning</strong> and <strong>3D Avatar</strong> modules. Contributed to real-time Android e-commerce applications.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Implemented secure OAuth 2.0 and Passport.js authentication flows.
              </p>
            </div>
            {/* Hover Arrow Icon */}
            <div className="absolute right-6 top-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <div className="w-10 h-10 liquid-pill flex items-center justify-center shadow-sm">
                 <i className="fa-solid fa-arrow-up-right text-cyan-600 text-lg"></i>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;