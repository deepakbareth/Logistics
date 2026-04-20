import React from 'react';
import AboutContent from './AboutContent';
import AboutImage from './AboutImage';

const AboutUsSection = () => {
  return (
    // Matching the vertical padding: py-5 md:py-6 (from your ServicesSection)
    <section className="py-5 md:py-6 lg:py-12 bg-white overflow-hidden">
      
      {/* Matching the container width exactly: max-w-7xl mx-auto */}
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        
        {/* Grid layout with the same gap-16 consistency */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* order-1 for mobile stacking */}
          <div className="order-1">
            <AboutContent />
          </div>

          {/* order-2 for mobile stacking */}
          <div className="order-2">
            <AboutImage />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;