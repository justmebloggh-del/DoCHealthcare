import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Heart, 
  Eye, 
  Target, 
  Sparkles, 
  Clock, 
  CheckCircle, 
  Info,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  X,
  Video,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const drVanceAboutVideo = '/images/dr-vance-about.jpg';

export default function AboutView() {
  // Automated Video Player State for Dr. Vance
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  useEffect(() => {
    let interval: any = null;
    if (isPlaying && isVideoPlayerOpen) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 35) {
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

  useEffect(() => {
    if (isVideoPlayerOpen) {
      setIsPlaying(true);
    }
  }, [isVideoPlayerOpen]);

  const getSubtitles = (time: number) => {
    if (time >= 0 && time < 6) {
      return "Greetings! I'm Dr. Michael Vance, Lead Orthopedic Specialist & Clinical Director at DOC Healthcare Accra.";
    } else if (time >= 6 && time < 13) {
      return "Every single day we serve our beloved Accra community with a 24-Hour open diagnostic unit and scan hub.";
    } else if (time >= 13 && time < 20) {
      return "Our mission is built around early, reliable preventative care, ensuring active diagnostics stays affordable.";
    } else if (time >= 20 && time < 28) {
      return "Whether you walk in at Beach Road or Roman Junction, we look forward to getting you on a perfect recovery track.";
    } else if (time >= 28 && time <= 35) {
      return "Thank you for trusting DOC Healthcare. We are deeply proud and honored to watch over you and your loved ones.";
    }
    return "";
  };

  const leadershipTeam = [
    {
      name: "Dr. Florence Tandoh",
      role: "Lead Clinical Pathologist & Screenings Director",
      qualification: "MBChB, PhD in Pathology & Gyne-oncology (University of Ghana)",
      bio: "Dr. Florence Tandoh is a passionate advocate for preventive medicine and early detection in Ghana. She oversees our comprehensive hormonal diagnostic panels and heads the low-cost cervical cancer HPV DNA and Pap smear operations.",
      image: "pathology_director"
    },
    {
      name: "Prof. Kenneth Addo",
      role: "Clinical Scan Academy Dir. & Lead OB/GYN Educator",
      qualification: "MBChB (KNUST), FGCPS Obstetric Ultrasonography Master Trainer",
      bio: "Prof. Kenneth Addo is the pioneer of our intensive 6-week hands-on basic OB/GYN scan academy. He is highly passionate about equipping nurses, midwives, and recent graduates with critical live-saving prenatal imaging skills.",
      image: "academy_director"
    },
    {
      name: "Dr. Fred Apaloo",
      role: "Chief Cardiologist & Rhythm Diagnostics Officer",
      qualification: "MD, Senior Cardiological Rhythm Specialist",
      bio: "Dr. Fred Apaloo brings 14 years of cardiovascular experience to DOC Healthcare. He guides our ambulatory ECG unit, organizing lightweight, cordless 7-day wearable Holter fittings for accurate arrhythmia detection.",
      image: "cardio_director"
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Founding at Roman Junction, Teshie",
      desc: "DOC Healthcare opened its first mini-clinic with a dedication to reliable basic health checks (BP, weight, BMI) and rapid laboratory tests for malaria and typhoid."
    },
    {
      year: "2022",
      title: "Beach Road OPD & Lab Hub Expansion",
      desc: "Constructed our multi-specialty wellness, pathology, and hormone diagnostics facility on Teshie Beach Road to accommodate growing neighborhood medical needs."
    },
    {
      year: "2024",
      title: "Launch of the Clinical Scan Academy",
      desc: "Inaugurated a state-of-the-art 6-week hands-on ultrasound clinical course, equipping midwives, doctors, and nurses with critical gestational scan capabilities."
    },
    {
      year: "2026",
      title: "24/7 Digital Health & Doorstep Pharmacy Delivery",
      desc: "Successfully launched 24 Hours doorstep drug deliveries across Teshie and Roman Junction neighborhoods to guarantee medication access any time, day or night."
    }
  ];

  return (
    <div className="font-sans space-y-20 pb-16">
      
      {/* Hero Banner with beautiful Red Accent line */}
      <div className="relative text-center py-16 bg-slate-50 border-b border-rose-50">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-[10px] uppercase tracking-widest font-black text-[#D6001C] bg-red-50 px-3.5 py-1 rounded-full border border-red-100">
            About DOC Healthcare
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mt-3">
            Accredited Clinical Excellence &amp; Community Trust
          </h2>
          <div className="w-24 h-1.5 bg-[#D6001C] mx-auto mt-5 rounded-full shadow-sm animate-pulse"></div>
        </div>
      </div>

      {/* 1. Introductory Hero info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-extrabold text-[#D6001C] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pioneering Quality Preventive &amp; Diagnostic Care in Teshie
            </h2>
            <p className="text-sm text-slate-705 dark:text-slate-350 leading-relaxed">
              DOC Healthcare is an accredited clinical and lab diagnostic facility operating in the heart of Teshie, Accra. Established with the core goal of delivering reliable, quality, and highly affordable care directly to individuals and corporate organizations, we have earned a stellar reputation for excellence.
            </p>
            <p className="text-sm text-slate-605 dark:text-slate-350 leading-relaxed">
              We specialize in complex reproductive medicine (hormone profiling FSH/LH/AMH), cardiac rhythm tracking (7-day portable Holter ambulatory testing), fetal wellbeing checks, and medical training. No matter the season, our Roman Junction mini-clinic remains open 24 Hours.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-xl border border-rose-50/50">
                <h4 className="text-xl font-black text-[#D6001C]">24/7</h4>
                <p className="text-[10px] uppercase font-bold text-slate-500 mt-1">Pharmacy &amp; Mini-Clinic Open</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-rose-50/50">
                <h4 className="text-xl font-black text-[#D6001C]">6 Weeks</h4>
                <p className="text-[10px] uppercase font-bold text-slate-500 mt-1">Scan Training Duration</p>
              </div>
            </div>
          </div>

          {/* Interactive Cinematic Doctor Video Spot Card */}
          <div className="lg:col-span-6 relative" id="about-featured-video-spot">
            {!isVideoPlayerOpen ? (
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 aspect-video md:aspect-[4/3] rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden group border border-slate-200/10">
                <div 
                  className="absolute inset-0 opacity-45 group-hover:opacity-55 transition-opacity bg-cover bg-center" 
                  style={{ backgroundImage: `url(${drVanceAboutVideo})` }} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent pointer-events-none" />
                
                <div className="relative z-10 flex justify-between items-start">
                  <span className="bg-red-650 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    <span>Interactive Case Guide</span>
                  </span>
                  <span className="text-[10px] text-slate-300 font-mono bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md">
                    0:35 Mins
                  </span>
                </div>

                <div className="relative z-10 my-4 text-center">
                  <button
                    onClick={() => {
                      setIsVideoPlayerOpen(true);
                      setIsPlaying(true);
                      setCurrentTime(0);
                    }}
                    className="w-16 h-16 rounded-full bg-[#D6001C] hover:bg-red-700 hover:scale-105 active:scale-95 text-white flex items-center justify-center mx-auto transition-all shadow-lg group/btn cursor-pointer relative"
                    id="play-vance-video-btn"
                  >
                    <span className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping pointer-events-none" />
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </button>
                  <span className="text-[10px] text-red-400 font-extrabold uppercase tracking-widest block mt-4 animate-pulse">
                    Watch Dr. Vance In Action
                  </span>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 text-left">
                  <h3 className="text-xs font-semibold tracking-tight text-white leading-relaxed italic">
                    "Every patient deserves an early, highly affordable, and extremely accurate diagnostic evaluation..."
                  </h3>
                  <div className="flex items-center gap-2.5 mt-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-650 text-white text-[10px] font-black flex items-center justify-center">
                      MV
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-white">Dr. Michael Vance, MD</h4>
                      <p className="text-[9px] text-slate-350 uppercase font-bold tracking-wider">
                        Chief Clinical Officer &bull; Accra, Ghana
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[440px]" id="inline-vance-player-container">
                {/* Header Bar */}
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-655 animate-ping shrink-0" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Walkthrough: DOC Operations</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsVideoPlayerOpen(false);
                      setIsPlaying(false);
                    }}
                    className="p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Stop Stream"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Subtitle Monitor View */}
                <div className="my-3 aspect-video bg-black rounded-xl overflow-hidden relative border border-slate-800 flex items-center justify-center">
                  <img 
                    src={drVanceAboutVideo} 
                    alt="Dr Vance Clip"
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <button 
                        onClick={() => setIsPlaying(true)}
                        className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center scale-100 hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow"
                      >
                        <Play size={16} className="fill-slate-950 ml-0.5" />
                      </button>
                    </div>
                  )}

                  {/* Subtitles Overlay */}
                  <div className="absolute bottom-2 inset-x-2 text-center px-2 pointer-events-none">
                    <p className="bg-black/80 backdrop-blur-xs text-white px-2.5 py-1 rounded-md text-[9px] font-semibold leading-relaxed border border-white/10 tracking-wide max-w-sm mx-auto">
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

                {/* Progress Timeline */}
                <div className="space-y-2 pt-1 border-t border-white/5">
                  <div className="relative h-1 w-full bg-slate-800 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const ratio = clickX / rect.width;
                    setCurrentTime(Math.round(ratio * 35));
                  }}>
                    <div 
                      className="absolute h-full bg-[#D6001C] rounded-full transition-all duration-300" 
                      style={{ width: `${(currentTime / 35) * 100}%` }}
                    />
                  </div>

                  {/* Timeline buttons */}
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
                        title="Restart Walkthrough"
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
                        0:{currentTime < 10 ? `0${currentTime}` : currentTime} / 0:35
                      </span>
                    </div>

                    {/* Speed Controls */}
                    <div className="flex gap-1">
                      {[1, 1.5, 2].map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setPlaybackSpeed(sz)}
                          className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                            playbackSpeed === sz 
                              ? 'bg-red-655 text-white' 
                              : 'bg-slate-800 text-slate-500 hover:bg-slate-755'
                          }`}
                        >
                          {sz}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Operations & Clinical notes inside card */}
                <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 mt-3 text-left space-y-1.5">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="text-slate-500 uppercase font-bold tracking-wider">Clinical Speciality</span>
                    <strong className="text-slate-300">Arthroplasty & Diagnostic scans</strong>
                  </div>
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="text-slate-500 uppercase font-bold tracking-wider">Licencing Board</span>
                    <span className="px-1.5 py-0.2 bg-red-950 text-red-400 border border-red-900 rounded font-black text-[8px] uppercase tracking-wider">
                      HEFRA CERTIFIED 2026/2027
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug font-normal bg-black/40 p-1.5 rounded">
                    Overseen by Lead Director Dr. Michael Vance. Walk-ins open for 24-Hour urgent diagnosis across both Accra clinic campuses.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 2. Mission, Vision, Values */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16" id="about-mvv">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <h3 className="text-2xl font-extrabold text-slate-905 dark:text-white">Our Driving Purpose</h3>
            <p className="text-xs text-amber-500 dark:text-amber-400 font-medium font-mono uppercase tracking-wider">Reliable Diagnostics, Comprehensive Screenings</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Mission */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-slate-905 dark:text-white uppercase tracking-wider mb-2">Our Mission</h4>
              <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed">
                To provide quality, highly affordable, and extremely accurate diagnostic evaluations, drug delivery, and hands-on professional medical training to secure our Teshie community footprint.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <div className="w-10 h-10 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-6">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-slate-905 dark:text-white uppercase tracking-wider mb-2">Our Vision</h4>
              <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed">
                To stand as Ghana's most localized, rapid, and compassionate outpatient screening, ob/gyn wellness scan, and continuous training center with robust community partnerships.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-slate-905 dark:text-white uppercase tracking-wider mb-2">Our Values</h4>
              <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed">
                We are anchored in accuracy of diagnostic details, compassionate pricing structures, professional medical instruction, absolute confidentiality, and round-the-clock reliability.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Hospital History Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-history">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full">
              Our Journey
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-955 dark:text-white tracking-tight">
              Development &amp; Milestones
            </h3>
            <p className="text-xs text-slate-605 dark:text-slate-400 leading-normal">
              DOC Healthcare grew from its original local mini-clinic focus into Teshie's premier diagnostic path labs and ob/gyn imaging training center.
            </p>
          </div>

          <div className="lg:col-span-8 relative pl-4 border-l-2 border-emerald-100 dark:border-slate-800 space-y-10">
            {milestones.map((ms, idx) => (
              <div key={idx} className="relative group">
                {/* Node circle overlay indicator */}
                <span className="absolute -left-[25px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-500 group-hover:bg-emerald-500 transition-colors"></span>
                
                <span className="text-sm font-extrabold font-mono text-emerald-600 dark:text-emerald-450 block">
                  {ms.year}
                </span>
                
                <h4 className="text-base font-extrabold text-slate-905 dark:text-white mt-1">
                  {ms.title}
                </h4>
                
                <p className="text-xs text-slate-605 dark:text-slate-400 mt-1 max-w-xl animate-fade-in">
                  {ms.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Leadership Team Section */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16" id="about-leadership">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-16">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full">
              Advisors &amp; Chiefs
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-955 dark:text-white">Our Executive Leadership</h3>
            <p className="text-xs text-slate-605 dark:text-slate-400 font-medium">Experienced healthcare professionals leading diagnostics, scan education, and patient welfare systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((leader, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-slate-900 rounded-2.5xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Top Banner Accent */}
                <div className="h-3 bg-gradient-to-r from-emerald-500 to-teal-605"></div>
                
                <div className="p-6 space-y-4">
                  {/* Avatar box */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-teal-955 text-emerald-700 dark:text-emerald-305 flex items-center justify-center font-black text-sm">
                      {leader.name.split(' ')[1] ? leader.name.split(' ')[1][0] : 'L'}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-905 dark:text-white">{leader.name}</h4>
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest leading-none mt-0.5">{leader.role}</p>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <span className="text-slate-400 font-extrabold text-[9px] block uppercase tracking-wider">Academic Qualifications</span>
                    <p className="font-semibold text-slate-705 dark:text-slate-350 leading-snug">
                      {leader.qualification}
                    </p>
                  </div>

                  <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-805">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
