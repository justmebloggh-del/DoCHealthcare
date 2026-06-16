import React, { useState } from 'react';
import { Page } from '../types';
import { HOSPITAL_INFO } from '../data';
import { Menu, X, Phone, Heart, Sun, Moon, Calendar, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ currentPage, setCurrentPage, darkMode, toggleDarkMode }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' as Page },
    { label: 'About', value: 'about' as Page },
    { label: 'Services', value: 'services' as Page },
    { label: 'Doctors', value: 'doctors' as Page },
    { label: 'Appointments', value: 'booking' as Page },
    { label: 'Portal', value: 'portal' as Page },
    { label: 'News', value: 'blog' as Page },
    { label: 'Contact', value: 'contact' as Page },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white backdrop-blur-md border-b border-rose-100 transition-all duration-300 shadow-sm">
      {/* Top emergency announcement bar */}
      <div className="bg-white border-b border-rose-100 text-slate-905 text-[11px] py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-center md:text-left font-semibold">
            <span className="flex items-center gap-1.5 text-slate-705">
              <span>📍</span>
              <span>Teshie Beach Road &bull; Teshie, Ghana</span>
            </span>
            <span className="hidden sm:inline text-slate-300">&bull;</span>
            <span className="flex items-center gap-1 text-slate-705">
              <span>📞</span>
              <a href={`tel:${HOSPITAL_INFO.locations[0].phone}`} className="hover:text-red-600 transition-colors">{HOSPITAL_INFO.locations[0].phone}</a>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold text-red-600">
              <span className="w-2.5 h-2.5 bg-red-650 rounded-full animate-ping"></span>
              <span>ER &amp; TRAUMA OPEN 24/7</span>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 text-left hover:opacity-90 transition-opacity"
            id="header-logo-btn"
          >
            <img
              src="/images/doc-logo.png"
              alt="DOC Healthcare"
              className="h-10 sm:h-12 w-auto select-none"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`nav-item-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  currentPage === item.value
                    ? 'text-white bg-[#D6001C]'
                    : 'text-slate-700 hover:text-[#D6001C] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Section Actions - Mockup styled buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* 🔴 Emergency Call Button (bold red pill button) */}
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              id="header-sos-nav"
              className="px-4.5 py-2.5 bg-[#D6001C] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 animate-pulse cursor-pointer"
            >
              <Phone size={12} className="fill-white animate-bounce" />
              <span>Emergency Call Now</span>
            </a>

            {/* “Book Appointment” button */}
            <button
              id="header-book-cta"
              onClick={() => handleNavClick('booking')}
              className="px-4.5 py-2.5 border-2 border-[#D6001C] text-[#D6001C] hover:bg-slate-50 font-black text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Calendar size={12} />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Right Controls & Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              id="header-mobile-sos"
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              className="p-2 bg-[#D6001C] text-white rounded-full shadow transition-all"
              title="Emergency SOS Call"
            >
              <Phone size={16} className="fill-white" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer"
              id="header-menu-toggle"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-100 bg-white shadow-lg overflow-hidden"
            id="mobile-drawer-container"
          >
            <div className="px-4 py-4 space-y-1 bg-white">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  id={`nav-item-mobile-${item.value}`}
                  onClick={() => handleNavClick(item.value)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    currentPage === item.value
                      ? 'text-white bg-[#D6001C]'
                      : 'text-slate-700 hover:text-[#D6001C] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-slate-100 mt-2 flex flex-col gap-2">
                <button
                  id="mobile-nav-book-cta"
                  onClick={() => handleNavClick('booking')}
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold text-white bg-[#D6001C] hover:bg-red-700 rounded-full transition-all cursor-pointer uppercase"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
                <div className="p-3 bg-rose-50 dark:bg-rose-950/20 rounded-lg border border-rose-100 dark:border-rose-900/30 text-center">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-rose-500 block mb-1">Ambulance Dispatch Helpline</span>
                  <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="text-lg font-extrabold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1.5" id="mobile-nav-hotline-link">
                    <Phone size={16} />
                    <span>{HOSPITAL_INFO.emergencyPhone}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
