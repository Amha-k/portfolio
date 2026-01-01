
import React from 'react';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <div className="aspect-square bg-slate-900/40 border border-white/5 rounded-[2rem] flex flex-col items-center justify-center p-4 sm:p-6 hover:bg-slate-800/40 hover:border-white/10 transition-all group">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-xl flex items-center justify-center text-blue-400 mb-4 sm:mb-6 group-hover:text-white group-hover:scale-110 transition-all">
        <span className="material-symbols-outlined text-2xl sm:text-3xl">
          {skill.icon}
        </span>
      </div>
      <div className="text-[10px] sm:text-xs font-black tracking-widest uppercase text-center group-hover:text-blue-400 transition-colors px-2">
        {skill.name}
      </div>
    </div>
  );
};

export default SkillCard;
