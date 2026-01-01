
import React, { useState } from 'react';
import { Project, Skill } from '../types';
import ProjectCard from './ProjectCard';
import SkillCard from './SkillCard';

interface WorkSectionProps {
  projects: Project[];
  skills: Skill[];
}

const WorkSection: React.FC<WorkSectionProps> = ({ projects, skills }) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'stack'>('projects');

  return (
    <section id="work" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 sm:gap-8">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter mb-4">
              Selected Work
            </h2>
            <div className="h-1.5 w-20 sm:w-24 bg-blue-500 rounded-full"></div>
          </div>
          
          <div className="bg-slate-900/80 border border-white/5 p-1 rounded-xl flex items-center w-full md:w-auto">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`flex-1 md:flex-none px-6 sm:px-8 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'projects' ? 'bg-white text-slate-950 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Projects
            </button>
            <button 
              onClick={() => setActiveTab('stack')}
              className={`flex-1 md:flex-none px-6 sm:px-8 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'stack' ? 'bg-white text-slate-950 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Tech Stack
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div id="skills" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map(skill => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkSection;
