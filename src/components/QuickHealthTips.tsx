import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Activity, 
  Droplet, 
  Clock, 
  Baby, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Lightbulb, 
  Sparkles, 
  Play, 
  Pause,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HealthTip {
  id: number;
  category: 'Hydration' | 'Cardiology' | 'Nutrition' | 'Sleep & Rest' | 'Maternity' | 'General Wellness';
  title: string;
  hint: string;
  detail: string;
  metric?: string;
  metricLabel?: string;
  source: string;
}

const HEALTH_TIPS: HealthTip[] = [
  {
    id: 1,
    category: 'Hydration',
    title: 'Hydration Tactics Under High Heat',
    hint: 'Sip gradually rather than gulping down cold volumes.',
    detail: 'Drinking 8-10 glasses (approx 2.5L) of water daily ensures optimal blood viscosity, kidney functions, and smooth joint operations, especially during high UV index days in Accra.',
    metric: '2.5L',
    metricLabel: 'Daily Target',
    source: 'DOC Preventive Command'
  },
  {
    id: 2,
    category: 'Cardiology',
    title: 'Silent Heart Rate Triage Checks',
    hint: 'Always rest 5 minutes calmly before measuring.',
    detail: 'Checking your blood pressure monthly acts as an active early defense scan against silent arterial strain. Normal reference standards stay ideally under 120/80 mmHg.',
    metric: '120/80',
    metricLabel: 'BP Reference',
    source: 'WHO Cardiovascular Standards'
  },
  {
    id: 3,
    category: 'Sleep & Rest',
    title: 'Optimizing Your Cognitive Recovery Cycles',
    hint: 'Limit device screens 30 mins before lights out.',
    detail: 'An uninterrupted 7-8 hours resting phase allows the glymphatic pathway to clear protein metabolic wastes, fostering long-term cardiovascular health and micro-tissue repairs.',
    metric: '7-8h',
    metricLabel: 'Ideal Sleep',
    source: 'DOC Neurological Wellness'
  },
  {
    id: 4,
    category: 'Maternity',
    title: 'Prenatal Imaging & Monitoring Integrity',
    hint: 'Map scan phases together with midwife guides.',
    detail: 'Midway ultrasound studies between weeks 18-22 play a critical role in early neonatal checks, confirming healthy anatomical development and reassuring the expectant mother.',
    metric: 'W18-22',
    metricLabel: 'Scan Window',
    source: 'DOC Beach Road OB/GYN Unit'
  },
  {
    id: 5,
    category: 'Nutrition',
    title: 'Micro-Nutrient Reserves & Anti-Oxidation',
    hint: 'Pick locally sourced, seasonal ripe fruits.',
    detail: "Adding vitamin C-rich local treats like papayas or red bell peppers to your diet boosts immune white cell functions and accelerates wound recovery speeds natively.",
    metric: '90mg',
    metricLabel: 'Vitamin C RDA',
    source: 'Clinical Nutrition Board'
  },
  {
    id: 6,
    category: 'General Wellness',
    title: 'Preventative Ergonomics & Muscle Tensions',
    hint: 'Keep computer displays at eye level.',
    detail: 'Every 45-60 minutes spent sitting, stand up to do a 2-minute active stretch. This instantly restores spinal posture alignment and prevents fluid gathering in lower limbs.',
    metric: '45m',
    metricLabel: 'Sitting Limit',
    source: 'Physical Therapy Board'
  }
];

const TICKER_MINI_TIPS = [
  "BP checks save lives - check yours monthly for early diagnosis.",
  "Avoid sleeping next to active screens to protect circadian rhythm.",
  "Maternity scans are HEFRA-certified and safe at all DOC desks.",
  "Unsaturated fats like avocados and nuts lower bad cholesterol.",
  "Clean hands for full 20 seconds halts common viral spread.",
  "Reducing daily salt offsets hypertension risks by up to 25%."
];

export default function QuickHealthTips() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const timerRef = useRef<any>(null);

  const categories = ['All', ...Array.from(new Set(HEALTH_TIPS.map(tip => tip.category)))];

  const filteredTips = activeCategory === 'All' 
    ? HEALTH_TIPS 
    : HEALTH_TIPS.filter(tip => tip.category === activeCategory);

  // Set index safely whenever the category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  // Handle automatic rotation
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (isPlaying && filteredTips.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % filteredTips.length);
      }, 5500); // Rotate every 5.5s
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex, filteredTips]);

  const handlePrev = () => {
    if (filteredTips.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredTips.length) % filteredTips.length);
  };

  const handleNext = () => {
    if (filteredTips.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredTips.length);
  };

  const currentTip = filteredTips[currentIndex] || HEALTH_TIPS[0];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Hydration': return <Droplet className="w-5 h-5 text-sky-500" />;
      case 'Cardiology': return <Heart className="w-5 h-5 text-red-500" />;
      case 'Nutrition': return <Activity className="w-5 h-5 text-amber-500" />;
      case 'Sleep & Rest': return <Clock className="w-5 h-5 text-indigo-500" />;
      case 'Maternity': return <Baby className="w-5 h-5 text-rose-500" />;
      default: return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 overflow-hidden font-sans" id="quick-health-tips-carousel-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Grid */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div className="text-left space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-red-50 dark:bg-red-950 border border-red-100 dark:border-red-900 text-[#D6001C] text-[10px] font-black uppercase tracking-widest leading-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6001C] animate-pulse" />
              Interactive Health Desk
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Quick Health Tips &amp; Triage Guides
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
              Preventative clinical actions designed by DOC specialists to support safe physical therapy, obstetric comfort, and heart health daily.
            </p>
          </div>

          {/* Autoplay toggling button */}
          <div className="flex items-center gap-3 self-end md:self-auto bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-xs">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                isPlaying 
                  ? 'bg-red-50 text-[#D6001C] dark:bg-red-950/40' 
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
              id="autocycled-switch-btn"
            >
              {isPlaying ? (
                <>
                  <Pause size={12} className="text-[#D6001C]" />
                  <span>Auto-Cycled</span>
                </>
              ) : (
                <>
                  <Play size={12} className="text-slate-550" />
                  <span>Paused</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Category filtering chips */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-[#D6001C] text-white border-[#D6001C] shadow-md shadow-red-500/10'
                  : 'bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-300 border-slate-200/70 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
              id={`tip-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Central Rotating Card Showcase */}
        {filteredTips.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-150 dark:border-slate-800 text-center text-slate-400 max-w-lg mx-auto">
            <AlertCircle size={32} className="mx-auto mb-3 text-red-400" />
            <p className="text-xs font-bold font-mono">NO ACTIVE TIPS FOR SELECTED REGISTRY</p>
          </div>
        ) : (
          <div className="relative max-w-4xl mx-auto" id="interactive-tip-card-outer">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTip.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow-sm p-6 sm:p-8 md:p-10 flex flex-col md:flex-row justify-between gap-8 relative overflow-hidden"
              >
                {/* Visual Background Stamp */}
                <div className="absolute top-0 right-0 p-8 leading-none text-[150px] font-black text-slate-50 dark:text-slate-950 font-serif opacity-35 dark:opacity-30 pointer-events-none uppercase">
                  {currentTip.category[0]}
                </div>

                <div className="space-y-6 max-w-xl text-left relative z-10 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                        {getCategoryIcon(currentTip.category)}
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-[#D6001C] font-mono">
                        {currentTip.category}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-sans text-slate-900 dark:text-white leading-tight">
                      {currentTip.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                      {currentTip.detail}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] bg-red-50 dark:bg-red-950/40 text-[#D6001C] px-2 py-0.5 rounded-sm font-black font-mono">HINT</span>
                    <p className="text-[10.5px] italic text-slate-450 dark:text-slate-450 font-medium">
                      "{currentTip.hint}"
                    </p>
                  </div>
                </div>

                {/* Metric + Citation Side block */}
                {currentTip.metric && (
                  <div className="shrink-0 flex flex-col justify-between items-start md:items-end w-full md:w-44 p-5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl relative z-10 self-stretch">
                    <div className="space-y-1 text-left md:text-right w-full">
                      <p className="text-[9px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                        {currentTip.metricLabel || 'CLINICAL INDICATOR'}
                      </p>
                      <h4 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#D6001C] font-mono">
                        {currentTip.metric}
                      </h4>
                    </div>

                    <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 w-full text-left md:text-right mt-6">
                      <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase block">Certified Source</span>
                      <strong className="text-[10px] text-slate-650 dark:text-slate-300 block font-semibold leading-tight">
                        {currentTip.source}
                      </strong>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Slider navigations floating or aligned */}
            <div className="flex justify-between items-center mt-6">
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 hover:border-[#D6001C] hover:text-[#D6001C] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95"
                  title="Previous Tip"
                  id="tip-prev-btn"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 hover:border-[#D6001C] hover:text-[#D6001C] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95"
                  title="Next Tip"
                  id="tip-next-btn"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Ticking dots index indicators */}
              <div className="flex items-center gap-1.5">
                {filteredTips.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      index === currentIndex 
                        ? 'w-6 bg-[#D6001C]' 
                        : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                    title={`Slide to tip ${index + 1}`}
                    id={`tip-indicator-dot-${index}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Infinite scrolling ticker band */}
      <div className="mt-14 w-full bg-red-650 dark:bg-red-950 py-3 relative border-y border-red-700/30 overflow-hidden flex" id="quick-tips-endless-ticker-tape">
        <div className="animate-marquee whitespace-nowrap flex gap-10 text-white font-mono text-[10.5px] font-bold uppercase tracking-widest shrink-0 select-none">
          {TICKER_MINI_TIPS.map((tip, index) => (
            <span key={index} className="flex items-center gap-3">
              <Sparkles size={11} className="text-amber-300 animate-pulse" />
              <span>{tip}</span>
            </span>
          ))}
        </div>
        {/* Mirror the marquee to ensure a continuous endless scroll illusion */}
        <div className="animate-marquee whitespace-nowrap flex gap-10 text-white font-mono text-[10.5px] font-bold uppercase tracking-widest shrink-0 select-none ml-10" aria-hidden="true">
          {TICKER_MINI_TIPS.map((tip, index) => (
            <span key={index} className="flex items-center gap-3">
              <Sparkles size={11} className="text-amber-300 animate-pulse" />
              <span>{tip}</span>
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}
