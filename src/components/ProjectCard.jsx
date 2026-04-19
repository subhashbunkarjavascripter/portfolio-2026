import React from 'react';

const ProjectCard = ({ title, description, tags, img, accentColor, link }) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden bg-[#151E32] border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]">
      {/* Image Section */}
      <div className="relative h-[280px] overflow-hidden">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151E32] via-transparent to-transparent opacity-60"></div>
        <div className={`absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold border border-white/10 ${accentColor}`}>
          {tags[0]}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8">
        <h3 className="text-2xl font-bold font-display mb-3 text-white group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {description}
        </p>
        
        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] uppercase tracking-wider px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition-colors group/link"
        >
          View Project 
          <span className="transform transition-transform group-hover/link:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;