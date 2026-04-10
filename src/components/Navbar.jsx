import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { RiMenuLine, RiCloseLine } from 'react-icons/ri';

const navLinks = [
  { label: 'Home',     to: '/'        },
  { label: 'About Us', to: '/aboutus' },
  { label: 'Price',    to: '/price'   },
  { label: 'Contact',  to: '/contact' },
  { label: 'Booking',  to: '/booking' },
];

// Helper to get class names for desktop links (v5 style)
const getDesktopLinkClass = (isActive) =>
  isActive
    ? 'text-[12px] tracking-widest uppercase font-medium px-5 py-2 rounded-full bg-[#5a7c5a] text-white border border-[#5a7c5a] transition-all duration-300'
    : 'text-[12px] tracking-widest uppercase font-medium px-5 py-2 rounded-full text-stone-500 border border-transparent hover:border-[#5a7c5a] hover:text-[#5a7c5a] transition-all duration-300';

const getMobileLinkClass = (isActive) =>
  isActive
    ? 'text-sm tracking-widest uppercase font-medium text-[#5a7c5a]'
    : 'text-sm tracking-widest uppercase font-light text-stone-500';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-stone-200 shadow-sm">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#7a9e7a] to-transparent opacity-60" />

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo (unchanged) */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
            <circle cx="18" cy="18" r="17.5" stroke="#7a9e7a" strokeWidth="0.8" />
            <path d="M18 8 C14 12,10 15,10 20 C10 25,14 28,18 29 C22 28,26 25,26 20 C26 15,22 12,18 8Z" fill="#7a9e7a" fillOpacity="0.18" />
            <path d="M18 11 C16 14.5,13 17,13 21 C13 24,15.5 26.5,18 27.5 C20.5 26.5,23 24,23 21 C23 17,20 14.5,18 11Z" fill="#5a7c5a" fillOpacity="0.55" />
            <line x1="18" y1="11" x2="18" y2="27.5" stroke="#5a7c5a" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
          </svg>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-light tracking-widest text-stone-800 group-hover:text-[#5a7c5a] transition-colors">
              SERENITY
            </span>
            <span className="text-[9px] tracking-[0.4em] text-[#7a9e7a] uppercase">
              Wellness &amp; Spa
            </span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => getDesktopLinkClass(isActive)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <NavLink
            to="/booking"
            className="hidden md:inline-flex text-[11px] tracking-widest uppercase font-medium text-white bg-[#5a7c5a] hover:bg-[#4a6a4a] px-5 py-2.5 rounded-full transition-all duration-300 active:scale-95"
          >
            Book a Session
          </NavLink>
          <button
            className="md:hidden p-1 text-stone-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-8 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => getMobileLinkClass(isActive)}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className="mt-2 text-center text-[11px] tracking-widest uppercase font-medium text-white bg-[#5a7c5a] py-3 rounded-full"
          >
            Book a Session
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;