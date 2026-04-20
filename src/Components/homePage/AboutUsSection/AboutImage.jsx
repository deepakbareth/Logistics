import React from 'react';
import aboutImg from '../../../assets/BannerImages/b3.png'; 

const AboutImage = () => {
  return (
    <div className="relative w-full max-w-[500px] mx-auto lg:ml-auto mt-8 lg:mt-0 px-4 md:px-10">
      {/* Decorative Yellow Back-frame - Hidden on very small screens for cleanness */}
      <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 w-full h-full border-2 border-yellow-500 rounded-[2rem] z-0 hidden sm:block"></div>
      
      {/* Main Image Container */}
      <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-2 md:border-4 border-white">
        <img 
          src={aboutImg} 
          alt="V2V Logistics Port" 
          className="w-full h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
        />
        
        {/* Stats Badge - Centered on Mobile */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-6 lg:bottom-6 bg-white/95 backdrop-blur-md p-3 md:p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[120px] text-center">
          
          <p className="text-slate-500 text-[9px] md:text-[10px] font-bold uppercase tracking-wider mt-1">Years Of Trust</p>
        </div>
      </div>
    </div>
  );
};

export default AboutImage;