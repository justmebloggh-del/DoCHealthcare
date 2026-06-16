import React from 'react';
import { Page } from '../types';
import { HOSPITAL_INFO } from '../data';
import { Heart, MapPin, Phone, Mail, ChevronRight, ShieldCheck, Facebook, Clock, Lock } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {

  const handleLinkClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-300 text-slate-700 font-sans mt-auto" id="main-footer">
      
      {/* Top newsletter or branding bar */}
      <div className="border-b border-slate-300 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3 text-left">
          <div className="p-2 border-2 border-emerald-600 rounded-lg text-emerald-600">
            <Heart className="w-5 h-5 fill-emerald-600/10" />
          </div>
          <div>
            <h4 className="text-slate-900 font-extrabold text-sm tracking-tight leading-none uppercase">DOC Healthcare Clinic Portal</h4>
            <p className="text-[10px] text-slate-500 font-semibold tracking-widest mt-1">YOUR HEALTH &bull; OUR PRIORITY 🩺</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            id="footer-book-cta"
            onClick={() => handleLinkClick('booking')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm hover:shadow"
          >
            Pre-Book Consultation
          </button>
          
          <button
            id="footer-sos-cta"
            onClick={() => handleLinkClick('emergency')}
            className="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Help Line: {HOSPITAL_INFO.emergencyPhone}
          </button>
        </div>
      </div>

      {/* Main grids */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        
        {/* Bio segment (4 columns) */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-widest">Our Promise</h4>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            DOC Healthcare provides accredited, high-precision lab diagnostics, continuous arrhythmia monitoring (Ambulatory ECG), private hormonal imbalance screenings, and 24/7 doorstep pharmaceutical deliveries directly to Teshie, Accra residents and regional organizations.
          </p>

          <div className="pt-2 flex items-center gap-2 text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-red-50 p-3 rounded-xl border border-red-100/50">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Fully Licensed Medical Hub &bull; 24h Outpatient Mini-Clinic</span>
          </div>
        </div>

        {/* Quick Nav (2 columns) */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-widest">Quick links</h4>
          <ul className="space-y-2 text-xs">
            {[
              { label: "Home Base", page: "home" as Page },
              { label: "About Clinic", page: "about" as Page },
              { label: "Diagnostic Services", page: "services" as Page },
              { label: "Instructors & Doctors", page: "doctors" as Page },
              { label: "Book Appointment", page: "booking" as Page },
              { label: "Contact & GPS Finder", page: "contact" as Page }
            ].map((link, idx) => (
              <li key={idx}>
                <button
                  id={`footer-link-${link.page}`}
                  onClick={() => handleLinkClick(link.page)}
                  className="hover:text-emerald-600 text-slate-700 font-medium transition-colors flex items-center gap-0.5 cursor-pointer"
                >
                  <ChevronRight size={12} className="text-slate-400" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Local facilities (3 columns) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-widest">Our Stations</h4>
          <div className="space-y-3.5 text-xs">
            
            <div className="space-y-1">
              <span className="text-slate-550 font-bold uppercase block text-[9px]">Main Clinic Hub</span>
              <p className="text-amber-500 leading-snug">Teshie Roman Junction (opposite Bus Stop)</p>
              <p className="text-red-600 font-mono text-[10px] font-bold">{HOSPITAL_INFO.locations[0].phone}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-550 font-bold uppercase block text-[9px]">IPD &amp; Laboratory Hub</span>
              <p className="text-amber-500 leading-snug">Teshie Beach Road, Accra, Ghana</p>
              <p className="text-red-600 font-mono text-[10px] font-bold">{HOSPITAL_INFO.locations[1].phone}</p>
            </div>

          </div>
        </div>

        {/* Support contacts (3 columns) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-widest">Helpdesk Directs</h4>
          <div className="space-y-3.5 text-xs leading-relaxed text-slate-705">
            
            <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="flex items-start gap-2 group hover:text-emerald-600">
              <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-500 block uppercase leading-none font-bold">24hr Hotline Contact</span>
                <span className="font-bold text-slate-900">{HOSPITAL_INFO.emergencyPhone}</span>
              </div>
            </a>

            <a href={`mailto:${HOSPITAL_INFO.email}`} className="flex items-start gap-2 group hover:text-emerald-600">
              <Mail className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-500 block uppercase leading-none font-bold">Administration Email</span>
                <span className="font-mono text-[11px] text-slate-900">{HOSPITAL_INFO.email}</span>
              </div>
            </a>

            <a href={HOSPITAL_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 group hover:text-emerald-600">
              <Facebook className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-500 block uppercase leading-none font-bold">Facebook Page</span>
                <span className="font-bold text-slate-900">DOC Healthcare Page</span>
              </div>
            </a>

            <div className="text-[10px] text-slate-550 leading-normal pt-1">
              Doorstep pharmacy deliveries operate in Roman Junction and Beach Road neighborhoods. Call any line above for request status.
            </div>

          </div>
        </div>

      </div>

      {/* Dedicated Working Hours Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10" id="footer-working-hours">
        <div className="bg-slate-50 border border-slate-205 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4 text-left">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <Clock className="w-6 h-6" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-450 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
            </div>
            <div>
              <h5 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
                <span>Working Hours &amp; Clinical Operations</span>
              </h5>
              <p className="text-xs text-slate-650 leading-relaxed mt-0.5">
                Our emergency response unit, inpatient lab networks, outpatient reception desks, and ambulance services operate continuously.
              </p>
            </div>
          </div>
          
          <div className="shrink-0 flex items-center gap-2.5 px-4 py-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-605"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-widest font-mono">24/7 Open &bull; Fully Operational</span>
          </div>
        </div>
      </div>

      {/* Copy-license bottom bar */}
      <div className="bg-slate-100 py-6 px-4 text-center text-[11px] text-slate-500 border-t border-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600">© 2026 DOC Healthcare Portal. All rights reserved. Built with digital medical platform standards.</p>
          <div className="flex flex-wrap gap-4 text-slate-600 items-center">
            <a href="#privacy" className="hover:underline">Patient Privacy Expectations</a>
            <span>&bull;</span>
            <a href="#terms" className="hover:underline">Community Clinic Terms of Service</a>
            <span>&bull;</span>
            <span className="text-[10px] bg-red-50 border border-red-200 text-red-650 px-1.5 py-0.5 rounded uppercase font-bold tracking-widest font-mono select-none">
              Teshie &bull; Accra &bull; Ghana
            </span>
            <span>&bull;</span>
            <a
              href="/admin/login"
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#D6001C] transition-colors"
            >
              <Lock size={10} />
              Staff Admin
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
