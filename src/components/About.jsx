import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 border-t border-white/5">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="gs-reveal">
          <h2 className="text-3xl md:text-5xl font-display font-medium leading-snug mb-8">
            I create <span className="italic text-gray-400">scalable</span> ecosystems and functional applications.
          </h2>
          <p className="text-gray-400 leading-relaxed text-lg mb-8">
            As a software developer at Hyntex Technologies, I oversee full-cycle development, combining robust backend with pixel-perfect UI.
          </p>
          <a href="mailto:subhashbunkar300@gmail.com" className="inline-flex items-center gap-3 font-semibold hover:text-accent transition-colors">
            Get in touch <i className="fas fa-arrow-right"></i>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 gs-reveal">
          <div className="aspect-square rounded-3xl bg-surface border border-white/10 flex flex-col justify-center items-center p-6 text-center shadow-lg">
            <i className="fas fa-brain text-4xl text-accent mb-4"></i>
            <h3 className="font-display font-bold text-lg">GenAI</h3>
          </div>
          <div className="aspect-square rounded-3xl bg-surface border border-white/10 flex flex-col justify-center items-center p-6 text-center transform translate-y-8 shadow-lg">
            <i className="fas fa-layer-group text-4xl text-purple-400 mb-4"></i>
            <h3 className="font-display font-bold text-lg">MERN</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;