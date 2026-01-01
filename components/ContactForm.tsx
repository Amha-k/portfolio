
import React from 'react';
import { ContactInfo } from '../types';
import { Icons } from '../constants';

interface ContactFormProps {
  contact: ContactInfo;
}

const ContactForm: React.FC<ContactFormProps> = ({ contact }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message feature would be implemented here!");
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none mb-2">
            Have a Vision?<br/>
            <span className="text-gradient">Let's Build It.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-medium">
            {contact.availability}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
          <div className="bg-slate-900/40 border border-white/5 p-6 sm:p-8 md:p-12 rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-500/10 text-blue-400 rounded-xl sm:rounded-2xl flex items-center justify-center border border-blue-500/20 flex-shrink-0">
              <Icons.Mail />
            </div>
            <div className="text-center sm:text-left">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Inquiries</div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold break-all">{contact.email}</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-2 sm:space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Your Identity</label>
                <input 
                  type="text" 
                  placeholder="Name / Company" 
                  className="w-full bg-slate-900/60 border border-white/5 rounded-xl px-4 sm:px-6 py-3 sm:py-4 outline-none focus:border-blue-500/50 focus:bg-slate-900 transition-all text-sm sm:text-base"
                  required
                />
              </div>
              <div className="space-y-2 sm:space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Secure Link</label>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-slate-900/60 border border-white/5 rounded-xl px-4 sm:px-6 py-3 sm:py-4 outline-none focus:border-blue-500/50 focus:bg-slate-900 transition-all text-sm sm:text-base"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2 sm:space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">The Mission</label>
              <textarea 
                rows={5}
                placeholder="Project scope or collaboration details..." 
                className="w-full bg-slate-900/60 border border-white/5 rounded-xl px-4 sm:px-6 py-3 sm:py-4 outline-none focus:border-blue-500/50 focus:bg-slate-900 transition-all resize-none text-sm sm:text-base"
                required
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-white text-slate-950 font-black tracking-widest py-4 sm:py-6 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:scale-[1.01] active:scale-[0.99] transition-all uppercase">
              Initiate Contact
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
