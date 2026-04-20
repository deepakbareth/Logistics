import React from 'react';
import { ArrowRight } from 'lucide-react';
import helpBg from '../../../assets/contactimg.jpg'; 

const ContactCTA = () => {
  return (
    <section className="py-8 md:py-16 px-4">
      <div className="max-w-7xl mx-auto relative rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-2xl min-h-[300px] md:min-h-[350px] flex items-center">
        
        {/* Background Image Layer with Mobile Blur */}
        <div 
          className="absolute inset-0 z-0 blur-[2px] md:blur-0 scale-110 md:scale-100"
          style={{
            backgroundImage: `url(${helpBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>

        {/* Overlays: Solid/Gradient for Readability */}
        {/* Mobile: Darker tint for better contrast | Desktop: Elegant gradient */}
        <div className="absolute inset-0 bg-slate-900/60 md:bg-transparent md:bg-gradient-to-r md:from-slate-900 md:via-slate-900/60 md:to-transparent z-10"></div>

        {/* Content Area */}
        <div className="relative z-20 w-full px-6 py-10 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          
          {/* Left Side: Simple Text Area */}
          <div className="text-center md:text-left space-y-3 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
              Need Any Help?
            </h2>
            
            <p className="text-yellow-300 md:text-slate-200 text-sm md:text-base leading-relaxed font-medium opacity-90">
              Our team of experts is dedicated to providing spot-on solutions 
              to meet your logistics needs using the latest technology.
            </p>
          </div>

          {/* Right Side: Simple Button */}
          <div className="w-full md:w-auto">
            <button className="w-full md:w-auto group flex items-center justify-center gap-3 bg-white text-slate-900 md:bg-yellow-500 hover:bg-white md:text-slate-900 px-10 py-4 rounded-full font-black text-sm transition-all duration-300 shadow-lg active:scale-95">
              <span>Contact Us</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;