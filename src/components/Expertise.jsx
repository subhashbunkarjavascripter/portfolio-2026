import React from 'react';
// Importing icons from react-icons
import { FiLayout, FiServer, FiCpu, FiDatabase, FiMonitor } from 'react-icons/fi';
import { 
  SiNextdotjs, SiTailwindcss, SiNodedotjs, SiMongodb, 
  SiKotlin, SiGithub, SiVercel, SiMysql, SiPostgresql 
} from 'react-icons/si';
import { TbApi, TbBrandFramerMotion } from 'react-icons/tb';
import { FaMicrophoneLines, FaLock, FaCheck } from 'react-icons/fa6';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FiLayout />,
      color: "text-purple-600",
      skills: [
        { name: "React.js & Next.js", icon: <SiNextdotjs />, desc: "SSR, SSG & Component-driven Architecture" },
        { name: "Animation Ecosystem", icon: <TbBrandFramerMotion />, desc: "GSAP, ScrollTrigger, Locomotive & Framer" },
        { name: "Modern Styling", icon: <SiTailwindcss />, desc: "Tailwind CSS, Bootstrap & Responsive UI" },
      ],
      tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "AJAX", "JSON"]
    },
    {
      title: "Backend & Auth",
      icon: <FiServer />,
      color: "text-cyan-600",
      skills: [
        { name: "Node.js & Express.js", icon: <SiNodedotjs />, desc: "Scalable REST APIs & Server-side Logic" },
        { name: "Authentication", icon: <FaLock />, desc: "JWT, Passport.js & Google OAuth (OAuth 2.0)" },
        { name: "Real-time Systems", icon: <TbApi />, desc: "Socket.IO for bi-directional communication" },
      ],
      tags: ["RESTful APIs", "API Integration", "Microservices"]
    },
    {
      title: "Database & Cloud",
      icon: <FiDatabase />,
      color: "text-emerald-600",
      skills: [
        { name: "NoSQL (MongoDB)", icon: <SiMongodb />, desc: "Schema design & Mongoose data modeling" },
        { name: "SQL (MySQL & PostgreSQL)", icon: <SiPostgresql />, desc: "Relational data modeling & complex queries" },
        { name: "DevOps & Payments", icon: <SiVercel />, desc: "Vercel, Render & Razorpay Integration" },
      ],
      tags: ["Postman API Testing", "Git/GitHub", "Webhooks", "Debugging"]
    },
    {
      title: "AI, Mobile & Desktop",
      icon: <FiMonitor />,
      color: "text-indigo-600",
      skills: [
        { name: "GenAI & LLMs", icon: <FiCpu />, desc: "ChatGPT API, Prompt Engineering & AI Architectures" },
        { name: "Voice & 3D Avatars", icon: <FaMicrophoneLines />, desc: "Voice Cloning & Interactive Virtual Models" },
        { name: "Mobile & Desktop Dev", icon: <FiMonitor />, desc: "Android (Kotlin) & Offline Desktop Software" },
      ],
      tags: ["Offline-First Apps", "Billing Software", "AI Voice Synthesis", "Netlify"]
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      {/* Yahan items-end ko items-start md:items-end se replace kiya hai */}
      <div className="mb-16 gs-reveal flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="liquid-pill px-4 py-1.5 text-xs font-bold text-slate-500 mb-4 inline-block shadow-sm tracking-widest uppercase">
            Arsenal
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-dark">
            Technical <br/>Capabilities.
          </h2>
        </div>
        <p className="text-slate-600 font-medium max-w-sm text-sm">
          Detailed expertise in modern frameworks, robust databases, and building cross-platform (Web, Mobile, Desktop) intelligent systems.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((cat, index) => (
          <div 
            key={index} 
            className="liquid-panel p-8 md:p-10 gs-reveal flex flex-col h-full group hover:bg-white/30 transition-all duration-500"
          >
            {/* Category Header */}
            <div className="flex items-center gap-5 mb-8">
              <div className={`w-14 h-14 liquid-pill flex items-center justify-center text-2xl ${cat.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                {cat.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{cat.title}</h3>
            </div>

            {/* Detailed Core Skills List */}
            <div className="flex flex-col gap-4 flex-1">
              {cat.skills.map((skill, sIdx) => (
                <div 
                  key={sIdx} 
                  className="liquid-inner p-4 pl-5 flex items-center gap-4 hover:bg-white/50 transition-all cursor-default group/skill"
                >
                  {/* Skill Icon */}
                  <div className="text-3xl text-slate-700 opacity-80 group-hover/skill:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  
                  {/* Skill Text */}
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm md:text-base">{skill.name}</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{skill.desc}</p>
                  </div>
                  
                  {/* Glassy Checkmark */}
                  <div className="w-8 h-8 rounded-full bg-white/50 border border-white/60 flex items-center justify-center text-emerald-500 text-sm shadow-sm shrink-0">
                    <FaCheck />
                  </div>
                </div>
              ))}
            </div>

            {/* Tags Cloud */}
            <div className="mt-6 pt-6 border-t border-white/40">
              <div className="flex flex-wrap gap-2">
                {cat.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="liquid-pill px-3 py-1.5 text-xs font-bold text-slate-600 bg-white/40 border border-white/60 shadow-sm hover:bg-white/80 transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;