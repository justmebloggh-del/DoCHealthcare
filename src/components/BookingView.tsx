import React, { useState, useEffect } from 'react';
import { Page, AppointmentInput, Appointment } from '../types';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data';
import { submitPreRegistration } from '../lib/publicForms';
import { 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  ArrowLeft, 
  FileText, 
  Download,
  Activity,
  Heart,
  Shield,
  Stethoscope
} from 'lucide-react';

interface BookingViewProps {
  setCurrentPage: (page: Page) => void;
  selectedDeptId?: string;
  selectedDoctorId?: string;
  setSelectedDeptId?: (id: string) => void;
  setSelectedDoctorId?: (id: string) => void;
}

export default function BookingView({ 
  setCurrentPage, 
  selectedDeptId, 
  selectedDoctorId,
  setSelectedDeptId,
  setSelectedDoctorId
}: BookingViewProps) {
  
  // Form values
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [deptId, setDeptId] = useState(selectedDeptId || '');
  const [doctorId, setDoctorId] = useState(selectedDoctorId || '');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [symptoms, setSymptoms] = useState('');

  // Validation states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successAppointment, setSuccessAppointment] = useState<Appointment | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Sync state if props change from parent
  useEffect(() => {
    if (selectedDeptId) setDeptId(selectedDeptId);
    if (selectedDoctorId) setDoctorId(selectedDoctorId);
  }, [selectedDeptId, selectedDoctorId]);

  // Handle department change to clean or update preferred doctor
  const handleDeptChange = (newDeptId: string) => {
    setDeptId(newDeptId);
    setDoctorId(''); // reset doctor
    if (setSelectedDeptId) setSelectedDeptId(newDeptId);
    if (setSelectedDoctorId) setSelectedDoctorId('');
  };

  // Get doctors list for the chosen department
  const getFilteredDoctors = () => {
    if (!deptId) return DOCTORS;
    // Map department index or string match
    const dept = DEPARTMENTS.find(d => d.id === deptId);
    if (!dept) return DOCTORS;
    
    // In our mock data, let's filter by department name
    return DOCTORS.filter(doc => doc.specialty.toLowerCase().includes(dept.name.toLowerCase().split(' ')[0]));
  };

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!fullName.trim()) tempErrors.fullName = "Full name is required";
    
    // Ghanaian phone validation
    // Format: 10 digits starting with 0, or with 233
    const phoneRegex = /^(\+233|233|0)?[235][0-9]{8}$/;
    if (!phoneNumber) {
      tempErrors.phoneNumber = "Phone number is required";
    } else if (!phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
      tempErrors.phoneNumber = "Please enter a valid Ghanaian phone number (e.g. 0244123456 or +233 55 123 4567)";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Email address is required";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!deptId) tempErrors.deptId = "Please select a clinical department";
    if (!doctorId) tempErrors.doctorId = "Please select your preferred consultant";

    // Date validation (must not be in the past)
    if (!date) {
      tempErrors.date = "Please choose an appointment date";
    } else {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = "Appointment date cannot be in the past. Select a future date.";
      }
    }

    if (!timeSlot) tempErrors.timeSlot = "Please choose an outpatient hour slot";
    if (!symptoms.trim()) tempErrors.symptoms = "Brief details about symptoms or medical request help us triage slot priority";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const chosenDoctor = DOCTORS.find(d => d.id === doctorId);
    const chosenDept = DEPARTMENTS.find(d => d.id === deptId);

    const error = await submitPreRegistration({
      fullName,
      phone: phoneNumber,
      email,
      department: chosenDept?.name,
      doctor: chosenDoctor?.name,
      requestedDate: date,
      timeSlot,
      reason: symptoms,
    });

    setIsSubmitting(false);
    if (error) {
      setSubmitError(error);
      return;
    }

    const newAppointment: Appointment = {
      id: `DOC-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName,
      phone: phoneNumber,
      email,
      departmentId: deptId,
      doctorId: doctorId,
      date,
      timeSlot,
      symptoms,
      createdAt: new Date().toISOString(),
      status: 'Confirmed'
    };

    setSuccessAppointment(newAppointment);

    // Clean form inputs
    setFullName('');
    setPhoneNumber('');
    setEmail('');
    setSymptoms('');
    setDate('');
    setTimeSlot('');

    // Clean selections in parent as well
    if (setSelectedDeptId) setSelectedDeptId('');
    if (setSelectedDoctorId) setSelectedDoctorId('');
  };

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {!successAppointment ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form Info guidelines */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-extrabold text-amber-950 uppercase tracking-widest bg-amber-400 px-3 py-1 rounded-full border border-amber-500 inline-block">
              Registration Portal
            </span>
            <h2 className="text-3xl font-extrabold text-slate-905 dark:text-white tracking-tight">
              Pre-Register Your Consultation Slot
            </h2>
            <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
              We operate an modern digital scheduling queue system. Pre-registering online helps lower outpatient queue times to less than 15 minutes, syncing details directly to the consultant's consulting terminal.
            </p>

            {/* Quick trust metrics */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">Secure HIPAA Encryption</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">All medical journals and symptoms logs are securely processed and accessible only by licensing staff.</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-600 flex items-center justify-center shrink-0">
                  <Heart size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">National Insurance Cover (NHIS)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Bring your physical NHIS card or validated private insurance chip on-arrival for fast billing reviews.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">Direct Confirmation Alert</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">An automatic confirmation code is issued for download instantly on successful registration, complete with queue numbers.</p>
                </div>
              </div>
            </div>

            {/* Inpatient emergency alert */}
            <div className="p-4 bg-orange-50/60 dark:bg-amber-950/20 rounded-2xl border border-orange-100 dark:border-amber-900/30 text-xs text-slate-705 dark:text-slate-350">
              <strong className="text-orange-850 dark:text-amber-450 flex items-center gap-1.5 mb-1">
                <AlertCircle size={15} />
                Immediate Emergency Cases Not Recommended Here
              </strong>
              If the patient requires urgent trauma resuscitation, sudden stroke care, severe poisoning assistance or maternal delivery support, please do not use this booking form of outpatient care. Jump to our 24/7 dispatcher instead.
              <button 
                onClick={() => setCurrentPage('emergency')} 
                className="text-rose-600 hover:underline block font-bold mt-2 uppercase tracking-wide cursor-pointer"
              >
                Access Emergency Dispatcher &rarr;
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 rounded-3xl p-6 md:p-8 shadow-sm">
            
            <form onSubmit={handleBookingSubmit} className="space-y-6" id="consultation-booking-form">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white uppercase tracking-wider pb-4 border-b border-slate-100 dark:border-slate-805">
                Pre-Registration Questionnaire
              </h3>

              {/* Grid 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full name */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-name" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Patient Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <User size={14} />
                    </span>
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="e.g. Kwabena Boateng"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                        errors.fullName ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.fullName && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.fullName}</p>}
                </div>

                {/* Local Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-phone" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Ghana Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Phone size={14} />
                    </span>
                    <input
                      id="booking-phone"
                      type="text"
                      placeholder="e.g. 055 123 4567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                        errors.phoneNumber ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.phoneNumber && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.phoneNumber}</p>}
                </div>

              </div>

              {/* Grid 2: Email & Department */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Email address */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-email" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail size={14} />
                    </span>
                    <input
                      id="booking-email"
                      type="email"
                      placeholder="e.g. kwabena@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                        errors.email ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.email}</p>}
                </div>

                {/* Department Selector */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-dept" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Select Department
                  </label>
                  <select
                    id="booking-dept"
                    value={deptId}
                    onChange={(e) => handleDeptChange(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer ${
                      errors.deptId ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <option value="">-- Choose department clinic --</option>
                    {DEPARTMENTS.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                  {errors.deptId && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.deptId}</p>}
                </div>

              </div>

              {/* Grid 3: Doctor & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Preferred Doctor */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-doctor" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Preferred Doctor
                  </label>
                  <select
                    id="booking-doctor"
                    value={doctorId}
                    disabled={!deptId}
                    onChange={(e) => {
                      setDoctorId(e.target.value);
                      if (setSelectedDoctorId) setSelectedDoctorId(e.target.value);
                    }}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      errors.doctorId ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <option value="">
                      {!deptId ? "-- Select department first --" : "-- Choose a practitioner --"}
                    </option>
                    {getFilteredDoctors().map(doc => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.specialty} - {doc.location})
                      </option>
                    ))}
                  </select>
                  {errors.doctorId && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.doctorId}</p>}
                </div>

                {/* Appointment Date */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-date" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Preferred Calendar Date
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar size={14} />
                    </span>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                        errors.date ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.date && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.date}</p>}
                </div>

              </div>

              {/* Layout for single columns: Timeslot & Symptoms */}
              <div className="space-y-4">
                
                {/* Hour slots selection */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Preferred Time Slot Range
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["08:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "12:00 PM - 02:00 PM", "02:00 PM - 04:00 PM"].map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setTimeSlot(slot)}
                        className={`py-2 px-3 border rounded-xl text-xs font-semibold text-center cursor-pointer transition-colors ${
                          timeSlot === slot
                            ? 'bg-emerald-600 border-emerald-500 text-white shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                        id={`time-slot-${slot.replace(/\s+/g, '-')}`}
                      >
                        {slot.split(' ')[0]} {slot.split(' ')[1]}
                      </button>
                    ))}
                  </div>
                  {errors.timeSlot && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.timeSlot}</p>}
                </div>

                {/* Symptoms description */}
                <div className="space-y-1.5">
                  <label htmlFor="booking-symptoms" className="text-xs font-bold text-slate-505 dark:text-slate-300 block uppercase tracking-wider">
                    Symptom Overview / Notes for doctor
                  </label>
                  <textarea
                    id="booking-symptoms"
                    rows={4}
                    placeholder="Provide a brief explanation (e.g. constant malaria-like high chills, obstetric checkup review, vaccination requirement, etc.)"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-3.5 text-xs text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 ${
                      errors.symptoms ? 'border-rose-455 ring-1 ring-rose-350' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  ></textarea>
                  {errors.symptoms && <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1 font-sans"><AlertCircle size={10} /> {errors.symptoms}</p>}
                </div>

              </div>

              {submitError && (
                <p className="text-xs text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl px-3.5 py-2.5 flex items-center gap-1.5">
                  <AlertCircle size={12} /> {submitError}
                </p>
              )}

              {/* Submit Button */}
              <button
                id="submit-booking-form-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-wait"
              >
                {isSubmitting ? "Validating & Booking Slot..." : "Secure Consultation Ticket"}
              </button>

            </form>

          </div>

        </div>
      ) : (
        /* SUCCESS RECEIPT Badges block - Visual and detailed */
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border-2 border-emerald-500/30 rounded-3xl overflow-hidden shadow-2xl" id="appointment-successbg">
          
          {/* Top header badge */}
          <div className="bg-emerald-600 p-6 text-white text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-2">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-extrabold tracking-tight">Consultation Request Received</h3>
            <p className="text-xs text-emerald-100 font-medium">Our front desk will review your request and confirm your slot shortly</p>
          </div>

          <div className="p-6 md:p-8 space-y-6">

            {/* Core Reference Details */}
            <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-105 dark:border-slate-805 space-y-4 font-sans text-xs">

              <div className="flex justify-between items-center pb-3 border-b border-slate-200/50 dark:border-slate-800">
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px] block">Booking Ref Code</span>
                  <strong className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
                    {successAppointment.id}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px] block">Status</span>
                  <span className="bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-305 px-2.5 py-1 rounded-full font-bold text-[10px] inline-block mt-0.5 border border-amber-100/30">
                    Pending Review
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Patient Name</span>
                  <p className="font-extrabold text-slate-800 dark:text-white">
                    {successAppointment.fullName}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Registered Contact</span>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">
                    {successAppointment.phone} &bull; {successAppointment.email}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Department</span>
                  <p className="font-extrabold text-slate-800 dark:text-white">
                    {DEPARTMENTS.find(d => d.id === successAppointment.departmentId)?.name || 'General Division'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Consulting Physician</span>
                  <p className="font-extrabold text-emerald-600 dark:text-emerald-400">
                    {DOCTORS.find(d => d.id === successAppointment.doctorId)?.name || 'Outpatient Doctor'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Assigned Date</span>
                  <p className="font-extrabold text-slate-850 dark:text-white flex items-center gap-1">
                    <Calendar size={13} className="text-emerald-500" />
                    <span>{successAppointment.date}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Scheduled Timeslot</span>
                  <p className="font-extrabold text-slate-850 dark:text-white flex items-center gap-1">
                    <Clock size={13} className="text-emerald-500" />
                    <span>{successAppointment.timeSlot}</span>
                  </p>
                </div>

              </div>

              {/* Location metadata */}
              <div className="pt-3 border-t border-slate-200/50 dark:border-slate-800 text-[11px] leading-relaxed text-slate-600 dark:text-slate-350">
                <MapPin size={12} className="text-emerald-500 inline mr-1" />
                <strong>Branch Venue: </strong> 
                {DOCTORS.find(d => d.id === successAppointment.doctorId)?.location === 'Teshie Beach Road OPD & Lab Hub' 
                  ? HOSPITAL_INFO.locations[1].address 
                  : HOSPITAL_INFO.locations[0].address}
              </div>

            </div>

            {/* Preparation notice guidelines checklist */}
            <div className="space-y-3 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-xs">
              <h4 className="font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest text-[10px] flex items-center gap-1">
                <Shield size={14} />
                Arrival instructions (Important)
              </h4>
              <ul className="space-y-1.5 text-slate-705 dark:text-slate-350 list-disc pl-4 leading-normal">
                <li>Arrive at the selected selected clinic exactly <strong>15 minutes</strong> before your scheduled time slot to clear biometrics.</li>
                <li>Present your unique reference code <strong>{successAppointment.id}</strong> at the front reception OPD kiosk.</li>
                <li>If consulting with NHIS, make sure to bring your valid physical biometric card.</li>
                <li>In case of delays or rescheduling, contact DOC Healthcare support desk instantly via <strong>{HOSPITAL_INFO.locations[0].phone}</strong>.</li>
              </ul>
            </div>

            {/* Actions button */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                id="success-print-btn"
                onClick={() => alert(`Receipt configuration code ${successAppointment.id} saved. In a real environment, this triggers a PDF download overlay.`)}
                className="flex-1 py-3 bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer hover:bg-slate-800 flex items-center justify-center gap-1.5"
              >
                <Download size={14} />
                <span>Save Consultation Ticket</span>
              </button>

              <button
                id="book-another-success-btn"
                onClick={() => setSuccessAppointment(null)}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer text-center"
              >
                Book Another Slot
              </button>
            </div>

            <div className="text-center">
              <button 
                id="back-to-home-success-btn"
                onClick={() => setCurrentPage('home')} 
                className="text-xs font-bold text-slate-400 hover:text-slate-605 underline cursor-pointer"
              >
                Back to DOC Healthcare Home
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
