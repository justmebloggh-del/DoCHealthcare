import React, { useState } from 'react';
import { Page, Doctor } from '../types';
import { DOCTORS } from '../data';
import { Search, MapPin, Calendar, Clock, Award, User, Filter, ArrowRight } from 'lucide-react';

interface DoctorsViewProps {
  setCurrentPage: (page: Page) => void;
  setSelectedDoctorId?: (id: string) => void;
}

export default function DoctorsView({ setCurrentPage, setSelectedDoctorId }: DoctorsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [selectedBranch, setSelectedBranch] = useState<string>('all');

  const specialties = [
    { label: 'All Specialties', value: 'all' },
    { label: 'General Medicine', value: 'General Medicine' },
    { label: 'Pediatrics', value: 'Pediatrics & Child Health' },
    { label: 'Maternity & Obstetrics', value: 'Maternity & Obstetrics' },
    { label: 'Surgery', value: 'General & Advanced Surgery' },
    { label: 'Emergency Care', value: 'Emergency Trauma Care' },
  ];

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || doc.specialty === selectedSpecialty;
    const matchesBranch = selectedBranch === 'all' || doc.location === selectedBranch;

    return matchesSearch && matchesSpecialty && matchesBranch;
  });

  const handleBookDoctor = (doctorId: string) => {
    if (setSelectedDoctorId) {
      setSelectedDoctorId(doctorId);
    }
    setCurrentPage('booking');
  };

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-100/20">
          Our Team
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
          Specialist Physicians &amp; Consultants
        </h2>
        <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
          Our panel consists of medical advisors licensed by the Medical and Dental Council of Ghana. Request direct consultation sessions with them below.
        </p>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2.5xl border border-slate-100 dark:border-slate-805 mb-10 space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </span>
            <input
              id="doctors-search-input"
              type="text"
              placeholder="Search doctor names or qualifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-850 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Specialty Dropdown */}
          <div className="md:col-span-4 relative">
            <select
              id="doctors-specialty-filter"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer"
            >
              {specialties.map((spec) => (
                <option key={spec.value} value={spec.value}>
                  {spec.label}
                </option>
              ))}
            </select>
            <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-[10px] font-bold">
              ▼
            </span>
          </div>

          {/* Location Dropdown */}
          <div className="md:col-span-3 relative">
            <select
              id="doctors-location-filter"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer"
            >
              <option value="all">All Campuses</option>
              <option value="Teshie Roman Junction Clinic">Roman Junction Clinic</option>
              <option value="Teshie Beach Road OPD & Lab Hub">Beach Road OPD &amp; Lab</option>
            </select>
            <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-[10px] font-bold">
              ▼
            </span>
          </div>

        </div>

        {/* Counter of results */}
        <div className="text-[11px] text-slate-500 font-semibold px-1 flex items-center justify-between">
          <span>Found {filteredDoctors.length} available physician slots</span>
          { (searchTerm || selectedSpecialty !== 'all' || selectedBranch !== 'all') && (
            <button
              onClick={() => { setSearchTerm(''); setSelectedSpecialty('all'); setSelectedBranch('all'); }}
              className="text-emerald-600 hover:underline cursor-pointer"
              id="reset-doctors-filters"
            >
              Clear filters
            </button>
          )}
        </div>

      </div>

      {/* Grid of Results */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="doctors-grid">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 rounded-2.5xl border border-slate-100 dark:border-slate-805 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              id={`doctor-card-${doc.id}`}
            >
              
              <div className="p-6 space-y-4">
                
                {/* Profile Box */}
                <div className="flex gap-4">
                  {/* Photo Placeholder customized for healthcare */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/30 shrink-0 flex flex-col items-center justify-center text-emerald-605 text-xs text-center p-2 relative group-hover:scale-102 transition-transform">
                    <User size={36} className="text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[9px] uppercase tracking-wider text-emerald-800 dark:text-emerald-350 font-extrabold mt-1">DOC CLINICIAN</span>
                    
                    {/* Live status circle */}
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" title="Available today"></span>
                  </div>

                  {/* Basic bio name */}
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-305 text-[9px] font-black uppercase tracking-wider rounded">
                      {doc.specialty}
                    </div>
                    <h3 className="text-base font-extrabold text-slate-950 dark:text-white font-sans leading-tight mt-1">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                      {doc.qualification}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-350 pt-1">
                      <Award size={13} className="text-emerald-600" />
                      <span>{doc.experienceYears} Years Clinical Work</span>
                    </div>
                  </div>
                </div>

                {/* Local bio text */}
                <p className="text-xs text-slate-605 dark:text-slate-350 leading-relaxed font-sans">
                  {doc.bio}
                </p>

                {/* Availability meta info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-805 text-xs">
                  
                  {/* Days */}
                  <div className="space-y-1">
                    <span className="text-slate-405 font-bold block uppercase tracking-wider text-[9px]">Consulting Days</span>
                    <div className="flex flex-wrap gap-1">
                      {doc.availability.map((day, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 bg-slate-101 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded font-bold text-[9px]">
                          {day.substring(0, 3)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Shift */}
                  <div className="space-y-1">
                    <span className="text-slate-405 font-bold block uppercase tracking-wider text-[9px]">Consulting Hours</span>
                    <p className="font-semibold text-slate-800 dark:text-slate-205 flex items-center gap-1">
                      <Clock size={12} className="text-emerald-500" />
                      <span>{doc.timeSlot}</span>
                    </p>
                  </div>

                </div>

              </div>

              {/* Action row */}
              <div className="bg-slate-50 dark:bg-slate-950/70 py-4 px-6 border-t border-slate-100 dark:border-slate-805 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs">
                  <MapPin size={13} className="text-emerald-600" />
                  <span className="font-bold text-slate-606 dark:text-slate-400 font-mono text-[11px]">
                    {doc.location} Clinic
                  </span>
                </div>

                <button
                  id={`book-doc-btn-${doc.id}`}
                  onClick={() => handleBookDoctor(doc.id)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 hover:shadow-xs transition-shadow cursor-pointer uppercase"
                >
                  <span>Select &amp; Book</span>
                  <ArrowRight size={12} />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 space-y-4">
          <p className="text-slate-500 font-medium text-sm">No doctors found matching those search metrics.</p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedSpecialty('all'); setSelectedBranch('all'); }}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl uppercase tracking-wider cursor-pointer"
            id="clear-all-doc-filters-empty"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Trust Notice footer */}
      <div className="text-center text-[11px] text-slate-400 mt-12 bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl max-w-xl mx-auto font-medium">
        Medical specialists and educators with affiliations to DOC Healthcare are fully licensed by the Medical and Dental Council of Ghana. For inquiry and feedback, contact <span className="underline">dochealthcare01042020@gmail.com</span>
      </div>

    </div>
  );
}
