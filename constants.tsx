
import React from 'react';
import { PortfolioData } from './types';

export const INITIAL_DATA: PortfolioData = {
  bio: {
    name: "Amha Kifle",
    role: "Backend Developer",
    shortBio: "Software Engineer dedicated to architecting clean, scalable, and high-performance digital ecosystems.",
    longBio: "I'm a backend developer focused on building reliable, scalable, and maintainable systems. I design APIs and services with an emphasis on data integrity, performance, and fault tolerance. I handle authentication, authorization, background jobs, queues, caching, and database optimization. I care about writing code that is easy to reason about, test, and extend, not just code that 'works'.",
    projectsCompleted: 8,
    techStackCount: 10
  },
  projects: [
    {
      
  id: "1",
  title: "PS CMS System",
  category: "Web",
  description: "A comprehensive content management system (CMS) tailored for managing pharmacy supply efficiently.",
  imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
  liveUrl: "https://pscms-system.vercel.app/",
  repoUrl: "https://github.com/Amha-k/pscms-system.git",
  techStack: ["Node.js", "Express.js", "MySQL"]
},
    {
      id: "2",
      title: "Chat App",
      category: "Web",
      description: "Chat application that enables real-time messaging and communication between users.",
      imageUrl: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
      liveUrl: "#",
      repoUrl: "https://github.com/Amha-k/chat-app.git",
      techStack: ["Node.js", "Express.js", "MongoDB", "Socket.io"]
    }
  ],
  skills: [
    { id: "1", name: "Node.js", icon: "terminal" },
    { id: "2", name: "Express.js", icon: "route" },
    { id: "3", name: "JavaScript", icon: "code" },
    { id: "4", name: "Python", icon: "integration_instructions" },
    { id: "5", name: "Web Scraping", icon: "travel_explore" },
    { id: "6", name: "PostgreSQL", icon: "database" },
    { id: "7", name: "MongoDB", icon: "storage" },
    { id: "8", name: "Unit Testing", icon: "science" },
    { id: "9", name: "GitHub Actions", icon: "sync" }
  ],
  contactInfo: {
    email: "amhakifle09@gmail.com",
    availability: "Currently available for high-impact roles and innovative freelance projects."
  },
  socials: [
    { platform: "GitHub", url: "https://github.com/Amha-k", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" }
  ]
};


export const Icons = {
  Projects: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Tech: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  Availability: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  External: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  Github: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  Linkedin: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  ),
  Mail: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Logo: () => (
    <svg className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center p-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
       <path d="M8 9l3 3-3 3m5 0h3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};
