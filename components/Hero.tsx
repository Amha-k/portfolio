
import React from 'react';
import { Bio } from '../types';
import { Icons, INITIAL_DATA } from '../constants';
import profileImage from '../asset/profile.JPG';

interface HeroProps {
  bio: Bio;
}

const Hero: React.FC<HeroProps> = ({ bio }) => {
  return (
    <section className="pt-40 pb-20 px-6 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-500/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="relative inline-block mb-10 group">
          <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <img 
            src={profileImage}
            alt={bio.name} 
            className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-slate-900 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 cursor-crosshair"
          />
        </div>
        
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">{bio.name}</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed text-base sm:text-lg font-medium px-4">
          {bio.longBio}
        </p>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter leading-none mb-4 uppercase px-4">
            Building<br/>
            <span className="text-gradient">Software.</span>
          </h1>
          <p className="text-slate-500 font-bold max-w-lg mx-auto uppercase tracking-[0.2em] text-[10px] opacity-60 px-4">
            {bio.shortBio}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
          <a 
            href="#work" 
            className="btn-primary w-full sm:w-auto text-center flex items-center justify-center min-w-[200px]"
          >
            EXPLORE WORK
          </a>
          <a 
            href="#contact" 
            className="btn-secondary w-full sm:w-auto text-center flex items-center justify-center min-w-[200px]"
          >
            LET'S TALK
          </a>
        </div>

        {/* High Visibility Social Links */}
        <div className="flex items-center justify-center gap-10 mt-20 py-8 border-y border-white/5 max-w-md mx-auto">
          <a href="https://github.com/Amha-k" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white hover:scale-125 transition-all duration-300" title="GitHub">
            <Icons.Github />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white hover:scale-125 transition-all duration-300" title="LinkedIn">
            <Icons.Linkedin />
          </a>
          <a href={`mailto:${INITIAL_DATA.contactInfo.email}`} className="text-slate-500 hover:text-white hover:scale-125 transition-all duration-300" title="Email Me">
            <Icons.Mail />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
