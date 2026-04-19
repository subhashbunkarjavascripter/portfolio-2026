import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const sectionRef = useRef(null);
  
  const projectData = [
    {
      title: "Dukaan.ai",
      description: "Designed an AI-driven voice/chat assistant tailored for small retail shop owners, utilizing LLMs to provide deep sales insights.",
      tags: ["GenAI", "LLMs", "React.js"],
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800",
      accentColor: "text-accent",
      link: "#"
    },
    {
      title: "Hyntex Easy Bill",
      description: "Engineered a robust Offline PC Billing Software supporting complete GST/Non-GST workflows with local data management.",
      tags: ["Desktop App", "Electron", "Local DB"],
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
      accentColor: "text-purple-400",
      link: "#"
    },
    {
      title: "Instagram Clone",
      description: "Real-time social media platform with post-sharing and instant messaging powered by Socket.io.",
      tags: ["MERN", "Socket.io", "MongoDB"],
      img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800",
      accentColor: "text-pink-400",
      link: "https://github.com/Subhash-Bunkar"
    },
    {
      title: "E-commerce Ecosystem",
      description: "Full-featured e-commerce platform with Kotlin mobile frontend and Razorpay integration.",
      tags: ["Kotlin", "Node.js", "Razorpay"],
      img: "https://images.unsplash.com/photo-1512920926842-975d6e4ea39e?q=80&w=800",
      accentColor: "text-green-400",
      link: "#"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for cards
      gsap.from(".project-anim-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-32 border-t border-white/5">
      <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="gs-reveal">
          <span className="text-sm font-semibold tracking-widest uppercase text-gray-400 block mb-4">Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold">Featured Work.</h2>
        </div>
        <p className="text-gray-400 max-w-sm text-sm gs-reveal">
          Real-world applications blending GenAI, complex billing architectures, and social ecosystems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectData.map((project, index) => (
          <div key={index} className="project-anim-card">
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;