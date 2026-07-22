import React, { useState } from 'react';
import { Page } from '../types';
import { HOSPITAL_INFO, DEPARTMENTS, TESTIMONIALS, BLOG_ARTICLES } from '../data';
import { 
  Heart, 
  Phone, 
  Calendar, 
  Users, 
  ChevronRight, 
  Clock, 
  MapPin, 
  ShieldAlert, 
  Star, 
  ArrowRight, 
  CheckCircle, 
  Hospital,
  AlertTriangle,
  Beaker,
  Baby,
  Activity,
  Stethoscope,
  Info,
  Sparkles,
  BookOpen,
  UserCheck,
  ShieldCheck,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import QuickHealthTips from './QuickHealthTips';
import { submitPreRegistration } from '../lib/publicForms';
import { supabase } from '../lib/supabaseClient';
import type { TeamMember } from '../types';

function teamPhotoUrl(path: string | null) {
  if (!path) return null;
  return supabase.storage.from('team-photos').getPublicUrl(path).data.publicUrl;
}

const heroPortraitImage = '/images/dr-vance-about.jpg';
const amaraTestimonialImage = '/images/amara-testimonial.jpg';
const opdHeroBg = '/images/opd-hero-background.jpg';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [nearestRegion, setNearestRegion] = useState<'Teshie Beach Road Campus' | 'Roman Junction OPD Hub'>('Teshie Beach Road Campus');

  // Team preview (top 4 active members)
  const [teamPreview, setTeamPreview] = useState<TeamMember[]>([]);
  React.useEffect(() => {
    supabase.from('team_members').select('*').eq('is_active', true).order('display_order').limit(4).then(({ data, error }) => {
      if (!error) setTeamPreview(data as unknown as TeamMember[]);
    });
  }, []);

  // Interactive mini booking form state
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    department: 'General Consultation',
    date: '',
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Simulated Video Player State for Amara's Video Testimonial
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  React.useEffect(() => {
    let interval: any = null;
    if (isPlaying && isVideoPlayerOpen) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 40) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isVideoPlayerOpen, playbackSpeed]);

  React.useEffect(() => {
    if (isVideoPlayerOpen) {
      setIsPlaying(true);
    }
  }, [isVideoPlayerOpen]);

  const getSubtitles = (time: number) => {
    if (time >= 0 && time < 5) {
      return "Hi, I am Amara. Choosing DOC Healthcare was the single best decision for my baby and me.";
    } else if (time >= 5 && time < 13) {
      return "The maternity care team at the Beach Road Campus was exceptional. The level of care felt like home.";
    } else if (time >= 13 && time < 22) {
      return "Their advanced neonatologists and midwifery nurses monitored our vitals around the clock with top-end arrays.";
    } else if (time >= 22 && time < 30) {
      return "Even during a stressful moment, their serene, professional approach and quick diagnosis kept me fully at peace.";
    } else if (time >= 30 && time <= 40) {
      return "I would highly recommend DOC Healthcare to any expectant mother in Accra looking for trusted family care!";
    }
    return "";
  };

  const handleMiniBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.date) {
      return;
    }

    setBookingSubmitting(true);
    setBookingError(null);

    const error = await submitPreRegistration({
      fullName: bookingForm.name,
      phone: bookingForm.phone,
      department: bookingForm.department,
      requestedDate: bookingForm.date,
    });

    setBookingSubmitting(false);
    if (error) {
      setBookingError(error);
      return;
    }

    setBookingSuccess(true);
  };

  // Map icon names to Lucide components for mockup alignment
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': 
        return <ShieldAlert className="w-6 h-6 text-[#D6001C]" />;
      case 'Activity': 
        return <Activity className="w-6 h-6 text-[#D6001C]" />;
      case 'Baby': 
        return <Baby className="w-6 h-6 text-[#D6001C]" />;
      case 'Beaker': 
        return <Beaker className="w-6 h-6 text-[#D6001C]" />;
      case 'Stethoscope': 
        return <Stethoscope className="w-6 h-6 text-[#D6001C]" />;
      default: 
        return <Hospital className="w-6 h-6 text-[#D6001C]" />;
    }
  };

  const regionDetails = {
    'Teshie Beach Road Campus': {
      facility: "DOC HEALTHCARE - Beach Road Campus",
      phone: "+233 55 734 7892",
      avgWaitTime: "5 minutes",
      distance: "Teshie Beach Road, Teshie, Ghana",
      servicesAvailable: "Accredited Pathology labs, Specialized Infertility & Ovarian reserve scans, 24/7 Clinical Triage, and Doorstep pharmacy delivery.",
      emergencyDirect: HOSPITAL_INFO.emergencyPhone
    },
    'Roman Junction OPD Hub': {
      facility: "DOC HEALTHCARE - Roman Junction OPD Hub",
      phone: "+233 55 734 7892",
      avgWaitTime: "8 minutes",
      distance: "Teshie Roman Junction opposite Bus Stop, Beach Road, Accra, Ghana",
      servicesAvailable: "Outpatient General Consultations, Comprehensive Annual Physicals, Fetal CTG and 7-day ambulatory Holter heart tracker wearer fitting.",
      emergencyDirect: HOSPITAL_INFO.emergencyPhone
    }
  };

  // Customized Services list for exact mockup match (6 Cards)
  const mockupServices = [
    {
      id: "emergency-care",
      name: "Emergency Care",
      icon: <ShieldAlert className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Level-1 emergency trauma care and round-the-clock intensive critical response unit.",
      keyOfferings: ["24/7 Red Code Trauma", "Cardiac Rhythm Defibrillation", "Critical Care Ambulance Service"],
      lead: "Dr. Michael Vance, MD"
    },
    {
      id: "surgery",
      name: "Surgery",
      icon: <Activity className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Prism sterile operating theaters conducting minimally invasive laparoscopy and major surgeries.",
      keyOfferings: ["Accredited Sterile Wings", "Post-Surgical Monitoring", "Anesthesiology Panel"],
      lead: "Dr. Arthur Pendelton, MBChB"
    },
    {
      id: "maternity",
      name: "Maternity",
      icon: <Baby className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Full-circle prenatal diagnostics, obstetric delivery suites, and post-natal midwife education.",
      keyOfferings: ["Quiet Birthing Suites", "4D Fetal Gestational Scan", "Pediatric Neonate Screening"],
      lead: "Dr. Alistair Reed, MBChB"
    },
    {
      id: "laboratory",
      name: "Laboratory",
      icon: <Beaker className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Automated pathology, bio-chemistry panels, AMH hormone testing, and infectious triage assays.",
      keyOfferings: ["Accredited Hormonal Profiling", "Rapid Malaria & PCR Diagnostics", "Confidential Blood Panels"],
      lead: "Dr. Florence Tandoh, PhD"
    },
    {
      id: "pharmacy",
      name: "Pharmacy",
      icon: <Hospital className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Fully stock accredited clinical therapeutics with localized 24hr doorstep bike delivery.",
      keyOfferings: ["Accredited Drug Dispensation", "24/7 Doorstep Delivery in Teshie", "Licensed Formulary Triage"],
      lead: "Pharm. Richard Osei, BPharm"
    },
    {
      id: "general-consultation",
      name: "General Consultation",
      icon: <Stethoscope className="w-6 h-6 text-[#D6001C]" />,
      shortDesc: "Comprehensive annual physicals, disease management protocols, and walk-in clinical diagnostics.",
      keyOfferings: ["Primary Family Medicine", "Infectious Disease Triage", "Chronic Wellness Counselings"],
      lead: "Dr. Sarah Jenkins, MD"
    }
  ];

  return (
    <div className="font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 py-16 lg:py-24 border-b border-slate-800" id="home-hero">
        
        {/* Full Bleed Background Image of OPD with nurses & patients and elegant dark gradient overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={opdHeroBg} 
            alt="DOC Healthcare Outpatient Department (OPD)" 
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
          {/* Smooth radial & linear overlays for pristine typography readability and hospital-grade modern look */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col - Hero Texts */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              {/* HEFRA Trust Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-red-950/50 border border-red-900/50 rounded-full text-[#FF3E55] text-xs font-bold uppercase tracking-wider backdrop-blur-md" id="hefra-badge">
                <CheckCircle className="w-3.5 h-3.5 text-[#FF3E55]" />
                <span>24-Hour Trauma Care &bull; Joint Commission Accredited</span>
              </div>

              {/* Mockup Specific Headline */}
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tight text-white leading-tight">
                Your Health,<br />
                <span className="text-[#FF3E55]">Our Priority</span><span className="text-[#FF3E55] animate-pulse">.</span>
              </h2>
              
              {/* Mockup Specific Subtext */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                24/7 compassionate and advanced medical care you can trust. At <strong className="text-white font-extrabold">{HOSPITAL_INFO.name}</strong>, we integrate board-certified consulting physicians, automated labs, and sterile surgeries to assure rapid, world-class diagnostics.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <button
                  id="hero-book-cta"
                  onClick={() => setCurrentPage('booking')}
                  className="w-full sm:w-auto px-8 py-4 text-xs font-black uppercase tracking-wider bg-[#D6001C] hover:bg-red-700 text-white rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
                
                <button
                  id="hero-learn-cta"
                  onClick={() => setCurrentPage('about')}
                  className="w-full sm:w-auto px-8 py-4 text-xs font-black uppercase tracking-wider border-2 border-white/20 text-slate-100 hover:text-white hover:border-red-500 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md bg-white/5"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-left max-w-lg mx-auto lg:mx-0">
                <div>
                  <h4 className="text-xl md:text-2xl font-black text-[#FF3E55] leading-none">24/7</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">Trauma Response</p>
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black text-[#FF3E55] leading-none">7 Days</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">Cardiac Holters</p>
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-black text-[#FF3E55] leading-none">6 Weeks</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">Ultrasound Academy</p>
                </div>
              </div>

            </div>

            {/* Right Col - High Quality Portrait Visual Panel */}
            <div className="lg:col-span-6 relative z-10" id="hero-right-visual">
              <div className="relative bg-slate-900/60 backdrop-blur-md rounded-3xl p-4 shadow-2xl border border-white/10 overflow-hidden">
                
                {/* Doctor generated photo wrapper */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-inner mb-4 bg-slate-950 border border-slate-800">
                  <img
                    src={heroPortraitImage}
                    alt="DOC Healthcare doctor consulting warmly with a patient"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-700"
                  />
                  
                  {/* Floating accreditation badge over photo */}
                  <div className="absolute top-3 left-3 bg-slate-900/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow border border-slate-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FF3E55]" />
                    <span className="text-[9px] font-black uppercase text-slate-100 tracking-wider">Level-1 Clinical Care Hub</span>
                  </div>
                </div>

                {/* Overlaid Active Status ribbon with direct action */}
                <div className="flex items-center justify-between p-3.5 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
                    <span className="font-extrabold text-[11px] text-red-400 uppercase tracking-widest">Trauma Desk Live</span>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('emergency')}
                    className="px-3 py-1.5 bg-[#D6001C] text-white text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    View ER status
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. EMERGENCY BANNER (HIGH VISIBILITY FULL-WIDTH RED STRIP) */}
      <section className="bg-[#D6001C] text-white py-5 shadow-lg relative z-20" id="home-emergency-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="p-2 bg-white/10 rounded-full animate-pulse">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-red-100 block">Critical Triage Ambulance Command</span>
                <h3 className="text-lg md:text-xl font-black tracking-tight mt-0.5">
                  24/7 Trauma Emergency Hotline: <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="underline hover:text-red-100">{HOSPITAL_INFO.emergencyPhone}</a>
                </h3>
              </div>
            </div>

            <a 
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              className="w-full md:w-auto text-center px-6 py-3 bg-white hover:bg-slate-50 text-[#D6001C] font-black uppercase text-xs tracking-widest rounded-full transition-all shadow-md shrink-0 flex items-center justify-center gap-1.5"
            >
              <Phone size={13} className="fill-[#D6001C]" />
              <span>Call Now</span>
            </a>

          </div>
        </div>
      </section>

      {/* 3. Quick Access Buttons Grid */}
      <section className="py-12 bg-slate-50" id="home-quick-access">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Direct Booking */}
            <button
              id="qa-book-btn"
              onClick={() => setCurrentPage('booking')}
              className="p-5 text-left bg-white hover:bg-rose-50/10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-slate-100 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D6001C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Calendar className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">Book Appointment</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-normal">Schedule consultations online in 2 minutes.</p>
            </button>

            {/* Meet Doctors */}
            <button
              id="qa-doctors-btn"
              onClick={() => setCurrentPage('doctors')}
              className="p-5 text-left bg-white hover:bg-rose-50/10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-slate-100 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-red-105 text-[#D6001C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">Meet Doctors</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-normal">Browse names and direct lines to our clinical consultants.</p>
            </button>

            {/* Emergency Info */}
            <button
              id="qa-emergency-btn"
              onClick={() => setCurrentPage('emergency')}
              className="p-5 text-left bg-white hover:bg-rose-50/10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-slate-100 group cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-xl bg-red-50 text-[#D6001C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-650 animate-ping"></span>
              </div>
              <h3 className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest font-sans">Trauma Status</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-normal">Real-time bed availability and diagnostic wait times.</p>
            </button>

            {/* Health Blog */}
            <button
              id="qa-services-btn"
              onClick={() => setCurrentPage('blog')}
              className="p-5 text-left bg-white hover:bg-rose-50/10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-slate-100 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D6001C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Hospital className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">Latest News</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-normal">Browse preventative medicine guidance &amp; updates.</p>
            </button>

          </div>
        </motion.div>
      </section>

      {/* QUICK HEALTH TIPS CAROUSEL */}
      <QuickHealthTips />

      {/* 4. CLINICAL SERVICES SECTION (GRID 6 CARDS WITH HOVER STATE: RED BORDER + SHADOW LIFT) */}
      <section className="py-20 bg-white" id="hospital-services">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full border border-red-100">
              Department Grid
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our World-Class Clinical Services
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Adhering to strict JCI quality standards. Hover over any department category to view emergency direct lines, core therapeutic offerings, and Lead medical specialists.
            </p>
          </div>

          {/* Grid of 6 Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockupServices.map((dept) => (
              <div
                key={dept.id}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:border-[#D6001C] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                onClick={() => setCurrentPage('services')}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#D6001C] flex items-center justify-center mb-6 border border-rose-100 group-hover:scale-105 transition-transform">
                    {dept.icon}
                  </div>
                  
                  <h3 className="text-lg font-extrabold text-slate-950 mb-2 font-sans tracking-tight">
                    {dept.name}
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                    {dept.shortDesc}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Key Offerings</span>
                    {dept.keyOfferings.map((serv, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D6001C]"></span>
                        <span>{serv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div className="text-[10px]">
                    <span className="text-slate-400 font-bold uppercase tracking-wider block">Lead Consultant</span>
                    <strong className="text-slate-800 font-extrabold block text-xs mt-0.5">{dept.lead}</strong>
                  </div>
                  
                  <div className="p-2 bg-red-50 text-[#D6001C] hover:bg-[#D6001C] hover:text-white rounded-xl transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('services')}
              className="inline-flex items-center gap-1.5 font-bold text-xs text-[#D6001C] hover:underline uppercase tracking-wider cursor-pointer"
            >
              <span>Explore all clinical diagnostics &amp; schedules</span>
              <ArrowRight size={14} className="animate-pulse" />
            </button>
          </div>

        </motion.div>
      </section>

      {/* 5. DOCTORS PREVIEW SECTION */}
      <section className="py-20 bg-slate-50" id="doctors-preview">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >

          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
                Professional Staff
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Expert Red-Line Practitioners</h2>
              <p className="text-xs text-slate-500 font-semibold">Meet our premier board-certified medical instructors and clinical diagnostic directors.</p>
            </div>
            <button
              onClick={() => setCurrentPage('doctors')}
              className="px-6 py-3 border border-slate-200 hover:border-[#D6001C] text-slate-700 hover:text-[#D6001C] text-xs font-bold uppercase tracking-wider rounded-full transition-all flex items-center gap-1.5 cursor-pointer bg-white"
            >
              <span>View All Doctors</span>
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Grid of First 4 Board Doctors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamPreview.map((doc) => {
              const url = teamPhotoUrl(doc.photo_path);
              return (
              <div
                key={doc.id}
                className="bg-white rounded-2.5xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                {/* Visual Avatar container */}
                <div className="p-6 bg-rose-50/30 flex justify-center border-b border-rose-50/50">
                  {url ? (
                    <img src={url} alt={doc.full_name} className="w-20 h-20 rounded-full object-cover border-2 border-red-50" />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-red-50 text-[#D6001C] flex items-center justify-center font-black text-xl border-2 border-red-50">
                      {doc.full_name.split(' ')[1] ? doc.full_name.split(' ')[1][0] : 'Dr'}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-4 text-center sm:text-left">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest font-black text-[#D6001C]">{doc.specialty}</span>
                    <h4 className="text-sm font-extrabold text-slate-900 mt-1 leading-snug">{doc.full_name}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{doc.qualification}</p>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                    {doc.bio}
                  </p>

                  <div className="pt-3 border-t border-slate-50 flex items-center justify-between gap-1.5 text-[10px] text-slate-500">
                    <span className="font-bold uppercase tracking-wider">Hrs: {doc.time_slot}</span>
                    <button
                      onClick={() => setCurrentPage('doctors')}
                      className="px-3 py-1.5 bg-rose-50 text-[#D6001C] hover:bg-[#D6001C] hover:text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

        </motion.div>
      </section>

      {/* 6. APPOINTMENT CTA SECTION (SPLIT LAYOUT: LEFT TEXT, RIGHT INTERACTIVE MINI SCHEDULE FORM) */}
      <section className="py-20 bg-white border-b border-rose-50" id="appointment-booking-cta">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 md:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#D6001C_1px,transparent_1px)] [background-size:24px_24px] opacity-5"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
              
              {/* Left Column Text details */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-[#D6001C] rounded-lg text-[10px] uppercase font-black tracking-widest">
                  <Sparkles size={12} />
                  <span>Interactive Real-time Schedulers</span>
                </span>
                
                <h3 className="text-3xl font-black tracking-tight font-sans">
                  Reserve Your Clinical Consultations File
                </h3>
                
                <p className="text-sm text-slate-300 leading-relaxed font-medium">
                  Select your corresponding medical department on the quick registration panel to secure high-urgency consulting, pathology diagnostics, or prenatal 4D scan slots today. Registered files bypass general front-desk triage queues.
                </p>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4.5 h-4.5 text-[#D6001C] shrink-0 mt-0.5" />
                    <span>Instant mobile SMS confirmation details with clinical directions</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4.5 h-4.5 text-[#D6001C] shrink-0 mt-0.5" />
                    <span>Free accredited pharmaceutical file registration</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4.5 h-4.5 text-[#D6001C] shrink-0 mt-0.5" />
                    <span>Licensed level-1 privacy protection of family diagnostic profiles</span>
                  </div>
                </div>
              </div>

              {/* Right Column Appt Mini Form */}
              <div className="lg:col-span-6 bg-white text-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
                <AnimatePresence mode="wait">
                  {!bookingSuccess ? (
                    <motion.form 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleMiniBookSubmit} 
                      className="space-y-4"
                    >
                      <div className="text-center sm:text-left border-b border-slate-100 pb-3">
                        <h4 className="text-base font-black uppercase text-slate-900 tracking-wide">Quick Consultation scheduler</h4>
                        <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Please provide core diagnostic details below</p>
                      </div>

                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-505 block tracking-wider">Patient Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                          placeholder="e.g. Ama Serwaa Mensah" 
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs font-semibold focus:border-[#D6001C] transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Phone */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-505 block tracking-wider">Active Phone Line</label>
                          <input 
                            type="tel" 
                            required
                            value={bookingForm.phone}
                            onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                            placeholder="e.g. +233 551 123 456" 
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs font-semibold focus:border-[#D6001C] transition-colors"
                          />
                        </div>

                        {/* Preferred Department Dropdown */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-505 block tracking-wider">Department Wards</label>
                          <select 
                            value={bookingForm.department}
                            onChange={(e) => setBookingForm({...bookingForm, department: e.target.value})}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs font-semibold focus:border-[#D6001C] transition-colors appearance-none"
                          >
                            <option>General Consultation</option>
                            <option>Emergency Care</option>
                            <option>Surgical Ward</option>
                            <option>Maternity &amp; Gestational</option>
                            <option>Integrated Pathology Lab</option>
                            <option> डोर-स्टेप Clinical Pharmacy</option>
                          </select>
                        </div>
                      </div>

                      {/* Date Select */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-505 block tracking-wider">Appointment Day</label>
                        <input 
                          type="date" 
                          required
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs font-semibold focus:border-[#D6001C] transition-colors"
                        />
                      </div>

                      {bookingError && (
                        <p className="text-[11px] text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl px-3 py-2 flex items-center gap-1.5">
                          <Info size={11} /> {bookingError}
                        </p>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={bookingSubmitting}
                        className="w-full py-3 bg-[#D6001C] hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest rounded-full transition-all shadow cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-wait"
                      >
                        <Calendar size={13} />
                        <span>{bookingSubmitting ? 'Sending…' : 'Confirm Appointment'}</span>
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6 space-y-4"
                    >
                      <div className="w-14 h-14 bg-red-50 text-[#D6001C] rounded-full flex items-center justify-center mx-auto border-4 border-red-50">
                        <CheckCircle size={28} className="animate-bounce" />
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-base font-black text-slate-900 uppercase tracking-wide">Request Received!</h4>
                        <p className="text-[11px] text-slate-500 font-medium">Hello <strong className="text-slate-800">{bookingForm.name}</strong>, your request was sent to DOC Diagnostics front desk.</p>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-left text-[11px] space-y-2">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-400">Department:</span>
                          <span className="text-slate-800">{bookingForm.department}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-400">Scheduled Date:</span>
                          <span className="text-slate-800">{bookingForm.date}</span>
                        </div>
                        <div className="flex justify-between font-semibold border-t border-slate-200 pt-2 text-[#D6001C]">
                          <span>Status:</span>
                          <span className="uppercase tracking-widest font-black">Pending Confirmation</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setBookingSuccess(false);
                          setBookingForm({ name: '', phone: '', department: 'General Consultation', date: '' });
                        }}
                        className="text-xs font-black uppercase text-[#D6001C] underline tracking-wider inline-block cursor-pointer hover:text-red-700"
                      >
                        Book another appointment
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* 7. LAtest HEALTH TIPS & NEWS SECTION (3 BLOG CARDS) */}
      <section className="py-20 bg-slate-50" id="home-news">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >

          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
              Clinical Journal
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Community Health &amp; Latest Updates
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              Read preventative tips, diagnostic innovations, and health guidelines compiled directly by our resident medical directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_ARTICLES.slice(0, 3).map((article) => (
              <div 
                key={article.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Decorative modern title illustration card */}
                  <div className="h-32 bg-gradient-to-br from-slate-900 to-slate-950 p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-xl"></div>
                    <span className="text-[9px] uppercase font-black text-[#D6001C] tracking-widest bg-white/10 backdrop-blur-xs px-2.5 py-1 rounded-lg w-fit">
                      {article.category || 'Clinical Advisory'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">{article.date}</span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h4 className="text-sm font-black text-slate-900 line-clamp-2 hover:text-[#D6001C] transition-colors leading-snug">
                      {article.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-50/50 mt-4 flex justify-between items-center text-[10px]">
                  <span className="text-slate-400 font-bold uppercase tracking-wider">By: {article.author}</span>
                  <button
                    onClick={() => setCurrentPage('blog')}
                    className="text-[#D6001C] font-black uppercase tracking-wider inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Read More</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </section>

      {/* 8. Patient Testimonials & Trust Stories */}
      <section className="py-20 bg-white" id="patient-stories">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >

          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
              Patient Testimonials
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Testimonials From Our Patients
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              Real healthcare recovery stories shared by patients who found advanced treatments under our medical consultants.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left side: Video Testimonial Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-lg relative overflow-hidden group border border-slate-800 transition-all duration-300" id="featured-video-testimonial">
              {!isVideoPlayerOpen ? (
                <>
                  <div 
                    className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity bg-cover bg-center" 
                    style={{ backgroundImage: `url(${amaraTestimonialImage})` }} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent pointer-events-none" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="bg-red-600 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      <span>Interactive Video Testimonial</span>
                    </span>
                    <span className="text-[10px] text-slate-350 font-mono bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md">
                      0:40 Mins
                    </span>
                  </div>

                  <div className="relative z-10 mt-16 mb-4 text-center">
                    <button
                      onClick={() => {
                        setIsVideoPlayerOpen(true);
                        setIsPlaying(true);
                        setCurrentTime(0);
                      }}
                      className="w-16 h-16 rounded-full bg-[#D6001C] hover:bg-red-700 hover:scale-105 active:scale-95 text-white flex items-center justify-center mx-auto transition-all shadow-lg group/btn cursor-pointer relative"
                      id="play-amara-video-btn"
                    >
                      <span className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping pointer-events-none" />
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </button>
                    <span className="text-[10px] text-red-400 font-extrabold uppercase tracking-widest block mt-4 animate-pulse">
                      Click to Watch Amara's Story
                    </span>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/10 text-left">
                    <h3 className="text-xs font-extrabold tracking-tight text-white leading-relaxed italic">
                      "The neonatal and maternity suites at Beach Road felt like home... Highly recommended!"
                    </h3>
                    <div className="flex items-center gap-2.5 mt-3">
                      <div className="w-8 h-8 rounded-full bg-red-605 text-white text-[10px] font-black flex items-center justify-center">
                        AM
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-white">Amara Mensah</h4>
                        <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">
                          Maternity Care &bull; Teshie, Ghana
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="relative z-10 flex flex-col justify-between h-full min-h-[420px]" id="inline-video-feed-container">
                  {/* Streaming Header */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-650 animate-ping shrink-0" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Stream: Patient Testimonial</span>
                    </div>
                    <button
                      onClick={() => {
                        setIsVideoPlayerOpen(false);
                        setIsPlaying(false);
                      }}
                      className="p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Reset Stream"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {/* Simulated screen view */}
                  <div className="my-3 aspect-video rounded-xl overflow-hidden relative border border-slate-800 bg-black flex items-center justify-center">
                    <img 
                      src={amaraTestimonialImage} 
                      alt="Amara Story Stream"
                      className="w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

                    {!isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <button 
                          onClick={() => setIsPlaying(true)}
                          className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center scale-100 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                        >
                          <Play size={16} className="fill-slate-950 ml-0.5" />
                        </button>
                      </div>
                    )}

                    {/* Live captions */}
                    <div className="absolute bottom-2 inset-x-2 text-center px-2 pointer-events-none">
                      <p className="bg-black/85 backdrop-blur-xs text-white px-2.5 py-1 rounded-md text-[9px] font-semibold tracking-wide leading-relaxed border border-white/10">
                        {getSubtitles(currentTime)}
                      </p>
                    </div>

                    {isMuted && (
                      <div className="absolute top-2 right-2 bg-black/70 px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-wider text-red-400 flex items-center gap-1 border border-red-950/20">
                        <VolumeX size={8} />
                        <span>MUTED</span>
                      </div>
                    )}
                  </div>

                  {/* Seek Bar progress timeline */}
                  <div className="space-y-2 pt-1 border-t border-white/5">
                    <div className="relative h-1 w-full bg-slate-800 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const ratio = clickX / rect.width;
                      setCurrentTime(Math.round(ratio * 40));
                    }}>
                      <div 
                        className="absolute h-full bg-[#D6001C] rounded-full transition-all duration-300" 
                        style={{ width: `${(currentTime / 40) * 100}%` }}
                      />
                    </div>

                    {/* Timeline digits and controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <button 
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="p-1 hover:bg-white/5 rounded text-white transition-colors cursor-pointer"
                        >
                          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                        </button>

                        <button 
                          onClick={() => setCurrentTime(0)}
                          className="p-1 hover:bg-white/5 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
                          title="Restart"
                        >
                          <RotateCcw size={12} />
                        </button>

                        <button 
                          onClick={() => setIsMuted(!isMuted)}
                          className="p-1 hover:bg-white/5 rounded text-white transition-colors cursor-pointer"
                        >
                          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                        </button>

                        <span className="font-mono text-[9px] text-slate-400">
                          0:{currentTime < 10 ? `0${currentTime}` : currentTime} / 0:40
                        </span>
                      </div>

                      {/* Speed Controller */}
                      <div className="flex gap-1">
                        {[1, 1.5, 2].map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setPlaybackSpeed(sz)}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                              playbackSpeed === sz 
                                ? 'bg-red-650 text-white' 
                                : 'bg-slate-800 text-slate-500 hover:bg-slate-750'
                            }`}
                          >
                            {sz}x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Patient status summary inside card */}
                  <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 mt-3 text-left space-y-2">
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-slate-500 uppercase font-bold tracking-wider">Patient Profile</span>
                      <strong className="text-slate-200">Amara Mensah, 29 Yrs</strong>
                    </div>
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-slate-500 uppercase font-bold tracking-wider">Recovery Status</span>
                      <span className="px-1.5 py-0.2 bg-emerald-950 text-emerald-400 border border-emerald-900 rounded font-black text-[8px] uppercase tracking-wider">
                        Verified Recovered
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-snug font-normal bg-black/45 p-1.5 rounded-md">
                      Admitted at Teshie Beach Road Obstetrics. Hypertensive levels stabilized within 4 hours. Perfect newborn delivery.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right side: Standard grid of reviews */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-50 border border-slate-100 p-6 rounded-3xl flex flex-col justify-between shadow-xs relative text-left"
                >
                  {/* Large quote mark */}
                  <span className="absolute top-4 right-6 text-red-200/20 font-serif text-6xl leading-none font-extrabold pointer-events-none">
                    “
                  </span>

                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-0.5 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400" />
                      ))}
                    </div>
                    
                    <p className="text-xs text-slate-600 italic leading-relaxed">
                      "{t.text}"
                    </p>
                  </div>

                  <div className="border-t border-slate-200/50 pt-4 mt-6 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 text-[#D6001C] flex items-center justify-center font-extrabold text-xs">
                      {t.name[0]} {t.name.split(' ')[1] ? t.name.split(' ')[1][0] : ''}
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-950">
                        {t.name}
                      </h4>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                        {t.role || 'Patient'} &bull; {t.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </section>

      {/* 9. Live Hours & Location Preview (Trust indicators) */}
      <section className="py-16 bg-slate-50 border-t border-slate-100" id="hours-and-locations">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left - Campus locations */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-950">
                Our Campus Infrastructure
              </h3>
              
              <div className="space-y-4">
                {HOSPITAL_INFO.locations.map((loc, idx) => (
                  <div 
                    key={idx}
                    className="p-5 bg-white border border-slate-100 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-xs transition-shadow"
                  >
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-[#D6001C] flex items-center gap-1.5">
                        <MapPin size={16} />
                        {loc.name}
                      </h4>
                      <p className="text-xs text-slate-600 font-medium">
                        {loc.address}
                      </p>
                    </div>
                    
                    <div className="flex flex-col items-start sm:items-end shrink-0">
                      <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Campus Line</span>
                      <a href={`tel:${loc.phone}`} className="text-sm font-extrabold text-slate-850 hover:underline">
                        {loc.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/15 flex gap-3 text-xs text-slate-700 font-semibold">
                <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-normal">
                  <strong>DOC HEALTHCARE Clinical Quality Standards:</strong> All diagnostic systems, surgical theatres, and laboratory centers operate with state-of-the-art medical equipment under trained instructors, board-certified surgeons, and licensed practitioners.
                </p>
              </div>

            </div>

            {/* Right - General hours */}
            <div className="lg:col-span-5 bg-white border border-slate-100 p-6 rounded-2.5xl shadow-sm space-y-6">
              <div className="flex items-center gap-2">
                <Clock className="text-[#D6001C] w-5 h-5" />
                <h3 className="text-lg font-bold text-slate-950 uppercase tracking-wide">
                  Clinical Operational Hours
                </h3>
              </div>

              <div className="space-y-4 divide-y divide-slate-100">
                {HOSPITAL_INFO.workingHours.map((wh, idx) => (
                  <div key={idx} className={`pt-4 first:pt-0 flex justify-between text-xs`}>
                    <span className="font-extrabold text-slate-800 uppercase tracking-wide">
                      {wh.days}
                    </span>
                    <span className="text-slate-500 font-semibold text-right">
                      {wh.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-red-50 rounded-xl text-center">
                <span className="text-[10px] text-[#D6001C] font-black uppercase tracking-wider block">Have an emergency call now</span>
                <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="text-lg font-black text-[#D6001C] inline-flex items-center gap-1.5 hover:underline mt-1">
                  <Phone size={18} />
                  <span>{HOSPITAL_INFO.emergencyPhone}</span>
                </a>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

    </div>
  );
}
