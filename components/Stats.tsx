
import React from 'react';
import { Bio } from '../types';
import { Icons } from '../constants';

interface StatsProps {
  bio: Bio;
}

const Stats: React.FC<StatsProps> = ({ bio }) => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Icons.Projects />} 
          value={`${bio.projectsCompleted}+`} 
          label="PROJECTS COMPLETED" 
          description="Impactful digital products" 
        />
        <StatCard 
          icon={<Icons.Tech />} 
          value={`${bio.techStackCount}+`} 
          label="TECH STACK" 
          description="Modern frameworks & tools" 
        />
        <StatCard 
          icon={<Icons.Availability />} 
          value="100%" 
          label="AVAILABILITY" 
          description="Open for new challenges" 
        />
      </div>
    </section>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, value: string, label: string, description: string }> = ({ icon, value, label, description }) => (
  <div className="p-6 sm:p-8 bg-slate-900/40 border border-white/5 rounded-[1.5rem] sm:rounded-[2rem] hover:border-white/10 transition-all group">
    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 mb-6 sm:mb-8 group-hover:text-blue-400 transition-colors">
      {icon}
    </div>
    <div className="text-4xl sm:text-5xl font-black italic mb-2">{value}</div>
    <div className="text-[10px] sm:text-xs font-bold text-slate-500 tracking-widest uppercase mb-1">{label}</div>
    <p className="text-xs sm:text-sm text-slate-400">{description}</p>
  </div>
);

export default Stats;
