import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const AboutContent = () => {
  return (
    <div className="flex flex-col gap-5 md:gap-7 text-center lg:text-left items-center lg:items-start">
      {/* Subtitle */}
      <div className="flex items-center gap-3">
        <span className="w-8 md:w-12 h-[2px] bg-yellow-500"></span>
        <span className="text-[10px] md:text-[14px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em]">
          About Our Organization
        </span>
      </div>

      {/* Responsive Heading */}
      <h2 className="text-2xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tighter">
        Welcome To V2V <br className="hidden md:block" />
        <span className="font-light text-slate-500 italic md:not-italic ">Logistics Pvt. Ltd.</span>
      </h2>

      {/* Content Text */}
  <p className="text-slate-600 text-sm md:text-lg leading-relaxed max-w-lg font-medium font-sans">
  V2V offers access to a global partners with a wide choice of trade lanes and services. 
  With our value-added and integrated information systems. Your extensive network of 
  agents worldwide enables us to offer a service under the highest international 
  standards allowing us to meet the demands of our customers.
</p>
      {/* Button - width full on mobile */}
      <div className="mt-2 w-full sm:w-auto">
        <button className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-yellow-500 hover:bg-slate-900 text-slate-900 hover:text-white px-8 py-4 rounded-full font-black text-sm transition-all duration-300 shadow-lg shadow-yellow-500/20 active:scale-95">
          <FileText size={18} />
          <span>Know More About Us</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default AboutContent;