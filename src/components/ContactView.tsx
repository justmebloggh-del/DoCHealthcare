import React, { useState } from 'react';
import { Page } from '../types';
import { HOSPITAL_INFO } from '../data';
import { submitEnquiry } from '../lib/publicForms';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Send, 
  Clock, 
  Info, 
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Compass,
  Facebook
} from 'lucide-react';

interface ContactViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function ContactView({ setCurrentPage }: ContactViewProps) {
  const [activeCampusMap, setActiveCampusMap] = useState<number>(0);
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  // Statuses
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedQuery, setSubmittedQuery] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Validate form
  const validateContactForm = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!name.trim()) tempErrors.name = "Your full name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Please provide an email";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Enter a valid email address";
    }

    const phoneRegex = /^(\+233|233|0)?[235][0-9]{8}$/;
    if (!phone) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      tempErrors.phone = "Enter a valid Ghanaian phone format (e.g. 0244123456)";
    }

    if (!subject.trim()) tempErrors.subject = "Please state your question's subject";
    if (!message.trim()) tempErrors.message = "Write down your query details";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContactForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const error = await submitEnquiry({ name, email, phone, subject, message });

    setIsSubmitting(false);
    if (error) {
      setSubmitError(error);
      return;
    }

    setSubmittedQuery(true);

    // Clear
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-amber-950 uppercase tracking-widest bg-amber-400 px-3 py-1 rounded-full border border-amber-500 inline-block">
          Connect With Us
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
          How Can We Help You Today?
        </h2>
        <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
          Reach our outpatient support hubs in Teshie Roman Junction or Beach Road, Accra directly. Seek hormonal diagnostic appointments or check pharmacy delivery status.
        </p>
      </div>

      {/* 1. Grid contact options */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="contact-shortcuts">
        
        {/* Card 1: Roman Junction */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">Roman Junction Clinic</h4>
          <p className="text-xs text-amber-500 dark:text-amber-400">Teshie Roman Junction (opposite Bus Stop), Accra</p>
          <a href={`tel:${HOSPITAL_INFO.locations[0].phone}`} className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline block pt-2">
            {HOSPITAL_INFO.locations[0].phone}
          </a>
        </div>

        {/* Card 2: Beach Road OPD & Lab */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">Beach Road OPD & Lab</h4>
          <p className="text-xs text-amber-500 dark:text-amber-400">Teshie Beach Road, Accra, Ghana</p>
          <a href={`tel:${HOSPITAL_INFO.locations[1].phone}`} className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline block pt-2">
            {HOSPITAL_INFO.locations[1].phone}
          </a>
        </div>

        {/* Card 3: Live WhatsApp */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <MessageCircle size={20} />
          </div>
          <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">WhatsApp Line</h4>
          <p className="text-xs text-amber-500 dark:text-amber-400">Instant triage assistance and yellow card review</p>
          <a 
            href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm font-extrabold text-emerald-605 dark:text-emerald-400 hover:underline block pt-2"
          >
            Chat Support Setup
          </a>
        </div>

        {/* Card 4: Email Info */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Mail size={20} />
          </div>
          <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">OPD Help Email</h4>
          <p className="text-xs text-amber-500 dark:text-amber-400">Send general diagnostic logs or referral cards</p>
          <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline block pt-2">
            {HOSPITAL_INFO.email}
          </a>
        </div>

        {/* Card 5: Facebook Community */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Facebook size={20} />
          </div>
          <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">Facebook Page</h4>
          <p className="text-xs text-amber-500 dark:text-amber-400">Join our active social health community page</p>
          <a 
            href={HOSPITAL_INFO.facebookUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm font-extrabold text-emerald-605 dark:text-emerald-400 hover:underline block pt-2"
          >
            Visit Our Page
          </a>
        </div>

      </section>

      {/* 1.5 Dedicated Working Hours Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm" id="contact-working-hours">
        <div className="flex items-center gap-4 text-left">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900">
              <Clock size={24} />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
          </div>
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-slate-905 dark:text-white uppercase tracking-wider">
              24/7/365 Clinical Operations &amp; Support Assistance
            </h4>
            <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed max-w-2xl">
              We never close! Our medical diagnostic centers, emergency ambulance dispatches, critical laboratory assessments, and walk-in clinical outposts at Roman Junction and Beach Road operate continuously on all public holidays and weekends.
            </p>
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2.5 px-4 py-2.5 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-905 text-red-750 dark:text-red-400 rounded-xl">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-650"></span>
          </span>
          <span className="text-xs font-black uppercase tracking-widest font-mono">24/7 Open &bull; Fully Active</span>
        </div>
      </section>

      {/* 2. Interactive simulated map representation & Inquiry Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Map simulation */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wide">
              Hospital Campus Map
            </h3>
            
            {/* Map tab toggler */}
            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-101">
              {HOSPITAL_INFO.locations.map((loc, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCampusMap(idx)}
                  className={`px-3 py-1.5 text-[10px] font-black rounded-lg cursor-pointer uppercase tracking-wider transition-colors ${
                    activeCampusMap === idx
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  id={`map-toggle-${idx}`}
                >
                  {idx === 0 ? 'Roman Junction' : 'Beach Road'}
                </button>
              ))}
            </div>
          </div>

          {/* Map simulator container - Beautifully graphical styled vector block mimic */}
          <div className="bg-slate-50 dark:bg-slate-950/40 rounded-3xl p-6 border-2 border-dashed border-slate-205 dark:border-slate-805 h-96 relative flex flex-col justify-between overflow-hidden shadow-inner group">
            
            {/* Simulating coordinate networks visually on background */}
            <div className="absolute inset-0 bg-[radial-gradient(#a3a3a3_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
            
            {/* Simulated streets vector drawing overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10">
              <div className="absolute top-[30%] left-0 right-0 h-4 bg-slate-450 dark:bg-slate-700"></div>
              <div className="absolute top-0 bottom-0 left-[40%] w-4 bg-slate-450 dark:bg-slate-705"></div>
              <div className="absolute top-[50%] left-[20%] w-36 h-24 border border-slate-450 dark:border-slate-700 rounded"></div>
            </div>

            <div className="relative z-10 flex justify-between items-start">
              <div className="bg-emerald-600 text-white p-2.5 rounded-2xl w-11 h-11 flex items-center justify-center font-bold">
                🇬🇭
              </div>
              <div className="text-right text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
                <Compass size={11} className="animate-spin text-emerald-500" />
                <span>GPS LOCK ACTIVED</span>
              </div>
            </div>

            {/* Simulated Pin */}
            <div className="absolute top-[40%] left-[38%] z-20 flex flex-col items-center">
              <div className="bg-rose-500 text-white p-2 rounded-full shadow-lg border border-white animate-bounce">
                <MapPin size={18} />
              </div>
              <div className="bg-slate-900/90 text-white text-[10px] uppercase font-bold py-1 px-2.5 rounded shadow-lg mt-1 font-sans text-center whitespace-nowrap leading-none border border-slate-755">
                {HOSPITAL_INFO.locations[activeCampusMap].name.split(' ')[0]} Hub
              </div>
            </div>

            {/* Bottom details card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-4 rounded-2xl shadow-lg relative z-10 space-y-2">
              <h4 className="text-xs font-extrabold text-slate-950 dark:text-white leading-tight">
                {HOSPITAL_INFO.locations[activeCampusMap].name}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {HOSPITAL_INFO.locations[activeCampusMap].address}
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-805 text-[10px] font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Landmarks: {activeCampusMap === 0 ? "Opp Roman Junction Bus Stop" : "Beach Road OPD Area"}</span>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(HOSPITAL_INFO.locations[activeCampusMap].address)}`}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-600 hover:underline inline-flex items-center gap-0.5"
                  id={`map-link-navigation-${activeCampusMap}`}
                >
                  <span>Navigation</span>
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Right Inquiry Form Col */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-101 dark:border-slate-805 rounded-3xl p-6 md:p-8 shadow-sm">
          {!submittedQuery ? (
            <form onSubmit={handleContactSubmit} className="space-y-6" id="general-inquiry-form">
              <div className="border-b border-slate-100 dark:border-slate-805 pb-3">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider">
                  Post General Message
                </h3>
                <p className="text-xs text-slate-500 mt-1">For administration enquiries, clinic pricing, and NHIS status coverage checks.</p>
              </div>

              {/* Grid: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="e.g. Ama Serwaa"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                      errors.name ? 'border-rose-455' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.name && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><Info size={10} /> {errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="e.g. ama@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                      errors.email ? 'border-rose-455' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.email && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><Info size={10} /> {errors.email}</p>}
                </div>

              </div>

              {/* Grid: Phone & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Ghana Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="text"
                    placeholder="e.g. 055 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                      errors.phone ? 'border-rose-455' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.phone && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><Info size={10} /> {errors.phone}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Topic Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. Health screening pricing enquiry"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                      errors.subject ? 'border-rose-455' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.subject && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><Info size={10} /> {errors.subject}</p>}
                </div>

              </div>

              {/* Message text area */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                  Your Detailed Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Detail your question here (e.g. Are diagnostics lab reports delivered via WhatsApp or email? Do you accept Accra NHIS validation?)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-3.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                    errors.message ? 'border-rose-455' : 'border-slate-200 dark:border-slate-800'
                  }`}
                ></textarea>
                {errors.message && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><Info size={10} /> {errors.message}</p>}
              </div>

              {submitError && (
                <p className="text-xs text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl px-3.5 py-2.5 flex items-center gap-1.5">
                  <Info size={12} /> {submitError}
                </p>
              )}

              {/* Submit enquiry */}
              <button
                id="submit-enquiry-form-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {isSubmitting ? "Sending message..." : "Send General Message"}
              </button>

            </form>
          ) : (
            /* Inquiry Form Submitted message overlay */
            <div className="p-8 text-center space-y-4 text-slate-805 dark:text-white" id="contact-submission-success bg">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold">Inquiry Message Transmitted</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                Thank you for contacting DOC Healthcare. A clinic representative will review your message and reach out to your email / phone in under 2 hours.
              </p>
              
              <button
                id="send-another-enquiry"
                onClick={() => setSubmittedQuery(false)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-xl uppercase tracking-wider"
              >
                Send Another message
              </button>
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
