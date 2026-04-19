import React from 'react';

const Marquee = () => {
  return (
    <div className="marquee-wrapper relative z-10 border-y border-white/50 bg-white/20 backdrop-blur-sm shadow-inner py-6 my-12">
      <div className="marquee-content flex items-center">
        {/* CSS me -webkit-text-stroke diya hai taki text hollow dikhe */}
        <span className="text-slate-800/20 font-bold">React.js</span> 
        <span className="text-slate-800/20 font-bold">Node.js</span> 
        <span className="text-slate-800/20 font-bold">Kotlin</span> 
        <span className="text-slate-800/20 font-bold">GenAI</span> 
        <span className="text-slate-800/20 font-bold">LLMs</span> 
        <span className="text-slate-800/20 font-bold">MongoDB</span> 
        <span className="text-slate-800/20 font-bold">Next.js</span>
        {/* Duplicate for infinite effect */}
        <span className="text-slate-800/20 font-bold">React.js</span> 
        <span className="text-slate-800/20 font-bold">Node.js</span> 
        <span className="text-slate-800/20 font-bold">Kotlin</span> 
        <span className="text-slate-800/20 font-bold">GenAI</span> 
        <span className="text-slate-800/20 font-bold">LLMs</span> 
        <span className="text-slate-800/20 font-bold">MongoDB</span> 
        <span className="text-slate-800/20 font-bold">Next.js</span>
      </div>
    </div>
  );
};

export default Marquee;