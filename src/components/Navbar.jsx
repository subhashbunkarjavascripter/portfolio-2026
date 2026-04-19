import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll function
  const scrollToSection = (e, sectionId) => {
    e.preventDefault(); 
    setIsOpen(false); // Mobile menu band karne ke liye
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.warn(`Section with id "${sectionId}" not found on this page.`);
    }
  };

  return (
    <nav className="fixed w-full z-50 top-0 px-6 md:px-12 py-4 bg-white/10 backdrop-blur-md border-b border-white/40 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Logo (Clicks to scroll top) */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsOpen(false); }}
          className="font-display font-bold text-2xl tracking-widest text-slate-800 hover:text-purple-600 transition-colors cursor-pointer"
        >
          SB.
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 lg:gap-8 text-sm font-bold tracking-wide">
          <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} className="liquid-pill px-5 py-2 hover-target text-slate-700 hover:text-purple-600 transition-colors shadow-sm cursor-pointer">Skills</a>
          
          <a href="#experience" onClick={(e) => scrollToSection(e, 'experience')} className="liquid-pill px-5 py-2 hover-target text-slate-700 hover:text-purple-600 transition-colors shadow-sm cursor-pointer">Experience</a>
          
          <a href="#work" onClick={(e) => scrollToSection(e, 'work')} className="liquid-pill px-5 py-2 hover-target text-slate-700 hover:text-purple-600 transition-colors shadow-sm cursor-pointer">Work</a>
          
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="liquid-btn-purple px-5 py-2 hover-target text-white transition-colors shadow-md cursor-pointer">Contact</a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden w-10 h-10 liquid-pill flex items-center justify-center text-slate-800 text-xl hover:text-purple-600 transition-colors shadow-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-[100%] left-0 w-full p-4 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
        }`}
      >
        <div className="liquid-panel flex flex-col gap-6 p-8 text-center shadow-2xl">
          <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} className="text-xl font-bold text-slate-700 hover:text-purple-600 transition-colors">Skills</a>
          
          <a href="#experience" onClick={(e) => scrollToSection(e, 'experience')} className="text-xl font-bold text-slate-700 hover:text-purple-600 transition-colors">Experience</a>
          
          <a href="#work" onClick={(e) => scrollToSection(e, 'work')} className="text-xl font-bold text-slate-700 hover:text-purple-600 transition-colors">Work</a>
          
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-xl font-bold text-purple-600 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;