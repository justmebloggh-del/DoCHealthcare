import React, { useState } from 'react';
import { Page } from '../types';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data';
import { 
  Stethoscope, 
  Baby, 
  Heart, 
  Activity, 
  ShieldAlert, 
  Beaker, 
  Phone, 
  Clock, 
  User, 
  ArrowRight,
  CheckCircle2, 
  Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesViewProps {
  setCurrentPage: (page: Page) => void;
  setSelectedDeptId?: (id: string) => void;
}

export default function ServicesView({ setCurrentPage, setSelectedDeptId }: ServicesViewProps) {
  const [activeDeptId, setActiveDeptId] = useState<string>(DEPARTMENTS[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Baby': return <Baby className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Heart': return <Heart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-rose-500" />;
      case 'Beaker': return <Beaker className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      default: return <Stethoscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const activeDept = DEPARTMENTS.find(d => d.id === activeDeptId) || DEPARTMENTS[0];

  const handleBookNow = () => {
    if (setSelectedDeptId) {
      setSelectedDeptId(activeDeptId);
    }
    // Set view to booking
    setCurrentPage('booking');
  };

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-100/20">
          Our Departments
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
          Specialized Clinical Care Services
        </h2>
        <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
          Select any department tab below to view our comprehensive medical services, specialized clinical technologies, head of departments, and direct lines.
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-10 items-start">
        
        {/* Left Column Tabs Selector */}
        <div className="lg:col-span-4 space-y-2 mb-8 lg:mb-0">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 px-4">Choose Department</span>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDeptId(dept.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 cursor-pointer hover:shadow-xs ${
                activeDeptId === dept.id
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-805 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              id={`dept-tab-${dept.id}`}
            >
              <div className={`p-2.5 rounded-xl ${
                activeDeptId === dept.id
                  ? 'bg-white/10 text-white'
                  : 'bg-slate-50 dark:bg-slate-950 text-slate-500'
              }`}>
                {getIcon(dept.iconName)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm tracking-tight truncate leading-tight">
                  {dept.name}
                </h4>
                <p className={`text-[10px] truncate ${
                  activeDeptId === dept.id ? 'text-emerald-100' : 'text-slate-400'
                }`}>
                  Lead: {dept.headOfDepartment.split(',')[0]}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Right Column Department Details */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 rounded-3xl p-6 md:p-8 shadow-sm relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDeptId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
              id="selected-dept-details"
            >
              
              {/* Dept title & Intro */}
              <div className="border-b border-slate-105 dark:border-slate-800 pb-5 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl">
                    {getIcon(activeDept.iconName)}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-950 dark:text-white font-sans tracking-tight">
                      {activeDept.name} Office
                    </h3>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider mt-0.5">
                      Clinic Division &bull; Licensed Hospital Branch
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-707 dark:text-slate-350 leading-relaxed font-sans pt-2">
                  {activeDept.description}
                </p>
              </div>

              {/* Specific Offerings Checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block">
                  Core Diagnostic &amp; Treatment Offerings
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDept.servicesOffered.map((service, index) => (
                    <div 
                      key={index}
                      className="p-3 bg-slate-50/70 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/40 rounded-xl flex items-start gap-2 text-xs text-slate-800 dark:text-slate-300 font-medium"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Head / Contact Metadata Block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                
                {/* Consultant */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-605 dark:text-emerald-400 flex items-center justify-center font-bold">
                    <User size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 block leading-none">Head of Department</span>
                    <strong className="text-xs font-extrabold text-slate-950 dark:text-white block mt-0.5">
                      {activeDept.headOfDepartment}
                    </strong>
                  </div>
                </div>

                {/* Direct emergency code */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-405 flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-rose-500 block leading-none">Direct Emergency Ward Line</span>
                    <a href={`tel:${activeDept.contactEmergency}`} className="text-xs font-black text-slate-905 dark:text-white hover:underline block mt-0.5">
                      {activeDept.contactEmergency}
                    </a>
                  </div>
                </div>

              </div>

              {/* Action Prompt */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 max-w-sm text-center sm:text-left">
                  Ready to consult with DOC Healthcare specialists? Book now to reserve a digital clinical diagnostic file.
                </div>
                
                <button
                  id="services-book-action"
                  onClick={handleBookNow}
                  className="w-full sm:w-auto px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book with {activeDept.name.split(' ')[0]}</span>
                </button>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
