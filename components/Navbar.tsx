
import React from 'react';
import { Icons } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icons.Logo />
          <span className="text-xl font-black tracking-tighter">AMHA.</span>
        </div>
        
        <div className="hidden md:block">
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Software Engineering</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
