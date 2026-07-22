import React, { useState } from 'react';
import { Page, AmbulanceRequest } from '../types';
import { HOSPITAL_INFO } from '../data';
import { submitAmbulanceRequest } from '../lib/publicForms';
import {
  Phone,
  AlertTriangle,
  Activity,
  Heart,
  AlertOctagon,
  LifeBuoy
} from 'lucide-react';

interface EmergencyViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function EmergencyView({ setCurrentPage }: EmergencyViewProps) {
  
  // Ambulance request form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationRegion, setLocationRegion] = useState('');
  const [landmark, setLandmark] = useState('');
  const [emergencyType, setEmergencyType] = useState('');
  const [notes, setNotes] = useState('');

  // Status
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dispatchedTicket, setDispatchedTicket] = useState<AmbulanceRequest | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const emergencyGuidelines = [
    {
      title: "Sudden High Pediatric Fever (Malaria/Chills)",
      icon: <Activity className="w-5 h-5 text-emerald-600" />,
      steps: [
        "Unclothe the child immediately. Do NOT cover a feverish child with heavy blankets, as this traps heat.",
        "Perform a tepid sponge bath: Use lukewarm tap water (never cold ice water) with a soft towel to wipe head, armpits, and groin.",
        "Ensure fluid intake (water, ORS, or breastmilk) to prevent rapid dehydration.",
        "Administer paracetamol syrup ONLY if dosage history is known, and rush to the nearest outpatient DOC HEALTHCARE branch."
      ]
    },
    {
      title: "Maternal Labour & Delivery Crisis",
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      steps: [
        "Keep the expectant mother lying on her left side if possible, keeping her warm and comfortable.",
        "Monitor contraction frequencies (minutes apart). If waters break, inspect for discoloration.",
        "Do NOT force the mother to hold back. Keep clean towels nearby.",
        "Call our Obstetrics dispatcher hotline immediately while preparing the mother's antenatal (ANC) yellow card."
      ]
    },
    {
      title: "Road Accident & Severe Bleeding Trauma",
      icon: <AlertOctagon className="w-5 h-5 text-red-650 text-rose-600" />,
      steps: [
        "Ensure the emergency scene is safe before approaching the patient.",
        "Apply firm, continuous direct pressure to the bleeding wound using a clean cloth, sterile gauze, or gloved hand.",
        "Elevate the bleeding limb above heart level if no fractures of the spine are suspected.",
        "Do not remove heavily saturated dressings; apply fresh ones directly on top to protect clotting."
      ]
    },
    {
      title: "Sudden Chest Pain / Cardiac Resuscitation",
      icon: <LifeBuoy className="w-5 h-5 text-sky-600" />,
      steps: [
        "Sit the patient in a comfortable upright resting position to ease breathing.",
        "Check responsiveness. If the patient does not wake up or breathe, start CPR instantly.",
        "Place hands middle of chest. Push hard & fast (100-120 compressions per minute, like beat of 'Stayin Alive').",
        "Pinch nose, give 2 rescue breaths after every 30 compressions until our paramedics arrive."
      ]
    }
  ];

  const validateAmbulanceForm = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!fullName.trim()) tempErrors.fullName = "Caller name is required";
    
    const phoneRegex = /^[+]?[0-9\s-]{7,15}$/;
    if (!phone) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(phone.trim())) {
      tempErrors.phone = "Please enter structural phone format (e.g. 650-555-0199)";
    }

    if (!locationRegion.trim()) tempErrors.locationRegion = "Accident or patient coordinates address is required";
    if (!landmark.trim()) tempErrors.landmark = "Please state a recognizable landmark (e.g. opposite Main County Plaza or Suite 100)";
    if (!emergencyType) tempErrors.emergencyType = "Briefly categorize the urgency level";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleAmbulanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAmbulanceForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const error = await submitAmbulanceRequest({
      fullName,
      phone,
      location: locationRegion,
      landmark,
      emergencyType,
      notes,
    });

    setIsSubmitting(false);
    if (error) {
      setSubmitError(error);
      return;
    }

    const request: AmbulanceRequest = {
      id: `DIS-999-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName,
      phone,
      location: locationRegion,
      landmark,
      emergencyType,
      notes,
      requestedAt: new Date().toLocaleTimeString(),
      status: 'Pending'
    };

    setDispatchedTicket(request);

    // Reset
    setFullName('');
    setPhone('');
    setLocationRegion('');
    setLandmark('');
    setEmergencyType('');
    setNotes('');
  };

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest bg-rose-50 dark:bg-rose-950/40 px-3 py-1 rounded-full border border-rose-100/20 inline-block animate-pulse">
          Critical Dispatch
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
          Emergency Trauma &amp; Ambulance Support
        </h2>
        <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
          Access high-alert clinical care and immediate ambulance dispatch. Always follow our critical first aid safety steps below while assistance is en route.
        </p>
      </div>

      {/* 1. Large Pulse Buzzer & Hotline */}
      <section className="bg-gradient-to-br from-rose-900 to-red-950 text-white rounded-3xl p-6 md:p-10 shadow-xl relative overflow-hidden flex flex-col items-center text-center">
        {/* Background circular pulsing element */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="absolute w-96 h-96 rounded-full bg-rose-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6 max-w-2xl">
          <span className="text-[10px] uppercase font-bold tracking-widest text-rose-300 block">Immediate Trauma Hotline - Dial From Mobile</span>
          
          <h3 className="text-2xl md:text-3xl font-black">
            Press to Dial Our Active Dispatch Desk
          </h3>
          
          {/* Pulsing Button widget */}
          <div className="py-6 flex justify-center">
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              id="active-sos-buzzer"
              className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex flex-col items-center justify-center border-8 border-rose-800/40 cursor-pointer shadow-lg hover:shadow-2xl transition-all relative group"
            >
              <span className="absolute -inset-2 rounded-full border-2 border-rose-500/30 animate-pulse"></span>
              <span className="absolute -inset-4 rounded-full border border-rose-500/20 animate-ping"></span>
              
              <Phone className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300 mb-2" />
              <span className="text-[10px] font-black tracking-widest uppercase text-rose-250">CALL SOS DESK</span>
            </a>
          </div>

          <p className="text-xl font-mono font-black text-rose-300">
            {HOSPITAL_INFO.emergencyPhone}
          </p>

          <p className="text-xs text-rose-200 leading-normal max-w-lg mx-auto">
            Our medical ambulances are fully integrated with real-time telemetry systems, oxygen systems, and certified paramedics. Average transit time within our primary sector is under 8 minutes.
          </p>
        </div>
      </section>

      {/* 2. Ambulance Request Form & Status Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Form Col */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 rounded-3xl p-6 md:p-8 shadow-sm">
          {!dispatchedTicket ? (
            <form onSubmit={handleAmbulanceSubmit} className="space-y-6" id="ambulance-request-form">
              <div className="border-b border-slate-100 dark:border-slate-805 pb-4">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider">
                  Ambulance Dispatch Request
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pre-log coordinates for trauma squads to navigate landmarks without delays.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Caller name */}
                <div className="space-y-1.5">
                  <label htmlFor="amb-name" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Your Name (Caller)
                  </label>
                  <input
                    id="amb-name"
                    type="text"
                    placeholder="e.g. Ebenezer Adjaye"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500 ${
                      errors.fullName ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.fullName && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertTriangle size={10} /> {errors.fullName}</p>}
                </div>

                {/* Operator phone */}
                <div className="space-y-1.5">
                  <label htmlFor="amb-phone" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Mobile Contact Number
                  </label>
                  <input
                    id="amb-phone"
                    type="text"
                    placeholder="e.g. 0244123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500 ${
                      errors.phone ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.phone && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertTriangle size={10} /> {errors.phone}</p>}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Municipal Address */}
                <div className="space-y-1.5">
                  <label htmlFor="amb-location" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Patient Municipal Location
                  </label>
                  <input
                    id="amb-location"
                    type="text"
                    placeholder="e.g. Teshie, Roman Junction, Accra"
                    value={locationRegion}
                    onChange={(e) => setLocationRegion(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500 ${
                      errors.locationRegion ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.locationRegion && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertTriangle size={10} /> {errors.locationRegion}</p>}
                </div>

                {/* Local Landmarks */}
                <div className="space-y-1.5">
                  <label htmlFor="amb-landmark" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Recognizable Landmark (Important)
                  </label>
                  <input
                    id="amb-landmark"
                    type="text"
                    placeholder="e.g. opposite Roman Junction Bus Stop"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500 ${
                      errors.landmark ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.landmark && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertTriangle size={10} /> {errors.landmark}</p>}
                </div>

              </div>

              {/* Emergency Type Selector */}
              <div className="space-y-1.5">
                <label htmlFor="amb-type" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                  Nature of Emergency
                </label>
                <select
                  id="amb-type"
                  value={emergencyType}
                  onChange={(e) => setEmergencyType(e.target.value)}
                  className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer appearance-none ${
                    errors.emergencyType ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-805'
                  }`}
                >
                  <option value="">-- Choose emergency type --</option>
                  <option value="Road Accident Outpatient Trauma">Road Accident / Severe Trauma</option>
                  <option value="Sudden Stroke / Heart Arrest">Sudden Stroke / Cardiac Arrest</option>
                  <option value="Acute Labour Pregnancy Delivery">Acute Labor / Obstetric Emergency</option>
                  <option value="Severe Pediatric Fever State">Severe Child High Fever Convulsions</option>
                  <option value="Other High-Urgency Symptoms">Other High-Urgency Incidents</option>
                </select>
                {errors.emergencyType && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertTriangle size={10} /> {errors.emergencyType}</p>}
              </div>

              {/* Symptoms notes */}
              <div className="space-y-1.5">
                <label htmlFor="amb-notes" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                  Additional Details / Patient Status (Optional)
                </label>
                <textarea
                  id="amb-notes"
                  rows={3}
                  placeholder="e.g. patient is unconscious, breathing is shallow, severe laceration bleeding on leg"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
                ></textarea>
              </div>

              {submitError && (
                <p className="text-xs text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl px-3.5 py-2.5 flex items-center gap-1.5">
                  <AlertTriangle size={12} /> {submitError}
                </p>
              )}

              {/* Submit Dispatch */}
              <button
                id="submit-ambulance-form"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-rose-600 hover:bg-rose-750 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {isSubmitting ? "Logging Request..." : "Log Ambulance Request"}
              </button>

            </form>
          ) : (
            /* Request-logged confirmation — deliberately does NOT claim a real-time
               dispatch, GPS tracking, or assigned paramedic: this only guarantees the
               request reached the front desk queue, not that anyone has actioned it
               yet. The hotline call is the only channel with a guaranteed live human. */
            <div className="space-y-6 text-slate-800 dark:text-white" id="ambulance-request-logged">

              {/* Alert header details */}
              <div className="bg-rose-600 border border-rose-500/20 p-5 rounded-2xl text-white flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl">
                    🚑
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm uppercase tracking-widest leading-none">Request Logged</h4>
                    <span className="text-[10px] text-rose-100 font-bold font-mono mt-1 block">REF: {dispatchedTicket.id}</span>
                  </div>
                </div>
              </div>

              {/* Call-now priority notice — the request alone is not a dispatch guarantee */}
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="flex items-center justify-between gap-3 p-4 bg-rose-50 dark:bg-rose-950/30 border-2 border-rose-200 dark:border-rose-900 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-rose-600 shrink-0" />
                  <div>
                    <p className="text-xs font-black text-rose-700 dark:text-rose-300 uppercase tracking-wide">For fastest response, call now</p>
                    <p className="text-[11px] text-rose-600 dark:text-rose-400">This form logs your request for our team — it does not replace a phone call for urgent cases.</p>
                  </div>
                </div>
                <span className="font-mono font-black text-rose-700 dark:text-rose-300 text-sm shrink-0">{HOSPITAL_INFO.emergencyPhone}</span>
              </a>

              {/* Registered details brief card */}
              <div className="p-4 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-xl text-xs space-y-2">
                <p><strong>Caller Registered:</strong> {dispatchedTicket.fullName} ({dispatchedTicket.phone})</p>
                <p><strong>Type of Trauma:</strong> {dispatchedTicket.emergencyType}</p>
                <p><strong>Clinical Landmarks:</strong> {dispatchedTicket.landmark}, {dispatchedTicket.location}</p>
              </div>

              <div className="flex gap-2">
                <button
                  id="reset-ambulance-request-btn"
                  onClick={() => setDispatchedTicket(null)}
                  className="w-full py-3 bg-slate-100 dark:bg-slate-805 hover:bg-slate-200 text-slate-705 dark:text-slate-300 text-xs font-extrabold uppercase rounded-xl cursor-pointer"
                >
                  Log Another Emergency
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Right Instructions Col */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-5">
            <h3 className="text-base font-bold text-slate-950 uppercase tracking-wider flex items-center gap-1.5 pb-4 border-b border-slate-150">
              <LifeBuoy className="text-emerald-600 animate-spin" />
              <span>Patient Layperson Care Steps</span>
            </h3>

            <div className="space-y-6">
              {emergencyGuidelines.map((gl, idx) => (
                <div key={idx} className="space-y-2 text-xs">
                  <h4 className="font-extrabold text-slate-900 flex items-center gap-1.5">
                    {gl.icon}
                    <span>{gl.title}</span>
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-slate-800">
                    {gl.steps.map((st, sidx) => (
                      <li key={sidx} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </div>

      </section>

    </div>
  );
}
