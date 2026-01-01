import React from 'react';
import { Project } from '../types';
import { Icons } from '../constants';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-slate-900/30 border border-white/5 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col h-full hover:border-white/10 transition-all">
      
      {/* Image container with responsive 16:9 ratio */}
      <div className="relative w-full pb-[56.25%] overflow-hidden bg-slate-800/50">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Live link icon */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex gap-2">
          <a 
            href={project.liveUrl} 
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-slate-950 rounded-xl sm:rounded-2xl flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all delay-75 shadow-xl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icons.External />
          </a>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 sm:p-8 md:p-10 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <h3 className="text-xl sm:text-2xl font-bold leading-tight">{project.title}</h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 mb-2 font-medium uppercase tracking-widest opacity-60">
          {project.category}
        </p>

        <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-8 leading-relaxed flex-grow">
          {project.description}
        </p>
        
        {/* Tech stack */}
        <div className="space-y-4 sm:space-y-6">
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 sm:mb-3">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map(tech => (
                <span key={tech} className="px-2 sm:px-3 py-1 bg-slate-800/50 border border-white/5 rounded-full text-[10px] sm:text-xs font-medium text-slate-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href={project.liveUrl} className="btn-primary py-2.5 px-4 sm:px-6 flex items-center justify-center gap-2 text-xs sm:text-sm">
              <Icons.External /> Live
            </a>
            <a href={project.repoUrl} className="btn-secondary py-2.5 px-4 sm:px-6 flex items-center justify-center gap-2 text-xs sm:text-sm">
              <Icons.Github /> Repo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
