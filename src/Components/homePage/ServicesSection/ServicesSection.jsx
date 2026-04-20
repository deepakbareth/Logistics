import React from 'react';
import { Plane, Ship, ShieldCheck, Warehouse, ArrowRight } from 'lucide-react';
import ServiceCard from './ServiceCard';

const ServicesSection = () => {
  const services = [
    {
      icon: Plane,
      title: "Air Freight",
      description: "International freight forwarding is often a balancing act between time, cost and environmental concerns..."
    },
    {
      icon: Ship,
      title: "Ocean Freight",
      description: "V2V have the expertise to provide international shipping services to/from all major ports across the globe..."
    },
    {
      icon: ShieldCheck,
      title: "Custom Clearance",
      description: "We know the vital aspect of customs brokerage, clearance and compliance in getting your cargo to its destination..."
    },
    {
      icon: Warehouse,
      title: "Warehousing",
      description: "We provide the excellent warehousing services and distribution services to our customers..."
    }
  ];

  return (
    <section className="py-5 md:py-6 bg-slate-50/50 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr,1.2fr] gap-16 items-start">
          
          {/* Left Content Column */}
    <div className="flex flex-col gap-6 sticky px-4 top-5 text-center md:text-left items-center md:items-start">

  <div className="flex items-center gap-3 justify-center md:justify-start">
    <span className="w-12 h-[2px] bg-yellow-500"></span>
    <span className="text-[11px] md:text-[14px] font-black text-slate-400 uppercase tracking-[0.3em]">
      Our Services
    </span>
  </div>

  <h2 className="text-2xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tighter">
    Reliable Logistics Solutions.
  </h2>

  <p className="text-slate-500 text-lg leading-relaxed max-w-md font-medium">
    We offer a comprehensive portfolio of services such as Custom clearance services, air freight services, and many more.
  </p>

  <div className="pt-4 flex justify-center md:justify-start">
    <button className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full font-black text-sm transition-all duration-300 hover:bg-yellow-500 hover:text-slate-900 shadow-xl shadow-slate-900/10">
      <span>View More Services</span>
      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
    </button>
  </div>

</div>

          {/* Right Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;