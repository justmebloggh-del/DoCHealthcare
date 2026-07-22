/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import DoctorsView from './components/DoctorsView';
import BookingView from './components/BookingView';
import EmergencyView from './components/EmergencyView';
import ContactView from './components/ContactView';
import PortalView from './components/PortalView';
import BlogView from './components/BlogView';
import CareersView from './components/CareersView';
import WhatsAppChat from './components/WhatsAppChat';
import { Page } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShieldCheck, Activity } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  
  // Theme state - locked to light mode white layout as requested
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  // Custom initial medical preloader state
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Trigger loading animation timeout mimic
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  // Update dark mode classes
  const toggleDarkMode = () => {
    // Locked to light white and red/blue-black theme
    setDarkMode(false);
  };

  // Render active page view
  const renderPageView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutView />;
      case 'services':
        return (
          <ServicesView 
            setCurrentPage={setCurrentPage} 
            setSelectedDeptId={setSelectedDeptId} 
          />
        );
      case 'doctors':
        return <DoctorsView setCurrentPage={setCurrentPage} />;
      case 'booking':
        return (
          <BookingView 
            setCurrentPage={setCurrentPage}
            selectedDeptId={selectedDeptId}
            selectedDoctorId={selectedDoctorId}
            setSelectedDeptId={setSelectedDeptId}
            setSelectedDoctorId={setSelectedDoctorId}
          />
        );
      case 'emergency':
        return <EmergencyView setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactView setCurrentPage={setCurrentPage} />;
      case 'portal':
        return <PortalView />;
      case 'blog':
        return <BlogView setCurrentPage={setCurrentPage} />;
      case 'careers':
        return <CareersView />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="">
      <div className="min-h-screen bg-white text-slate-800 flex flex-col transition-colors duration-300 antialiased font-sans">
        
        {/* Pre-loader Animation Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              id="global-portal-preloader"
              className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center text-white"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="space-y-6 text-center">
                
                {/* Heartbeat pulse animation */}
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    className="absolute w-20 h-20 bg-red-550/20 rounded-full"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  />
                  <div className="relative z-10 w-14 h-14 bg-gradient-to-br from-red-650 to-red-800 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/20 shadow-inner">
                    <Heart className="w-7 h-7 text-white fill-white/10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-extrabold tracking-wide uppercase font-sans">
                    DOC HEALTHCARE
                  </h2>
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest leading-none">
                    Excellence, Cleanliness, and Trusted Care
                  </p>
                </div>

                <div className="flex justify-center pt-2">
                  <Activity className="w-5 h-5 text-red-500 animate-pulse" />
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header navigation bar */}
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode} 
        />

        {/* Scrollable Main body with smooth stagger/fade in and out transitions */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              id="active-view-container"
            >
              {renderPageView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* WhatsApp Floating support assistance */}
        <WhatsAppChat />

        {/* Global Footer info details */}
        <Footer setCurrentPage={setCurrentPage} />

      </div>
    </div>
  );
}
