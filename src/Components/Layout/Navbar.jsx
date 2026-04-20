import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown, Globe, Ship, Truck, Package, Plane, ShieldCheck, ArrowRight } from 'lucide-react';
import logo from '../../assets/websiteLogo.png'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 md:pt-6 font-sans pointer-events-none">
        
        <header 
          className={`pointer-events-auto transition-all duration-500 rounded-full border border-white/40 bg-white/80 backdrop-blur-2xl mx-auto ${
            scrolled 
              ? 'w-[92%] sm:w-[90%] xl:max-w-6xl shadow-2xl shadow-yellow-900/10 py-2 md:py-3 mt-2' 
              : 'w-[96%] sm:w-[94%] xl:max-w-7xl shadow-xl shadow-slate-200/40 py-4 md:py-5 mt-0'
          } px-4 md:px-10 flex items-center justify-between`}
        >
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 md:gap-4 cursor-pointer group">
            <div className="transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
              <img 
                src={logo}
                alt="V2V Logistics" 
                className="h-9 w-9 md:h-12 md:w-12 object-contain drop-shadow-md"
              />
            </div>

            <div className="hidden md:flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-slate-900 leading-none uppercase tracking-tighter">V2V</span>
                <span className="text-2xl font-light text-slate-700 leading-none uppercase tracking-tighter">Logistics</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="h-[1px] w-4 bg-yellow-500"></span>
                <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Private Limited</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            <NavLink href="#" label="Home" />
            <NavLink href="#" label="About Us" />
            
            <NavDropdown label="Services" items={[
              { name: 'Air Freight', icon: <Plane size={16} /> },
              { name: 'Ocean Freight', icon: <Ship size={16} /> },
              { name: 'Custom Clearance', icon: <ShieldCheck size={16} /> },
            ]} />

            <NavDropdown label="Solutions" items={[
              { name: 'Warehousing', icon: <Package size={16} /> },
              { name: 'Transportation', icon: <Truck size={16} /> },
              { name: 'Supply Chain', icon: <Globe size={16} /> },
            ]} />
          </nav>

          {/* Primary Action Button (Moved Contact Us Here) */}
          <div className="flex items-center gap-2 md:gap-4">
            <a 
              href="#contact" 
              className="flex items-center gap-2 bg-yellow-500 hover:bg-slate-900 hover:text-white text-slate-900 px-5 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-[18px] font-black transition-all duration-300 shadow-lg shadow-yellow-500/20 group"
            >
              <span>Contact Us</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={() => setIsOpen(true)}
              className="xl:hidden p-2.5 md:p-3 rounded-full bg-slate-100 text-slate-900 hover:bg-yellow-500 transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div 
          className={`absolute right-0 top-0 h-full w-[280px] md:w-[350px] bg-white shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} p-6 flex flex-col`}
        >
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-2">
                <img src={logo} className="h-8 w-8 object-contain" alt="logo" />
                <span className="font-black text-slate-900 tracking-tighter">V2V MENU</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 rounded-full bg-slate-100 text-slate-900 hover:bg-yellow-500 transition-colors">
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-1 overflow-y-auto pr-2">
            {['Home', 'About Us', 'Air Freight', 'Ocean Freight', 'Custom Clearance', 'Warehousing', 'Transportation', 'Supply Chain'].map((item) => (
              <a 
                key={item} 
                href="#" 
                onClick={() => setIsOpen(false)}
                className="px-4 py-4 text-base font-bold text-slate-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-xl transition-all"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-100">
            <a href="#contact" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-3 bg-yellow-500 text-slate-900 w-full py-4 rounded-2xl font-black shadow-xl shadow-yellow-500/10 active:scale-95 transition-transform">
              Contact Us Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

const NavLink = ({ href, label }) => (
  <a href={href} className="px-5 py-2 text-[18px] font-bold text-slate-700 hover:text-yellow-600 transition-colors relative group">
    {label}
    <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
  </a>
);

const NavDropdown = ({ label, items }) => (
  <div className="relative group px-2">
    <button className="flex items-center gap-1 px-4 py-2 text-[18px] font-bold text-slate-700 hover:text-yellow-600 transition-colors">
      {label} <ChevronDown size={14} className="group-hover:rotate-180 transition-transform text-yellow-500" />
    </button>
    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-[2rem] shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-3 flex flex-col gap-1">
      {items.map((item) => (
        <a key={item.name} href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-yellow-50 text-slate-700 font-bold text-sm transition-colors group/item">
          <span className="text-yellow-600 group-hover/item:scale-110 transition-transform">{item.icon}</span>
          {item.name}
        </a>
      ))}
    </div>
  </div>
);

export default Navbar;