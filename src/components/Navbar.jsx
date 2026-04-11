import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { RiMenuLine, RiCloseLine } from 'react-icons/ri';
import logo from '../assets/logo.png';

const navLinks = [
  { label: 'Home',     to: '/'        },
  { label: 'About Us', to: '/aboutus' },
  { label: 'Price',    to: '/price'   },
  { label: 'Contact',  to: '/contact' },
  { label: 'Booking',  to: '/booking' },
];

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

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-24 md:h-24">
        {/* Logo */}
        <NavLink to="/" className="flex items-center group">
          <img
            src={logo}
            alt="Serenity Wellness & Spa"
            className="h-20 w-auto sm:h-20 md:h-22 lg:h-24 max-w-[180px] sm:max-w-[220px] md:max-w-[240px] object-contain transition-all duration-300"
          />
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