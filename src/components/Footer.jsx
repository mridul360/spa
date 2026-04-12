import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-stone-900 text-stone-400 pt-14 pb-10 px-5 sm:px-8 font-light border-t border-stone-800">
      <div className="max-w-6xl mx-auto">

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">

          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-light tracking-widest text-white uppercase">
                  Serenity
                </span>
                <span className="text-[9px] tracking-[0.4em] text-[#7a9e7a] uppercase">
                  Wellness {'&'} Spa
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              Dedicated to providing a sanctuary of restoration and peace. Experience the art of relaxation with our premium wellness services in the heart of Dhaka.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-white text-[10px] uppercase tracking-[0.3em] mb-6 font-medium">
              Navigation
            </h4>
            <ul className="space-y-3 text-[11px] uppercase tracking-widest">
              <li><Link to="/" className="hover:text-[#7a9e7a] transition-colors">Home</Link></li>
              <li><Link to="/aboutus" className="hover:text-[#7a9e7a] transition-colors">About Us</Link></li>
              <li><Link to="/price" className="hover:text-[#7a9e7a] transition-colors">Service Menu</Link></li>
              <li><Link to="/contact" className="hover:text-[#7a9e7a] transition-colors">Contact</Link></li>
              <li><Link to="/booking" className="hover:text-[#7a9e7a] transition-colors">Book a Session</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="text-center sm:text-left">
            <h4 className="text-white text-[10px] uppercase tracking-[0.3em] mb-6 font-medium">
              Services
            </h4>
            <ul className="space-y-3 text-xs">
              {[
                'Deep Tissue Massage',
                'Hot Oil Massage',
                'Nuru Massage',
                'Body To Body',
                'Aromatherapy',
              ].map((service) => (
                <li key={service} className="hover:text-stone-200 transition-colors cursor-default">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <h4 className="text-white text-[10px] uppercase tracking-[0.3em] mb-6 font-medium">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-xs flex flex-col items-center sm:items-start">
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <span className="mt-0.5 shrink-0">📍</span>
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0">📞</span>
                <a href="tel:+8801335350715" className="hover:text-[#7a9e7a] transition-colors break-all sm:break-normal">
                  +880 1335-350715
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0">✉️</span>
                <a href="mailto:hello@serenityspa.com" className="hover:text-[#7a9e7a] transition-colors break-all sm:break-normal">
                  hello@serenityspa.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-stone-600 text-center">
          <p>&copy; {new Date().getFullYear()} Serenity Wellness {'&'} Spa. All rights reserved.</p>
          <p className="hidden sm:block">Handcrafted Wellness Experiences</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;