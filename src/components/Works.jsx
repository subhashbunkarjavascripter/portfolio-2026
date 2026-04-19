import React from 'react';
import { SiGithub } from 'react-icons/si'; 
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import dukanImg from '../assets/dukan-ai.jpg'; 
import hyntexImg from '../assets/hyntex-EasyBill.jpg'; 

const Works = () => {
  const projects = [
    { 
      title: "Dukaan.ai", 
      desc: "AI-driven voice/chat assistant for retail utilizing LLMs for sales insights.", 
      image: dukanImg, 
      link: "https://github.com/subhashbunkarjavascripter/dukan-ai", 
      linkType: "github", 
      tooltip: "View Source Code",
      extra: "" 
    },
    { 
      title: "Instagram Clone", 
      desc: "Full-stack real-time social platform with Socket.io and MERN stack.", 
      image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=800", 
      link: "https://github.com/subhashbunkarjavascripter/instagram-clone",
      linkType: "github",
      tooltip: "View Source Code",
      extra: "md:mt-24" 
    },
    { 
      title: "Hyntex Easy Bill", 
      desc: "Commercial Desktop Billing Software (GST). Built with robust License Key Authentication system.", 
      image: hyntexImg, 
      link: "https://drive.google.com/file/d/1VNmEpbkAp8KFqF0Tn_UJe22pMFZA0YPZ/view?usp=sharing", 
      linkType: "download", 
      tooltip: "Download .exe (License Required)",
      extra: "" 
    },
    { 
      title: "Spotify Clone (YT Integration)", 
      desc: "Real-time music player with YouTube API. Features background downloading and instant playback logic.", 
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=800", 
      link: "https://github.com/subhashbunkarjavascripter/spotify-colne",
      linkType: "github",
      tooltip: "View Source Code",
      extra: "md:mt-24" 
    }
  ];

  const renderIcon = (type) => {
    if (type === 'github') return <SiGithub className="text-xl" />;
    if (type === 'download') return <FiDownload className="text-2xl text-purple-600" />;
    return <FiExternalLink className="text-xl text-purple-600" />;
  };

  return (
    // ID "work" is explicitly set here so the Navbar link works perfectly
    <section id="work" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="mb-20 gs-reveal">
        <span className="liquid-pill px-4 py-1.5 text-xs font-bold text-slate-500 mb-4 inline-block shadow-sm tracking-widest uppercase">
          Portfolio
        </span>
        <h2 className="text-4xl md:text-6xl font-bold text-gradient-dark">
          Selected <br/>Works.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16">
        {projects.map((proj, idx) => (
          <div key={idx} className={`gs-reveal group hover-target ${proj.extra}`}>
            
            {/* Glass Frame for Image */}
            <div className="w-full aspect-[4/3] liquid-panel mb-6 p-3 flex items-center justify-center relative">
               
               {/* Smart Floating Button */}
               <a 
                 href={proj.link} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="absolute top-6 right-6 z-20 w-12 h-12 liquid-pill bg-white/80 flex items-center justify-center text-slate-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
                 title={proj.tooltip}
               >
                 {renderIcon(proj.linkType)}
               </a>

               {/* Image Container */}
               <div className="w-full h-full rounded-2xl overflow-hidden relative border border-white/40 shadow-inner">
                 
                 {/* UPDATE: Reversed Blur logic. Opacity 0 by default, opacity-100 on hover */}
                 <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 pointer-events-none"></div>
                 
                 <img 
                   src={proj.image} 
                   alt={proj.title} 
                   className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                 />
               </div>
            </div>

            {/* Project Details */}
            <div className="flex justify-between items-start px-2">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">{proj.title}</h3>
                  {proj.linkType === 'download' && (
                    <span className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold rounded-md tracking-wider uppercase shadow-sm">Protected App</span>
                  )}
                </div>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">{proj.desc}</p>
              </div>
              
              <div className="w-10 h-10 liquid-pill flex items-center justify-center text-slate-500 group-hover:text-white group-hover:bg-purple-500 group-hover:border-purple-400 transition-all duration-300 shadow-sm shrink-0 ml-4">
                 <i className="fa-solid fa-arrow-up-right transform group-hover:scale-110 transition-transform"></i>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Works;