import React from 'react';
import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import logo from '../../assets/websiteLogo.png';

// Custom Social Icons (Using SVGs for reliability)
const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 relative overflow-hidden font-sans">
      
      {/* Decorative Glow - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="V2V Logo" className="h-10 w-10 object-contain drop-shadow-md" />
              <span className="text-xl font-black text-white tracking-tighter uppercase">V2V <span className="font-light">Logistics</span></span>
            </div>
            <p className="text-sm leading-relaxed opacity-80 font-medium">
              V2V offers access to a global partners with a wide choice of trade lanes and services. With our value-added and integrated information systems.
            </p>
            <div className="flex gap-3 pt-2">
              <SocialBtn icon={<FacebookIcon />} color="hover:bg-blue-600" />
              <SocialBtn icon={<InstagramIcon />} color="hover:bg-pink-600" />
              <SocialBtn icon={<TwitterIcon />} color="hover:bg-sky-500" />
              <SocialBtn icon={<LinkedinIcon />} color="hover:bg-blue-700" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:pl-8">
            <FooterHeading text="Quick Links" />
            <ul className="space-y-3 pt-6">
              <FooterLink text="Home" />
              <FooterLink text="About Us" />
              <FooterLink text="Our Services" />
              <FooterLink text="Contact Us" />
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <FooterHeading text="Quick Links" />
            <ul className="space-y-3 pt-6">
              <FooterLink text="Ocean Freight" />
              <FooterLink text="Air Freight" />
              <FooterLink text="Custom Clearance" />
              <FooterLink text="Warehousing" />
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <FooterHeading text="Contact Us At" />
            <div className="space-y-5 pt-6">
              <ContactItem icon={<MapPin size={18} />} title="Address" text="6\83 Malviya Nagar New Delhi - 110017" />
              <ContactItem icon={<Phone size={18} />} title="Phone" text="011 4615 2702" />
              <ContactItem icon={<Mail size={18} />} title="Email" text="info@v2v-logistics.com" />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-yellow-500 py-4">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[11px] md:text-xs font-black text-slate-900 uppercase tracking-widest">
            Copyright {currentYear} © V2V Logistics Pvt. Ltd. | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

// Helper Components
const FooterHeading = ({ text }) => (
  <div className="flex items-center gap-3">
    <span className="w-1.5 h-6 bg-yellow-500 rounded-full"></span>
    <h4 className="text-lg font-black text-white uppercase tracking-tighter">{text}</h4>
  </div>
);

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-500 transition-colors group">
      <ChevronRight size={14} className="text-yellow-500 group-hover:translate-x-1 transition-transform" />
      {text}
    </a>
  </li>
);

const ContactItem = ({ icon, title, text }) => (
  <div className="flex items-start gap-4 group">
    <div className="mt-1 text-yellow-500 group-hover:scale-110 transition-transform">{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">{title}</p>
      <p className="text-sm font-bold text-white leading-relaxed">{text}</p>
    </div>
  </div>
);

const SocialBtn = ({ icon, color }) => (
  <a href="#" className={`w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-white transition-all duration-300 active:scale-90 ${color} hover:border-transparent hover:shadow-lg shadow-black/20`}>
    {icon}
  </a>
);

export default Footer;