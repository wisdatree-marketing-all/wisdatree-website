/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WisdatreePortals } from './components/WisdatreePortals';
import { WisdaSchoolHub } from './components/WisdaSchoolHub';
import { WisdaCareHub } from './components/WisdaCareHub';
import { CareersSection } from './components/CareersSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { CareersModal } from './components/CareersModal';
import { PolicyModal } from './components/PolicyModal';
import { Division } from './types';
import { MessageCircle, HeartPulse, GraduationCap, ArrowUp, ArrowLeft } from 'lucide-react';
import { WISDASCHOOL_PHONE_DISPLAY, WISDACARE_PHONE_DISPLAY } from './data/contactData';

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'school' | 'care' | 'about' | 'careers'>('home');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDivision, setEnquiryDivision] = useState<Division>('WisdaSchool');
  const [enquiryInterest, setEnquiryInterest] = useState<string>('');
  const [careersOpen, setCareersOpen] = useState(false);
  const [careersRole, setCareersRole] = useState<string>('Tamil Language Educator / Tutor');
  const [policyKey, setPolicyKey] = useState<'rescheduling' | 'refund' | 'privacy' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [autoOpenRegistration, setAutoOpenRegistration] = useState(false);

  // Sync routing from URL hash and pathname
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();

      if (path.includes('/register') || hash.includes('register')) {
        setActiveView('care');
        setAutoOpenRegistration(true);
        document.title = 'Register via WhatsApp Form | Motherhood Diaries Episode 2 - WisdaCare';
      } else if (path.includes('/school') || hash.includes('school')) {
        setActiveView('school');
        setAutoOpenRegistration(false);
        document.title = 'WisdaSchool | Live Online Tamil, Hindi, Malayalam, Bharatanatyam & STEM - Wisdatree';
      } else if (path.includes('/care') || hash.includes('care')) {
        setActiveView('care');
        setAutoOpenRegistration(false);
        document.title = 'WisdaCare | Doctor-Guided Maternal Health & Motherhood Diaries Webinars - Wisdatree';
      } else if (path.includes('/career') || hash.includes('career')) {
        setActiveView('careers');
        setAutoOpenRegistration(false);
        document.title = 'Careers at Wisdatree | Educator & Faculty Recruitment';
      } else if (path.includes('/about') || hash.includes('about')) {
        setActiveView('about');
        setAutoOpenRegistration(false);
        document.title = 'About Wisdatree | Holistic Learning & Family Wellbeing Ecosystem';
      } else {
        setActiveView('home');
        setAutoOpenRegistration(false);
        document.title = 'Wisdatree | WisdaSchool (Tamil, Arts & STEM) & WisdaCare (Health & Wellness)';
      }
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Back to top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (view: 'home' | 'school' | 'care' | 'about' | 'careers') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (view === 'home') {
      window.location.hash = '';
      document.title = 'Wisdatree | WisdaSchool (Tamil, Arts & STEM) & WisdaCare (Health & Wellness)';
    } else {
      window.location.hash = `#${view}`;
      if (view === 'school') {
        document.title = 'WisdaSchool | Live Online Tamil, Hindi, Malayalam, Bharatanatyam & STEM - Wisdatree';
      } else if (view === 'care') {
        document.title = 'WisdaCare | Doctor-Guided Maternal Health & Motherhood Diaries Webinars - Wisdatree';
      } else if (view === 'about') {
        document.title = 'About Wisdatree | Holistic Learning & Family Wellbeing Ecosystem';
      } else if (view === 'careers') {
        document.title = 'Careers at Wisdatree | Educator & Faculty Recruitment';
      }
    }
  };

  const handleOpenEnquiry = (division: Division = 'General', interest: string = '') => {
    setEnquiryDivision(division);
    setEnquiryInterest(interest);
    setEnquiryOpen(true);
  };

  const handleOpenCareers = (role: string = 'Tamil Language Educator / Tutor') => {
    setCareersRole(role);
    setCareersOpen(true);
  };

  const handleOpenPolicy = (key: 'rescheduling' | 'refund' | 'privacy') => {
    setPolicyKey(key);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfc] text-slate-800 selection:bg-[#168038] selection:text-white">
      {/* Navigation */}
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenCareers={() => handleOpenCareers()}
        onOpenPolicy={handleOpenPolicy}
      />

      {/* Main Content Area based on View */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            {/* Main Wisdatree Ecosystem Overview */}
            <HeroSection
              onNavigate={handleNavigate}
              onOpenEnquiry={handleOpenEnquiry}
            />
            {/* The 2-Pillar Gateway Section (WisdaSchool & WisdaCare Portals + Headquarters Contact) */}
            <WisdatreePortals
              onNavigate={handleNavigate}
              onOpenEnquiry={handleOpenEnquiry}
            />
            {/* About Wisdatree & Vision */}
            <AboutSection
              onOpenEnquiry={() => handleOpenEnquiry('General')}
              onOpenCareers={() => handleOpenCareers()}
            />
          </>
        )}

        {activeView === 'school' && (
          <>
            {/* Dedicated WisdaSchool Hub View */}
            <div className="bg-emerald-50/50 py-8 border-b border-emerald-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168038]">
                    <button
                      onClick={() => handleNavigate('home')}
                      className="hover:underline flex items-center gap-1 text-slate-500 hover:text-[#168038]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Wisdatree Home</span>
                    </button>
                    <span className="text-slate-300">/</span>
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>WisdaSchool Hub</span>
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a2558]">
                    Live Online Courses &amp; Structured Syllabi
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Online Tamil, Hindi, Malayalam, Bharatanatyam, Carnatic Vocal, Math &amp; Science
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    onClick={() => handleOpenEnquiry('WisdaSchool')}
                    className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#168038] hover:bg-[#136e2f] shadow-xs flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp ({WISDASCHOOL_PHONE_DISPLAY})</span>
                  </button>
                </div>
              </div>
            </div>
            <WisdaSchoolHub onOpenEnquiry={handleOpenEnquiry} />
          </>
        )}

        {activeView === 'care' && (
          <>
            {/* Dedicated WisdaCare Hub View */}
            <div className="bg-blue-50/50 py-8 border-b border-blue-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a2558]">
                    <button
                      onClick={() => handleNavigate('home')}
                      className="hover:underline flex items-center gap-1 text-slate-500 hover:text-[#0a2558]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Wisdatree Home</span>
                    </button>
                    <span className="text-slate-300">/</span>
                    <span className="flex items-center gap-1">
                      <HeartPulse className="w-4 h-4 text-emerald-600" />
                      <span>WisdaCare Hub</span>
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a2558]">
                    Maternal Health, Wellness &amp; Doctor Q&amp;As
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Certified Medical Practitioners · Signature Motherhood Diaries · Free Community Webinars
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    onClick={() => handleOpenEnquiry('WisdaCare')}
                    className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0a2558] hover:bg-[#081d45] shadow-xs flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Connect with WisdaCare ({WISDACARE_PHONE_DISPLAY})</span>
                  </button>
                </div>
              </div>
            </div>
            <WisdaCareHub onOpenEnquiry={handleOpenEnquiry} autoOpenRegistration={autoOpenRegistration} />
          </>
        )}

        {activeView === 'careers' && (
          <>
            {/* Dedicated Careers Hub View */}
            <div className="bg-amber-50/40 py-8 border-b border-amber-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Wisdatree Faculty Recruitment
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a2558] mt-1">
                    Join Our Teaching &amp; Content Team
                  </h1>
                </div>
                <button
                  onClick={() => handleOpenCareers()}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#168038] hover:bg-[#136e2f] shadow-xs flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Submit Application via WhatsApp</span>
                </button>
              </div>
            </div>
            <CareersSection onOpenCareers={handleOpenCareers} />
          </>
        )}

        {activeView === 'about' && (
          <>
            <AboutSection
              onOpenEnquiry={() => handleOpenEnquiry('General')}
              onOpenCareers={() => handleOpenCareers()}
            />
          </>
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenCareers={() => handleOpenCareers()}
        onOpenPolicy={handleOpenPolicy}
      />

      {/* Floating Action WhatsApp Button at Bottom Right */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-white text-slate-700 shadow-md border border-slate-200 hover:bg-slate-50 transition-all hover:-translate-y-0.5"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => handleOpenEnquiry(activeView === 'care' ? 'WisdaCare' : 'WisdaSchool')}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#168038] hover:bg-[#136e2f] text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-900/25 active:scale-95 transition-all group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </button>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultDivision={enquiryDivision}
        defaultInterest={enquiryInterest}
      />

      {/* Careers Modal */}
      <CareersModal
        isOpen={careersOpen}
        onClose={() => setCareersOpen(false)}
        defaultRole={careersRole}
      />

      {/* Policy Reader Modal */}
      <PolicyModal
        policyKey={policyKey}
        onClose={() => setPolicyKey(null)}
        onSelectPolicy={handleOpenPolicy}
      />
    </div>
  );
}
