
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WorkSection from './components/WorkSection';
import ContactForm from './components/ContactForm';
import { INITIAL_DATA, Icons } from './constants';
import { SocialLink } from './types';

const App: React.FC = () => {
  // Directly using INITIAL_DATA as there is no backend
  const data = INITIAL_DATA;

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'github': return <Icons.Github />;
      case 'linkedin': return <Icons.Linkedin />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <Navbar />
      <main>
        <Hero bio={data.bio} />
        <Stats bio={data.bio} />
        <WorkSection projects={data.projects} skills={data.skills} />
        <ContactForm contact={data.contactInfo} />
      </main>
      
      <footer className="py-16 sm:py-20 md:py-24 border-t border-white/5 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-12">
            <div className="flex flex-col items-center md:items-start gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <Icons.Logo />
                <span className="text-lg sm:text-xl font-black tracking-tighter uppercase italic">Amha.</span>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm max-w-xs text-center md:text-left leading-relaxed">
                Software Engineer specialized in high-performance backend architectures and scalable digital solutions.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 sm:gap-6">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">Social Networks</div>
              <div className="flex items-center gap-3 sm:gap-4">
                {data.socials.map((social: SocialLink) => (
                  <a 
                    key={social.platform} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900/50 border border-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-900 transition-all shadow-xl group"
                    title={social.platform}
                  >
                    <div className="group-hover:scale-110 transition-transform">
                      {getSocialIcon(social.platform)}
                    </div>
                  </a>
                ))}
                <a 
                  href={`mailto:${data.contactInfo.email}`}
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900/50 border border-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-900 transition-all shadow-xl group"
                  title="Direct Email"
                >
                  <div className="group-hover:scale-110 transition-transform">
                    <Icons.Mail />
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase">Availability</div>
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-full">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] sm:text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active for Projects</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12 sm:mt-16 md:mt-20 pt-6 sm:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
             <span className="text-[9px] sm:text-[10px] text-slate-700 uppercase tracking-[0.3em] text-center md:text-left">© 2025 Amha Kifle</span>
             <div className="flex gap-6 sm:gap-8">
                <a href="#work" className="text-[9px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors font-bold">Work</a>
                <a href="#contact" className="text-[9px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors font-bold">Contact</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
