import React from 'react';
import { 
  GraduationCap, 
  HeartPulse, 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  BookOpen, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Division } from '../types';
import { 
  WISDATREE_PHONE, 
  WISDATREE_PHONE_DISPLAY, 
  WISDASCHOOL_PHONE, 
  WISDASCHOOL_PHONE_DISPLAY, 
  WISDACARE_PHONE, 
  WISDACARE_PHONE_DISPLAY, 
  BUSINESS_EMAIL, 
  OFFICE_ADDRESS, 
  GOOGLE_MAPS_SEARCH_URL 
} from '../data/contactData';
import wisdaschoolLearningBanner from '../assets/images/wisdaschool_learning_banner.jpg';
import wisdacareLifecycleBanner from '../assets/images/wisdacare_lifecycle_banner.jpg';

interface WisdatreePortalsProps {
  onNavigate: (view: 'home' | 'school' | 'care' | 'about' | 'careers') => void;
  onOpenEnquiry: (division?: Division, interest?: string) => void;
}

export const WisdatreePortals: React.FC<WisdatreePortalsProps> = ({
  onNavigate,
  onOpenEnquiry
}) => {
  return (
    <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Lead */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#168038] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Two Specialized Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2558] tracking-tight">
            Explore Wisdatree Ecosystem
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Wisdatree brings education and wellbeing under one roof. Choose a dedicated pillar below to view full syllabi, webinar schedules, and specialized faculty.
          </p>
        </div>

        {/* 2 Big Pillar Gateway Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Card 1: WisdaSchool Portal */}
          <div className="bg-white rounded-3xl border border-emerald-200/90 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col group">
            <div className="relative aspect-16/9 sm:aspect-21/9 lg:aspect-16/9 overflow-hidden bg-slate-100">
              <img
                src={wisdaschoolLearningBanner}
                alt="WisdaSchool live online classes for children and youth"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#168038] text-white text-[11px] font-bold uppercase tracking-wider mb-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  WisdaSchool Academy
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Live Online Languages, Arts &amp; STEM
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Interactive, live 1-on-1 and small cohort coaching connecting learners to cultural heritage and academic excellence. 
                </p>

                {/* 7 Subjects Pill Badges */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    7 Graded Subjects Offered:
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="px-3 py-1 rounded-lg bg-emerald-50 text-[#168038] font-bold border border-emerald-200">
                      தமிழ் (Tamil)
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-800 font-medium border border-amber-200">
                      हिन्दी (Hindi)
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-teal-50 text-teal-800 font-medium border border-teal-200">
                      മലയാളം (Malayalam)
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-rose-50 text-rose-800 font-medium border border-rose-200">
                      Bharatanatyam
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-purple-50 text-purple-800 font-medium border border-purple-200">
                      Carnatic Music
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-sky-50 text-sky-800 font-medium border border-sky-200">
                      Mathematics
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-medium border border-indigo-200">
                      Science
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#168038]" />
                    <span>Native Language Mentors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#168038]" />
                    <span>Small Batches (Max 4-5)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#168038]" />
                    <span>Flexible Global Timezones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#168038]" />
                    <span>Graded Course Certificates</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  onClick={() => onNavigate('school')}
                  className="px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#168038] hover:bg-[#136e2f] shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span>Open WisdaSchool Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${WISDASCHOOL_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#168038]" />
                  <span>Call/WhatsApp: {WISDASCHOOL_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: WisdaCare Portal */}
          <div className="bg-white rounded-3xl border border-blue-200/90 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col group">
            <div className="relative aspect-16/9 sm:aspect-21/9 lg:aspect-16/9 overflow-hidden bg-slate-100">
              <img
                src={wisdacareLifecycleBanner}
                alt="WisdaCare doctor-guided maternal and family healthcare"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0a2558] text-white text-[11px] font-bold uppercase tracking-wider mb-1">
                  <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
                  WisdaCare Health &amp; Wellness
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Doctor-Guided Maternal &amp; Family Care
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Evidence-based health education designed and handled exclusively by certified doctors and medical practitioners, demystifying healthcare without confusing jargon.
                </p>

                {/* Featured Upcoming Webinar Callout */}
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Upcoming Live Webinar · Dec 12 (11 AM – 12 PM IST)</span>
                  </div>
                  <h4 className="font-extrabold text-[#0a2558] text-xs sm:text-sm">
                    Motherhood Diaries – Episode 2: Two Pink Lines. Now What?
                  </h4>
                  <p className="text-[11px] text-emerald-800">
                    FREE first-trimester webinar with Dr. Nandhini for Mom-to-be &amp; Dad-to-be.
                  </p>
                </div>

                {/* Health Focus Areas */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Key Health &amp; Wellness Modules:
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="px-3 py-1 rounded-lg bg-blue-50 text-[#0a2558] font-bold border border-blue-200">
                      Motherhood Diaries
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-medium border border-emerald-200">
                      Pregnancy Trimester Care
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-purple-50 text-purple-800 font-medium border border-purple-200">
                      Women's Hormonal Balance
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-pink-50 text-pink-800 font-medium border border-pink-200">
                      Child Growth Milestones
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-cyan-50 text-cyan-800 font-medium border border-cyan-200">
                      Teen Health &amp; Puberty
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-800 font-medium border border-amber-200">
                      Preventive Nutrition
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Certified Medical Doctors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Live Doctor Q&amp;A Webinars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>100% Free Community Sessions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Safe &amp; Respectful Atmosphere</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  onClick={() => onNavigate('care')}
                  className="px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0a2558] hover:bg-[#081d45] shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span>Open WisdaCare Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${WISDACARE_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-blue-600" />
                  <span>Call/WhatsApp: {WISDACARE_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Registered Office & Direct Contact Section */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168038]">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Headquarters &amp; Physical Location</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a2558]">
                Visit Us or Reach Out Today
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-lg">
                Wisdatree operates worldwide online, anchored from our registered campus in Chennai, Tamil Nadu. Feel free to contact our admissions desk or wellness coordinators directly.
              </p>
              
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-1">
                <span className="font-bold text-slate-900 block">Registered Address:</span>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {OFFICE_ADDRESS}
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <a
                    href={GOOGLE_MAPS_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#168038] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                <div className="p-2 rounded-xl bg-[#168038] text-white w-fit">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Wisdatree &amp; WisdaSchool</h4>
                  <p className="text-xs text-slate-500">Live online courses, Tamil, Arts &amp; STEM</p>
                </div>
                <div className="pt-1">
                  <a
                    href={`https://wa.me/${WISDATREE_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-300 font-extrabold text-sm text-[#168038] hover:bg-emerald-100 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{WISDATREE_PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-2">
                <div className="p-2 rounded-xl bg-[#0a2558] text-white w-fit">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">WisdaCare Health Desk</h4>
                  <p className="text-xs text-slate-500">Doctor consultations &amp; webinars</p>
                </div>
                <div className="pt-1">
                  <a
                    href={`https://wa.me/${WISDACARE_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-blue-300 font-extrabold text-sm text-[#0a2558] hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{WISDACARE_PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
