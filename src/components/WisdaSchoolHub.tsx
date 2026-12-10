import React, { useState } from 'react';
import { 
  GraduationCap, 
  MessageCircle, 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Clock, 
  Users, 
  Layers, 
  CheckCircle,
  Music,
  Compass,
  ArrowRight
} from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { Course, CourseCategory, Division } from '../types';
import { WISDASCHOOL_PHONE, WISDASCHOOL_PHONE_DISPLAY } from '../data/contactData';
import wisdaschoolLearningBanner from '../assets/images/wisdaschool_learning_banner.jpg';

interface WisdaSchoolHubProps {
  onOpenEnquiry: (division?: Division, interest?: string) => void;
}

export const WisdaSchoolHub: React.FC<WisdaSchoolHubProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const filteredCourses = selectedCategory === 'all'
    ? COURSES_DATA
    : COURSES_DATA.filter((c) => c.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedCourseId(expandedCourseId === id ? null : id);
  };

  return (
    <section id="wisdaschool" className="py-12 sm:py-16 lg:py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Featured Learning Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168038]">
              <GraduationCap className="w-4 h-4" />
              <span>WisdaSchool Hub · Comprehensive Curriculum</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2558] tracking-tight">
              Language pathways, classical arts &amp; conceptual STEM.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Live online instruction with structured learning stages, cultural depth, and experienced mentors. We currently offer <strong className="text-slate-900 font-semibold">Tamil, Hindi, Malayalam, Bharatanatyam, Carnatic Music, Mathematics, and Science</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-1 text-xs text-slate-700 font-medium">
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#168038] font-semibold">
                ✓ 7 Graded Syllabi
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                1-on-1 &amp; Small Cohorts
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Native Language Mentors
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Flexible Global Timezones
              </span>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onOpenEnquiry('WisdaSchool')}
                className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-[#168038] hover:bg-[#136e2f] shadow-xs transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire for Classes ({WISDASCHOOL_PHONE_DISPLAY})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/90 bg-white group">
              <img
                src={wisdaschoolLearningBanner}
                alt="WisdaSchool interactive online learning with children, teacher, books, and heritage"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                loading="eager"
              />
              <div className="p-3 bg-white/95 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-[#168038] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  WisdaSchool Live Classrooms
                </span>
                <span className="text-[11px] text-slate-500 font-medium">Interactive Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (Segmented Button Control) */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit mb-8 overflow-x-auto max-w-full">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-white text-[#0a2558] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All 7 Subjects ({COURSES_DATA.length})
          </button>
          <button
            onClick={() => setSelectedCategory('languages')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedCategory === 'languages'
                ? 'bg-white text-[#168038] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Languages (Tamil, Hindi, Malayalam)
          </button>
          <button
            onClick={() => setSelectedCategory('arts')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedCategory === 'arts'
                ? 'bg-white text-[#b91c1c] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Classical Performing Arts
          </button>
          <button
            onClick={() => setSelectedCategory('stem')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedCategory === 'stem'
                ? 'bg-white text-[#0284c7] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            STEM &amp; Reasoning
          </button>
        </div>

        {/* Course Cards Grid */}
        <div className="space-y-6">
          {filteredCourses.map((course: Course) => {
            const isExpanded = expandedCourseId === course.id;

            return (
              <div
                key={course.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden"
              >
                {/* Main Card Header Bar */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="flex-1 space-y-3">
                      {/* Native Script Badge & Category */}
                      <div className="flex items-center gap-3 flex-wrap">
                        {course.nativeName && (
                          <span
                            className="text-base sm:text-lg font-bold px-3 py-1 rounded-xl bg-slate-100 text-slate-800 tracking-wide"
                            style={{ borderLeft: `3px solid ${course.accentColor}` }}
                          >
                            {course.nativeName}
                          </span>
                        )}
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {course.kicker}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs font-medium text-slate-600">
                          {course.levelCount}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs font-medium text-slate-600">
                          {course.totalSessions}
                        </span>
                      </div>

                      {/* Course Title & Tagline */}
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a2558] tracking-tight">
                          {course.name}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-slate-600 mt-1">
                          {course.tagline}
                        </p>
                      </div>

                      {/* Paragraph Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                        {course.description}
                      </p>

                      {/* Key Facts Pill-Free Row */}
                      <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span>{course.ageGroup}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span>{course.deliveryMode}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Layers className="w-4 h-4 text-slate-400" />
                          <span>{course.levels.length} Graded Syllabus Stages</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Block */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end gap-3 shrink-0 pt-2 lg:pt-0">
                      <button
                        onClick={() => onOpenEnquiry('WisdaSchool', `${course.name} Course`)}
                        className="px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-[#168038] hover:bg-[#136e2f] shadow-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enquire on WhatsApp ↗</span>
                      </button>

                      <button
                        onClick={() => toggleExpand(course.id)}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 ${
                          isExpanded 
                            ? 'bg-emerald-100 text-[#168038] hover:bg-emerald-200' 
                            : 'text-slate-700 bg-slate-100 hover:bg-slate-200'
                        }`}
                      >
                        <span>
                          {isExpanded 
                            ? (course.id === 'tamil' ? 'Minimize Tamil Levels ▴' : 'Hide Syllabus Stages ▴')
                            : (course.id === 'tamil' ? 'Expand Tamil Classes in Detail (7 Levels) ▾' : 'View Syllabus Stages ▾')}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Progressive Stages Overview Strip (Minimized summary) */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-2.5 flex-wrap gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {course.id === 'tamil' ? 'Tamil Syllabus Overview (Minimized):' : 'Progressive Learning Stages:'}
                      </span>
                      {course.id === 'tamil' && (
                        <button
                          onClick={() => toggleExpand('tamil')}
                          className="text-[11px] font-bold text-[#168038] hover:underline flex items-center gap-1"
                        >
                          <span>{isExpanded ? 'Minimize levels' : 'Click to expand all 7 levels in detail'}</span>
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      )}
                    </div>

                    {course.id === 'tamil' ? (
                      /* Minimized Compact Tier Summary for Tamil */
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                          <div className="font-bold text-[#168038] text-[11px] uppercase tracking-wide">
                            Stage 1: Foundation (Levels 1–2)
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            Arumbu (அரும்பு) &amp; Mottu (மொட்டு) · Alphabet phonetics &amp; daily words
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                          <div className="font-bold text-[#168038] text-[11px] uppercase tracking-wide">
                            Stage 2: Conversational (Levels 3–4)
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            Mugai (முகை) &amp; Malar (மலர்) · Sentences, dialogues &amp; Aathichudi
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                          <div className="font-bold text-[#168038] text-[11px] uppercase tracking-wide">
                            Stage 3: Mastery (Levels 5–7)
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            Alar (அலர்), Vee (வீ) &amp; Semmal (செம்மல்) · Thirukkural &amp; eloquence
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Standard Pill Strip for Other Courses */
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {course.levels.map((lvl, idx) => (
                          <React.Fragment key={idx}>
                            <span className="font-semibold text-slate-800 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                              {lvl.name.split(':')[1]?.trim() || lvl.name}
                            </span>
                            {idx < course.levels.length - 1 && (
                              <span className="text-slate-300 font-bold">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded Syllabus Breakdown Drawer */}
                {isExpanded && (
                  <div className="bg-slate-50/90 border-t border-slate-200/80 p-6 sm:p-8 space-y-6 animate-in slide-in-from-top-2 duration-150">
                    <div>
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[#0a2558]">
                          {course.id === 'tamil' ? 'Full 7-Level Tamil Curriculum Breakdown' : 'Detailed Curriculum Breakdown & Learning Milestones'}
                        </h4>
                        <button
                          onClick={() => toggleExpand(course.id)}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                        >
                          <span>Minimize Details</span>
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {course.levels.map((level, lIdx) => (
                          <div
                            key={lIdx}
                            className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: course.accentColor }}
                              />
                              <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                                {level.name}
                              </h5>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed pl-4.5">
                              {level.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Course Features */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        Instructional Methodology &amp; Student Support
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {course.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-[#168038] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA within expanded view */}
                    <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                      <p className="text-xs text-slate-500">
                        Sessions are scheduled in convenient weekend and evening slots to accommodate global time zones (IST, GST, GMT, EST, PST).
                      </p>
                      <button
                        onClick={() => onOpenEnquiry('WisdaSchool', `${course.name} Course`)}
                        className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#0a2558] hover:bg-[#081d45] transition-colors flex items-center gap-1.5"
                      >
                        <span>Request Free Trial / Schedule ({WISDASCHOOL_PHONE_DISPLAY})</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
