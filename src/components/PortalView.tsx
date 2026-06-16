import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  FileText, 
  Milestone, 
  Calendar, 
  MessageSquare, 
  LogOut, 
  CheckCircle2, 
  Plus, 
  Activity, 
  ShoppingBag, 
  FileCheck2, 
  Sparkles, 
  TrendingUp, 
  ArrowRight,
  ClipboardList,
  Stethoscope,
  Send,
  Download,
  Printer,
  X,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HOSPITAL_INFO } from '../data';

export default function PortalView() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'records' | 'prescriptions' | 'appointments' | 'chat'>('records');
  
  // PDF download preview state
  const [selectedPreviewRecord, setSelectedPreviewRecord] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const downloadMockPDF = (rec: any, patient: any) => {
    const docId = rec.id;
    const docTitle = rec.title;
    const docDate = rec.date;
    const docFacility = rec.facility;
    const docDoctor = rec.doctor;
    const docOutcome = rec.outcome;

    const escapePDF = (str: string) => {
      return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    };

    const titleText = escapePDF(`${docTitle}`);
    const patientText = escapePDF(`Patient Name: ${patient.name} | Gender: ${patient.gender} | Age: ${patient.age}`);
    const bloodText = escapePDF(`Blood Type: ${patient.bloodType} | Primary Clinician: ${patient.primaryDoctor}`);
    const doctorText = escapePDF(`Signing Clinician: ${docDoctor}`);
    const facilityText = escapePDF(`Facility Center: ${docFacility}`);
    const dateText = escapePDF(`Date of Verification: ${docDate}`);
    const outcomeText = escapePDF(`Outcome & Diagnosis: ${docOutcome}`);

    // Minimum standard valid PDF parsing structure
    const pdfHeader = `%PDF-1.4\n`;
    const obj1 = `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`;
    const obj2 = `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`;

    // Coordinates and graphics for PDF stream
    const content = `BT
/F1 16 Tf
50 720 Td
(DOC HEALTHCARE CLINICAL DIAGNOSTIC REPORT) Tj
/F1 10 Tf
0 -30 Td
(Joint Commission Accredited - HEFRA Licensed Level-1 Medical Unit) Tj
0 -15 Td
(========================================================================) Tj
/F1 12 Tf
0 -35 Td
(REPORT PROFILE: ${titleText}) Tj
/F1 10 Tf
0 -25 Td
(Document ID: ${docId}) Tj
0 -20 Td
(${patientText}) Tj
0 -15 Td
(${bloodText}) Tj
0 -20 Td
(${facilityText}) Tj
0 -15 Td
(${dateText}) Tj
0 -25 Td
(------------------------------------------------------------------------) Tj
/F1 11 Tf
0 -25 Td
(CLINICAL FINDINGS & OUTCOME ANALYSIS:) Tj
/F1 10 Tf
0 -20 Td
(${outcomeText}) Tj
0 -20 Td
(Status: VERIFIED & SEALED BY MEDICAL BOARD) Tj
0 -30 Td
(------------------------------------------------------------------------) Tj
0 -25 Td
(${doctorText}) Tj
/F1 9 Tf
0 -15 Td
(Approved Electronic Signature // DOC Healthcare Quality Assurance Panel) Tj
0 -35 Td
(* This is a secured and confidential medical screening file.) Tj
0 -15 Td
(To verify credentials, contact support at dochealthcare01042020@gmail.com) Tj
ET`;

    const obj5Len = content.length;
    const obj3 = `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>\nendobj\n`;
    const obj4 = `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`;
    const obj5 = `5 0 obj\n<< /Length ${obj5Len} >>\nstream\n${content}\nendstream\nendobj\n`;

    const trailer = `xref\n0 6\n0000000000 65535 f\n\ntrailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n300\n%%EOF`;

    const pdfContent = pdfHeader + obj1 + obj2 + obj3 + obj4 + obj5 + trailer;

    const bytes = new Uint8Array(pdfContent.length);
    for (let i = 0; i < pdfContent.length; i++) {
      bytes[i] = pdfContent.charCodeAt(i) & 0xff;
    }

    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DOC_Healthcare_${docId}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Quick portal error state
  const [authError, setAuthError] = useState('');
  
  // Delivery requests log
  const [deliverySuccess, setDeliverySuccess] = useState<string | null>(null);

  // Chat message logs
  const [chatMessages, setChatMessages] = useState<Array<{sender: 'patient' | 'doctor', text: string, time: string}>>([
    { sender: 'doctor', text: "Hello Jonathan. I reviewed your 7-day Holter ambulatory readings. Your heart rate is stable, but please minimize high sodium intakes.", time: "Yesterday, 3:15 PM" },
    { sender: 'patient', text: "Thank you Dr. Jenkins. Do I need to continue the hypertension capsules daily?", time: "Yesterday, 4:02 PM" },
    { sender: 'doctor', text: "Yes, continue taking Lisinopril 10mg every morning. Let's reassess during your outpatient panel visit next month.", time: "Yesterday, 4:10 PM" }
  ]);
  const [typedMessage, setTypedMessage] = useState('');

  // Patient demographic profile data (Johnathan Doe)
  const patientProfile = {
    id: "DHC-99281",
    name: "Jonathan Doe",
    email: "jonathan.doe@gmail.com",
    gender: "Male",
    age: 42,
    bloodType: "O-Positive",
    primaryDoctor: "Dr. Alistair Reed",
    allergies: "Penicillin, Pollen",
    metrics: {
      bloodPressure: "128/82 mmHg (Stable)",
      heartRate: "72 bpm",
      cholesterol: "195 mg/dL",
      glucose: "94 mg/dL"
    },
    recordsList: [
      { id: "REC-4412", date: "June 10, 2026", title: "Comprehensive Amylase/Lipid blood works", facility: "DOC Labs Center", doctor: "Dr. Elena Rostova", outcome: "All markers within standard bounds (Review completed)" },
      { id: "REC-4398", date: "June 03, 2026", title: "Ambulatory 7-Day Holter Rhythm Report", facility: "Cardio-Rhythm Center", doctor: "Dr. Alistair Reed", outcome: "Brief benign supraventricular ectopy (No acute risk indicated)" },
      { id: "REC-4102", date: "May 12, 2026", title: "Basic Wellness Routine Panel", facility: "Main Campus Clinic", doctor: "Dr. Sarah Jenkins", outcome: "Mild Vitamin D scarcity indicated (Supplement approved)" }
    ],
    prescriptions: [
      { id: "RX-88120", drug: "Lisinopril 10mg (BP control)", instructions: "1 Tablet daily in the morning with plenty of water", duration: "30-day supply (Renewable)", status: "Active", delivered: false },
      { id: "RX-80921", drug: "Colecalciferol 1000 IU (Vitamin D)", instructions: "1 Capsule daily with dinner", duration: "60-day supply", status: "Active", delivered: true },
      { id: "RX-77112", drug: "Omega-3 Acid Ethyl Esters 1g", instructions: "2 Capsules daily with food", duration: "15 days remaining", status: "Completed", delivered: false }
    ],
    appointments: [
      { id: "APT-55122", date: "July 12, 2026", timeSlot: "10:30 AM", doctor: "Dr. Alistair Reed", specialty: "Cardio-Rhythm Specialty", type: "Outpatient Checkup", status: "Confirmed" },
      { id: "APT-41098", date: "June 03, 2026", timeSlot: "02:15 PM", doctor: "Dr. Alistair Reed", specialty: "7-Day Holter patch fitting", type: "Diagnostic Procedure", status: "Completed" }
    ]
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setAuthError("Please input your patient ID or registered email and secure key.");
      return;
    }
    // Simple mock logic
    if ((username === "demo" || username === "DHC-99281" || username.includes("@")) && password === "demo123") {
      setIsLoggedIn(true);
      setAuthError('');
    } else {
      setAuthError("Unknown credentials. For testing, use patient ID: 'demo' and secure password: 'demo123'.");
    }
  };

  const loginDemoPatient = () => {
    setUsername("DHC-99281");
    setPassword("demo123");
    setIsLoggedIn(true);
    setAuthError('');
  };

  const handleSendMessage = () => {
    if (!typedMessage.trim()) return;
    const newMsg = {
      sender: 'patient' as const,
      text: typedMessage,
      time: "Just now"
    };
    setChatMessages([...chatMessages, newMsg]);
    setTypedMessage('');

    // Trigger mock automated doctor replies to feel dynamic!
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { 
          sender: 'doctor', 
          text: `Good day Jonathan. Received. I will look over this note shortly. For any acute physical emergency, dial ${HOSPITAL_INFO.emergencyPhone} immediately. Your care remains our top priority.`, 
          time: "Just now" 
        }
      ]);
    }, 1500);
  };

  const triggerPillDelivery = (drugName: string) => {
    setDeliverySuccess(drugName);
    setTimeout(() => setDeliverySuccess(null), 4000);
  };

  return (
    <div className="bg-white dark:bg-slate-950 font-sans min-h-[750px] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-extrabold text-red-650 uppercase tracking-widest bg-red-50 dark:bg-red-950/40 px-3.5 py-1 rounded-full border border-red-100/30 inline-flex items-center gap-1.5">
            <Activity size={12} className="text-red-600 animate-pulse" />
            <span>DOC HEALTHCARE Patient Portal</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Secure Digital Clinical Files
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            Review live diagnostic labs, request active pharmacy home delivery, and message your consultant securely 24 Hours a day.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            /* ================= LOGIN DIALOG CARD ================= */
            <motion.div 
              key="login-dialog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-md mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden p-8"
              id="patient-portal-login-card"
            >
              <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-800 mb-6">
                <div className="mx-auto w-12 h-12 bg-red-50 dark:bg-red-950/40 rounded-2xl flex items-center justify-center text-red-600 mb-3 border border-red-100/30">
                  <User size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Clinical Patient Login</h3>
                <p className="text-xs text-slate-400 mt-1">Enter your medical identifier coordinates to access reports</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-45">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Patient ID or Registered Email</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="e.g. RMH-99281 / your-name@email.com"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-805 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Secure Password Key</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-805 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                {authError && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/40 text-red-650 dark:text-red-400 rounded-xl text-xs font-semibold leading-normal border border-red-100/30">
                    ⚠ {authError}
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md uppercase tracking-wider transition-colors cursor-pointer"
                  id="portal-login-submit"
                >
                  Confirm Credentials
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider mb-2">Clinical Guest Sandbox Testing</span>
                <button
                  type="button"
                  onClick={loginDemoPatient}
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-bold text-[11px] rounded-xl border border-slate-200/50 dark:border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  id="portal-quick-demo-btn"
                >
                  <Sparkles size={14} className="text-red-500 animate-pulse" />
                  <span>Use Quick Demo Patient (Jonathan Doe)</span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* ================= ACTIVE PORTAL VIEW ================= */
            <motion.div 
              key="portal-logged-in"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              id="active-patient-portal"
            >
              
              {/* Left Column - Demographic Profile Dashboard Card */}
              <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md p-6 space-y-6">
                
                {/* Profile Header */}
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-650 dark:bg-red-950/40 text-red-400 flex items-center justify-center font-black text-lg border border-red-100/30 shadow-inner">
                    JD
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-none">{patientProfile.name}</h3>
                    <p className="text-[10px] text-slate-400 font-mono mt-1.5 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded inline-block">ID: {patientProfile.id}</p>
                  </div>
                </div>

                {/* Profile Parameters */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Registered Email</span>
                    <span className="font-bold text-slate-800 dark:text-slate-350">{patientProfile.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Demographics</span>
                    <span className="font-bold text-slate-800 dark:text-slate-350">{patientProfile.age} yrs &bull; {patientProfile.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Blood Typing</span>
                    <span className="font-extrabold text-red-650">{patientProfile.bloodType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Primary Doctor</span>
                    <span className="font-bold text-red-650 hover:underline cursor-pointer">{patientProfile.primaryDoctor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Clinical Allergies</span>
                    <span className="font-bold text-amber-600 uppercase text-[10px] tracking-wide">{patientProfile.allergies}</span>
                  </div>
                </div>

                {/* Vital Health Metrics Card */}
                <div className="p-4 bg-red-50/50 dark:bg-red-950/20 rounded-2xl border border-red-100/20 space-y-3">
                  <h4 className="text-[10px] font-black text-red-650 uppercase tracking-widest flex items-center gap-1">
                    <Activity size={12} className="animate-pulse" />
                    <span>Live Health Metrics (Diagnostic)</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-2.5 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[9px] text-slate-450 uppercase block font-bold">Blood Pressure</span>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs mt-0.5 block">{patientProfile.metrics.bloodPressure.split(' ')[0]}</strong>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[9px] text-slate-450 uppercase block font-bold">Heart Pulse</span>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs mt-0.5 block">{patientProfile.metrics.heartRate}</strong>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[9px] text-slate-450 uppercase block font-bold">Cholesterol</span>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs mt-0.5 block">{patientProfile.metrics.cholesterol}</strong>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[9px] text-slate-450 uppercase block font-bold">Fasting Glucose</span>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs mt-0.5 block">{patientProfile.metrics.glucose}</strong>
                    </div>
                  </div>
                </div>

                {/* Navigation Tabs List for the Portal */}
                <div className="flex flex-col gap-1 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => setActiveTab('records')}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold text-xs uppercase tracking-wide cursor-pointer transition-colors ${
                      activeTab === 'records'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <FileText size={15} />
                    <span>My Clinical Lab Records</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab('prescriptions')}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold text-xs uppercase tracking-wide cursor-pointer transition-colors ${
                      activeTab === 'prescriptions'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <ShoppingBag size={15} />
                    <span>Active Prescriptions &amp; Deliveries</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab('appointments')}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold text-xs uppercase tracking-wide cursor-pointer transition-colors ${
                      activeTab === 'appointments'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <Calendar size={15} />
                    <span>My Appointments</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab('chat')}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold text-xs uppercase tracking-wide cursor-pointer transition-colors ${
                      activeTab === 'chat'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <MessageSquare size={15} />
                    <span>Secure Clinician Chat</span>
                  </button>
                </div>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-slate-400 hover:text-red-600 transition-colors cursor-pointer underline"
                >
                  <LogOut size={14} />
                  <span>Logout from Portal</span>
                </button>
              </div>

              {/* Right Column - tab Content display */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md p-6 MIN-H-[620px]">
                
                {/* 1. Records Tab Content */}
                {activeTab === 'records' && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <FileCheck2 className="text-red-600" />
                        <span>Diagnostic &amp; Pathology Medical Records</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Review verified hormonal panels, cardiac logs and clinical ultrasound notes.</p>
                    </div>

                    <div className="space-y-4">
                      {patientProfile.recordsList.map((rec) => (
                        <div 
                          key={rec.id}
                          className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850/70 hover:border-red-100 transition-all text-xs"
                        >
                          <div className="flex justify-between items-center mb-2.5">
                            <span className="font-mono font-bold uppercase tracking-wider text-red-650 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded text-[10px]">Doc Ref: {rec.id}</span>
                            <span className="text-slate-400 font-bold font-mono text-[10px]">{rec.date}</span>
                          </div>
                          
                          <h4 className="text-sm font-extrabold text-slate-850 dark:text-white mb-1.5">{rec.title}</h4>
                          
                          <div className="grid grid-cols-2 gap-4 text-[11px] mb-3">
                            <div>
                              <span className="text-slate-400 block font-medium">Laboratory Center</span>
                              <strong className="text-slate-700 dark:text-slate-350">{rec.facility}</strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block font-medium">Signing Consultant</span>
                              <strong className="text-slate-700 dark:text-slate-350">{rec.doctor}</strong>
                            </div>
                          </div>

                          <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl mb-3.5">
                            <span className="text-[9px] uppercase font-black text-emerald-500 block">Review Summary</span>
                            <p className="text-slate-600 dark:text-slate-300 font-semibold leading-relaxed mt-0.5">
                              {rec.outcome}
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center gap-2 pt-3 border-t border-slate-150 dark:border-slate-800/80 justify-end">
                            <button
                              onClick={() => {
                                setSelectedPreviewRecord(rec);
                                setIsPreviewOpen(true);
                              }}
                              className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-slate-205 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <FileText size={13} />
                              <span>Preview Report</span>
                            </button>
                            
                            <button
                              onClick={() => downloadMockPDF(rec, patientProfile)}
                              className="w-full sm:w-auto px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                            >
                              <Download size={13} />
                              <span>Download PDF</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Prescriptions Tab Content */}
                {activeTab === 'prescriptions' && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-sans">
                        <ShoppingBag className="text-red-600" />
                        <span>Active Pharmacy Prescriptions</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Check current clinical lines, and order doorstep medical delivery securely.</p>
                    </div>

                    {deliverySuccess && (
                      <div className="p-4 bg-emerald-50/50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-300 border border-emerald-500/20 rounded-2xl flex items-center gap-3 text-xs leading-relaxed font-bold animate-pulse">
                        <CheckCircle2 className="text-emerald-500 shrink-0" />
                        <span>Prescription Delivery Request Recorded! DOC HEALTHCARE logistics team will contact you at {HOSPITAL_INFO.locations[0].phone} within 10 minutes to verify.</span>
                      </div>
                    )}

                    <div className="space-y-4">
                      {patientProfile.prescriptions.map((px) => (
                        <div 
                          key={px.id}
                          className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs"
                        >
                          <div className="space-y-1.5 flex-1 max-w-lg">
                            <div className="flex items-center gap-2">
                              <span className="font-mono bg-slate-200/50 dark:bg-slate-800 text-slate-500 font-bold px-2 py-0.5 rounded text-[10px]">RX: {px.id}</span>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                                px.status === 'Active' ? 'bg-red-50 text-red-650' : 'bg-slate-200 text-slate-500'
                              }`}>
                                {px.status}
                              </span>
                            </div>
                            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{px.drug}</h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-normal">
                              <strong>Dosing:</strong> {px.instructions}
                            </p>
                            <p className="text-[10px] text-slate-400 font-medium">Duration: {px.duration}</p>
                          </div>

                          <div className="shrink-0 flex items-center">
                            {px.delivered ? (
                              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 font-extrabold px-3.5 py-2 rounded-xl border border-slate-250">
                                ✓ Shipped
                              </span>
                            ) : (
                              <button 
                                onClick={() => triggerPillDelivery(px.drug)}
                                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-[10px] tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm hover:shadow"
                              >
                                <ShoppingBag size={12} />
                                <span>Request Delivery</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Appointments Tab Content */}
                {activeTab === 'appointments' && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Calendar className="text-red-600" />
                        <span>Your DOC HEALTHCARE Consultations</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Review active, past, or diagnostic clinical bookings.</p>
                    </div>

                    <div className="space-y-4">
                      {patientProfile.appointments.map((apt) => (
                        <div 
                          key={apt.id}
                          className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs"
                        >
                          <div className="space-y-1">
                            <span className="font-mono bg-slate-200/55 dark:bg-slate-800 text-slate-530 text-[10px] font-bold px-1.5 py-0.5 rounded">Ref: {apt.id}</span>
                            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white pt-1">{apt.doctor} ({apt.specialty})</h4>
                            <p className="text-slate-600 dark:text-slate-300 font-medium">
                              Type: {apt.type}
                            </p>
                            <div className="flex gap-4 pt-1.5 text-[11px] text-slate-400 font-medium leading-none">
                              <span>📅 {apt.date}</span>
                              <span>⏰ {apt.timeSlot}</span>
                            </div>
                          </div>

                          <span className={`px-3 py-1 rounded-xl text-[10px] font-black tracking-wide uppercase ${
                            apt.status === "Confirmed" ? "bg-red-50 text-red-650" : "bg-emerald-50 text-emerald-600"
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. secure Messenger Chat Tab Content */}
                {activeTab === 'chat' && (
                  <div className="flex flex-col h-[520px]">
                    
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 shrink-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 leading-none">
                        <MessageSquare className="text-red-0" />
                        <span>Secure Messaging Panel</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Your messages are fully encrypted and signed off by licensed clinicians.</p>
                    </div>

                    {/* Chat Bubble Thread */}
                    <div className="flex-1 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-850 p-4 overflow-y-auto space-y-3.5">
                      {chatMessages.map((msg, idx) => (
                        <div 
                          key={idx}
                          className={`flex flex-col max-w-[80%] ${
                            msg.sender === 'patient' ? 'ml-auto items-end' : 'mr-auto items-start'
                          }`}
                        >
                          <span className="text-[9px] text-slate-400 font-bold mb-1 font-mono uppercase tracking-wider">{msg.sender === 'patient' ? 'Patient (You)' : 'Clinical Advisor'}</span>
                          <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                            msg.sender === 'patient'
                              ? 'bg-red-600 text-white rounded-tr-none'
                              : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-150 rounded-tl-none'
                          }`}>
                            <p className="font-medium whitespace-pre-line">{msg.text}</p>
                          </div>
                          <span className="text-[9px] text-slate-450 mt-1 font-mono">{msg.time}</span>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input form bottom */}
                    <div className="pt-4 shrink-0 flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Type secure medical question..."
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-808 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                        id="portal-chat-input-field"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold uppercase rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1"
                        id="portal-chat-send-btn"
                      >
                        <Send size={14} />
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Report PDF Preview Modal */}
        <AnimatePresence>
          {isPreviewOpen && selectedPreviewRecord && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 overflow-y-auto p-4 sm:p-6 lg:p-8 flex items-center justify-center text-xs text-slate-800"
              id="pdf-preview-modal-overlay"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col max-h-[90vh]"
                id="pdf-preview-modal-body"
              >
                {/* Modal Toolbar Header */}
                <div className="bg-slate-50 dark:bg-slate-850 px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <h4 className="font-extrabold text-[13px] text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="text-emerald-500 w-4 h-4" />
                      <span>HEFRA-Licensed Patient Report Preview ({selectedPreviewRecord.id})</span>
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const printContents = document.getElementById('printable-record-sheet')?.innerHTML;
                        if (printContents) {
                          const printWindow = window.open('', '_blank');
                          if (printWindow) {
                            printWindow.document.write(`
                              <html>
                                <head>
                                  <title>Clinical Report - ${selectedPreviewRecord.id}</title>
                                  <style>
                                    body { font-family: -apple-system, sans-serif; padding: 40px; color: #334155; }
                                    .header { border-bottom: 2px solid #dc2626; padding-bottom: 15px; margin-bottom: 25px; }
                                    .title { font-size: 20px; font-weight: 800; color: #1e293b; }
                                    .patient-box { background: #f8fafc; padding: 15px; margin-bottom: 25px; border-radius: 8px; border: 1px solid #e2e8f0; display: grid; grid-template-cols: repeat(2, 1fr); gap: 15px; }
                                    .records-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                                    .records-table th, .records-table td { border-bottom: 1px solid #cbd5e1; padding: 8px; text-align: left; font-size: 13px; }
                                    .records-table th { background: #f1f5f9; font-weight: bold; }
                                    .findings { background: #fdf2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca; margin-top: 25px; }
                                    .sig-block { display: flex; justify-content: space-between; margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 20px; }
                                  </style>
                                </head>
                                <body onload="window.print();window.close();">
                                  ${printContents}
                                </body>
                              </html>
                            `);
                            printWindow.document.close();
                          }
                        }
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-205 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1"
                      id="pdf-modal-print-btn"
                    >
                      <Printer size={13} />
                      <span>Print Document</span>
                    </button>
                    
                    <button
                      onClick={() => downloadMockPDF(selectedPreviewRecord, patientProfile)}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                      id="pdf-modal-dl-btn"
                    >
                      <Download size={13} />
                      <span>Download PDF</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsPreviewOpen(false);
                        setSelectedPreviewRecord(null);
                      }}
                      className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer ml-2"
                      id="pdf-modal-close-btn"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                {/* Modal Printable Sheet Container */}
                <div className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950 p-6 sm:p-10 flex justify-center">
                  
                  {/* Simulated Physical White Document Card */}
                  <div 
                    id="printable-record-sheet"
                    className="w-full max-w-2xl bg-white text-slate-950 p-8 sm:p-12 shadow-md border border-slate-200 rounded-lg relative overflow-hidden font-sans select-text text-left"
                  >
                    {/* Stamp Image Watermark watermark overlays */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-25deg] pointer-events-none opacity-[0.035] select-none text-center">
                      <span className="text-4xl sm:text-6xl font-black block border-8 border-red-600 p-4 leading-none text-red-650 rounded-2xl uppercase select-none tracking-widest whitespace-nowrap">
                        DOC HEALTHCARE ORIGINAL
                      </span>
                      <span className="text-sm font-bold block mt-2 text-slate-500 uppercase tracking-widest select-none">
                        VERIFIED COPY OF SECURED RECORD
                      </span>
                    </div>

                    {/* Top Bar Logo Section */}
                    <div className="flex flex-col sm:flex-row items-stretch justify-between pb-6 border-b-2 border-red-605 gap-4 mb-8">
                      <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                          DOC HEALTHCARE
                        </h2>
                        <span className="text-[10px] text-red-600 font-black uppercase tracking-widest block mt-1">
                          Accredited 24/7 Clinical Services & Diagnostics
                        </span>
                        <p className="text-[9px] text-slate-500 font-semibold leading-relaxed mt-1">
                          Roman Junction & Beach Road Clinic Stations, Ghana<br />
                          Emergency: +233 55 734 7892 | dochealthcare01042020@gmail.com
                        </p>
                      </div>
                      
                      <div className="sm:text-right flex flex-col justify-end">
                        <span className="text-[10px] text-slate-400 font-mono font-bold block">LABORATORY DOCUMENT REFERENCE</span>
                        <span className="font-mono text-xs font-black block text-slate-800">{selectedPreviewRecord.id}</span>
                        {/* Simulated Barcode */}
                        <div className="h-4 w-32 bg-slate-900 flex gap-[2px] items-stretch mt-1.5 sm:ml-auto">
                          <div className="w-[1px] bg-white shrink-0 h-full" />
                          <div className="w-[3px] bg-slate-900 shrink-0 h-full" />
                          <div className="w-[2px] bg-white shrink-0 h-full" />
                          <div className="w-[4px] bg-slate-900 shrink-0 h-full" />
                          <div className="w-[1px] bg-white shrink-0 h-full" />
                          <div className="w-[1px] bg-slate-900 shrink-0 h-full" />
                          <div className="w-[3px] bg-slate-900 shrink-0 h-full" />
                          <div className="w-[2px] bg-white shrink-0 h-full" />
                          <div className="w-[2px] bg-slate-900 shrink-0 h-full" />
                          <div className="w-[1px] bg-white shrink-0 h-full" />
                          <div className="w-[4px] bg-slate-900 shrink-0 h-full" />
                        </div>
                      </div>
                    </div>

                    {/* Patient Header Details Box (Grid) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-[11px] mb-8">
                      <div>
                        <span className="text-[9px] text-slate-450 uppercase font-bold block">Patient Name</span>
                        <span className="font-extrabold text-slate-800">{patientProfile.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-450 uppercase font-bold block">Access ID / Age</span>
                        <span className="font-extrabold text-slate-800">{patientProfile.id} / {patientProfile.age} Yrs</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-450 uppercase font-bold block">Registered Gender</span>
                        <span className="font-extrabold text-slate-800">{patientProfile.gender}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-450 uppercase font-bold block">Blood Group Typology</span>
                        <span className="font-extrabold text-red-600">{patientProfile.bloodType}</span>
                      </div>
                    </div>

                    {/* Document Core Content */}
                    <div className="space-y-6">
                      
                      <div>
                        <span className="text-[10px] text-slate-450 uppercase font-bold tracking-widest block">Clinical Report Title</span>
                        <h3 className="text-lg font-black text-slate-800 leading-tight">
                          {selectedPreviewRecord.title}
                        </h3>
                        <div className="flex gap-6 text-[10px] text-slate-400 mt-1 pb-4 border-b border-slate-100">
                          <span><strong>Date Released:</strong> {selectedPreviewRecord.date}</span>
                          <span><strong>Testing Lab:</strong> {selectedPreviewRecord.facility}</span>
                          <span><strong>Consultant:</strong> {selectedPreviewRecord.doctor}</span>
                        </div>
                      </div>

                      {/* Dynamic Detailed Clinical Metrics */}
                      <div>
                        <span className="text-[10px] text-slate-450 uppercase font-bold tracking-widest block mb-3">Diagnostic Panel Metrics</span>
                        
                        {selectedPreviewRecord.id === 'REC-4412' && (
                          <div className="border border-slate-150 rounded-xl overflow-hidden">
                            <table className="w-full text-left border-collapse text-[11px]">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 font-bold">
                                  <th className="px-3.5 py-2">Biomarker Assessment</th>
                                  <th className="px-3.5 py-2">Monitored In-Range</th>
                                  <th className="px-3.5 py-2">Normal Reference Limits</th>
                                  <th className="px-3.5 py-2 text-right">Diagnostic Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Total Serum Cholesterol</td>
                                  <td className="px-3.5 py-2">195 mg/dL</td>
                                  <td className="px-3.5 py-2">&lt; 200 mg/dL</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Optimal</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Triglycerides Level</td>
                                  <td className="px-3.5 py-2">132 mg/dL</td>
                                  <td className="px-3.5 py-2">&lt; 150 mg/dL</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Healthy</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Serum Amylase</td>
                                  <td className="px-3.5 py-2">64 U/L</td>
                                  <td className="px-3.5 py-2">30 - 110 U/L</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Optimal</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Lipase Enzyme</td>
                                  <td className="px-3.5 py-2">33 U/L</td>
                                  <td className="px-3.5 py-2">10 - 140 U/L</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Optimal</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        )}

                        {selectedPreviewRecord.id === 'REC-4398' && (
                          <div className="border border-slate-150 rounded-xl overflow-hidden">
                            <table className="w-full text-left border-collapse text-[11px]">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 font-bold">
                                  <th className="px-3.5 py-2">Parameters Scanned (7-Day Holter)</th>
                                  <th className="px-3.5 py-2">Observed Beats / Result</th>
                                  <th className="px-3.5 py-2">Clinical Reference Bounds</th>
                                  <th className="px-3.5 py-2 text-right">Severity Class</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Average Heart Pulse</td>
                                  <td className="px-3.5 py-2">72 bpm</td>
                                  <td className="px-3.5 py-2">60 - 100 bpm</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Stable</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Total Beats Registry</td>
                                  <td className="px-3.5 py-2">612,402 beats</td>
                                  <td className="px-3.5 py-2">Continuous ECG Monitored</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Nominal</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Max Heart Speed</td>
                                  <td className="px-3.5 py-2">125 bpm</td>
                                  <td className="px-3.5 py-2">Under Light Exertion Activity</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Standard</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Supraventricular Ectopic events</td>
                                  <td className="px-3.5 py-2">&lt; 0.1% Frequency</td>
                                  <td className="px-3.5 py-2">&lt; 1.0% Transient burden</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Benign</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        )}

                        {selectedPreviewRecord.id === 'REC-4102' && (
                          <div className="border border-slate-150 rounded-xl overflow-hidden">
                            <table className="w-full text-left border-collapse text-[11px]">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 font-bold">
                                  <th className="px-3.5 py-2">Hormonal & Vitamin Bio-Checks</th>
                                  <th className="px-3.5 py-2">Patient Monitor Reading</th>
                                  <th className="px-3.5 py-2">Normal Reference Bounds</th>
                                  <th className="px-3.5 py-2 text-right">Diagnostic Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Vitamin D-3 (25-hydroxy)</td>
                                  <td className="px-3.5 py-2 text-amber-600 font-bold">18 ng/mL</td>
                                  <td className="px-3.5 py-2">30 - 100 ng/mL</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-amber-500">Deficient</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Fasting Glucose Level</td>
                                  <td className="px-3.5 py-2">94 mg/dL</td>
                                  <td className="px-3.5 py-2">70 - 100 mg/dL</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Healthy</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Thyroid Stimulating Hormone (TSH)</td>
                                  <td className="px-3.5 py-2">1.8 mIU/L</td>
                                  <td className="px-3.5 py-2">0.4 - 4.0 mIU/L</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Optimal</td>
                                </tr>
                                <tr>
                                  <td className="px-3.5 py-2 font-bold text-slate-800">Hemoglobin Count</td>
                                  <td className="px-3.5 py-2">14.2 g/dL</td>
                                  <td className="px-3.5 py-2">13.5 - 17.5 g/dL</td>
                                  <td className="px-3.5 py-2 text-right font-bold text-emerald-600">Healthy</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>

                      {/* Consultation Outcomes Comments */}
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-205">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-widest leading-none">Consulting Advisor Outcome Diagnosis</span>
                        <p className="text-slate-700 font-bold leading-relaxed text-xs mt-1.5 font-sans">
                          "{selectedPreviewRecord.outcome}"
                        </p>
                      </div>

                      {/* Verified Badge / Seals Footer section of physical report */}
                      <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] text-slate-400 block leading-none font-bold">RELEASE APPROVED BY COUNSEL</span>
                          <strong className="text-slate-800 text-xs block mt-1">{selectedPreviewRecord.doctor}</strong>
                          <span className="text-[9px] text-slate-400 block italic">Digitally Signed & Validated</span>
                        </div>

                        <div className="flex items-center gap-3 bg-red-50 text-red-700 border border-red-100 p-2.5 rounded-xl">
                          <div className="text-center">
                            <span className="text-[8px] font-black uppercase tracking-wider block font-mono text-red-650">HEFRA VALIDATED</span>
                            <span className="text-[7px] text-slate-500 font-bold block leading-none">No: GH-HEFRA-2026/0121</span>
                          </div>
                        </div>
                      </div>

                      {/* Legal disclaimer footer text */}
                      <div className="text-[10px] text-slate-400 leading-normal border-t border-slate-100 pt-3 select-none">
                        Confidentiality Notice: This document contains clinical testing records from DOC Healthcare systems which are strictly protected by hospital protocol and personal safety covenants. Any tampering with official clinical findings on electronic or printed media is punishable under Ghana Health Council directives.
                      </div>

                    </div>

                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
