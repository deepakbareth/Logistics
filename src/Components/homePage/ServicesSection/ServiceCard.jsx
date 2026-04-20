import React from 'react';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="group relative bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:shadow-yellow-500/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
      
      {/* Decorative background glow on hover */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl group-hover:bg-yellow-500/10 transition-colors"></div>

      <div className="relative z-10 flex flex-col gap-5">
        {/* Icon Container */}
        <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-all duration-500 shadow-lg shadow-slate-900/20 group-hover:shadow-yellow-500/40">
          <Icon size={32} strokeWidth={1.5} />
        </div>

        {/* Text Content */}
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed font-medium">
            {description}
          </p>
        </div>

        {/* Read More Link */}
        <button className="flex items-center gap-2 text-xs font-black text-slate-400 group-hover:text-yellow-600 transition-colors uppercase tracking-widest pt-2">
          Read More 
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;