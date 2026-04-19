import React from 'react';
// Importing specific icons from react-icons
import { FiLayout, FiServer, FiCpu, FiDatabase } from 'react-icons/fi';
import { SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb, SiKotlin, SiGithub } from 'react-icons/si';
import { TbApi, TbBrandFramerMotion } from 'react-icons/tb';
import { FaMicrophoneLines, FaUserAstronaut, FaCheck } from 'react-icons/fa6';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Architecture",
      icon: <FiLayout />,
      color: "text-purple-600",
      skills: [
        { name: "React.js & Next.js", icon: <SiNextdotjs />, desc: "SSR, SSG & Component-driven UIs" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, desc: "Utility-first responsive design" },
        { name: "GSAP & Motion", icon: <TbBrandFramerMotion />, desc: "Fluid, high-performance animations" },
      ]
    },
    {
      title: "Backend & APIs",
      icon: <FiServer />,
      color: "text-cyan-600",
      skills: [
        { name: "Node.js & Express", icon: <SiNodedotjs />, desc: "Scalable RESTful architectures" },
        { name: "Socket.io", icon: <TbApi />, desc: "Real-time bi-directional communication" },
        { name: "Payment Integration", icon: <SiExpress />, desc: "Secure Razorpay & Stripe flows" },
      ]
    },
    {
      title: "AI & Advanced Tech",
      icon: <FiCpu />,
      color: "text-indigo-600",
      skills: [
        { name: "GenAI & LLMs", icon: <FiCpu />, desc: "Prompt engineering & AI integrations" },
        { name: "Voice Cloning", icon: <FaMicrophoneLines />, desc: "Custom AI voice synthesis models" },
        { name: "3D Avatars", icon: <FaUserAstronaut />, desc: "Interactive virtual representations" },
      ]
    },
    {
      title: "Database & Mobile",
      icon: <FiDatabase />,
      color: "text-emerald-600",
      skills: [
        { name: "Android (Kotlin)", icon: <SiKotlin />, desc: "Native robust mobile applications" },
        { name: "MongoDB & SQL", icon: <SiMongodb />, desc: "NoSQL & relational data modeling" },
        { name: "Version Control", icon: <SiGithub />, desc: "Git, GitHub & CI/CD pipelines" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="mb-16 gs-reveal flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="liquid-pill px-4 py-1.5 text-xs font-bold text-slate-500 mb-4 inline-block shadow-sm tracking-widest uppercase">
            Arsenal
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-dark">
            Technical <br/>Capabilities.
          </h2>
        </div>
        <p className="text-slate-600 font-medium max-w-sm text-sm">
          A detailed look at the tools, languages, and frameworks I use to build scalable digital ecosystems.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((cat, index) => (
          <div 
            key={index} 
            className="liquid-panel p-8 md:p-10 gs-reveal flex flex-col h-full group"
          >
            {/* Category Header */}
            <div className="flex items-center gap-5 mb-8">
              <div className={`w-14 h-14 liquid-pill flex items-center justify-center text-2xl ${cat.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                {cat.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{cat.title}</h3>
            </div>

            {/* Detailed Skills List */}
            <div className="flex flex-col gap-4 flex-1">
              {cat.skills.map((skill, sIdx) => (
                <div 
                  key={sIdx} 
                  className="liquid-inner p-4 pl-5 flex items-center gap-4 hover:bg-white/40 transition-colors cursor-default"
                >
                  {/* Skill Icon */}
                  <div className="text-3xl text-slate-700 opacity-80">
                    {skill.icon}
                  </div>
                  
                  {/* Skill Text */}
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm md:text-base">{skill.name}</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{skill.desc}</p>
                  </div>
                  
                  {/* Glassy Checkmark */}
                  <div className="w-8 h-8 rounded-full bg-white/50 border border-white/60 flex items-center justify-center text-emerald-500 text-sm shadow-sm">
                    <FaCheck />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;