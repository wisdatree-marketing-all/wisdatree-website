import React, { useState } from 'react';
import { X, MessageCircle, Calendar, Clock, User, HeartPulse, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { WISDACARE_PHONE, WISDACARE_PHONE_DISPLAY } from '../data/contactData';

interface MotherhoodRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MotherhoodRegistrationModal: React.FC<MotherhoodRegistrationModalProps> = ({
  isOpen,
  onClose
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendingAs, setAttendingAs] = useState<'Mom-to-be' | 'Dad-to-be' | 'Expecting Couple (Both)'>('Mom-to-be');
  const [pregnancyStage, setPregnancyStage] = useState('First Trimester (Weeks 1–12)');
  const [userQuestion, setUserQuestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const buildWhatsAppMessage = (name: string, userPhone: string, role: string, stage: string, question: string) => {
    return `Hello WisdaCare! I would like to register for:
*Motherhood Diaries – Episode 2: Two Pink Lines. Now What?*

📅 Date: December 12 (11 AM – 12 PM IST)
🩺 With: Dr. Nandhini
🎟 Entry: FREE Webinar (For Mom-to-be & Dad-to-be)

*Registration Details:*
• Full Name: ${name || 'Attendee'}
• Attending As: ${role}
• WhatsApp / Phone: ${userPhone || 'Provided in chat'}
• Pregnancy Stage: ${stage}
• My Question for Dr. Nandhini: ${question.trim() ? question.trim() : 'I will ask during the live session'}

"Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn. Your pregnancy questions deserve answers. Let's understand this journey together!"

Please confirm my webinar seat link!`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    setErrorMsg('');

    const message = buildWhatsAppMessage(fullName, phone, attendingAs, pregnancyStage, userQuestion);
    const waUrl = `https://wa.me/${WISDACARE_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleDirectQuickRegister = () => {
    const quickMsg = `Hello WisdaCare! I would like to register for:
*Motherhood Diaries – Episode 2: Two Pink Lines. Now What?*
📅 December 12 | 11 AM – 12 PM IST
🩺 With Dr. Nandhini
🎟 FREE Webinar (For Mom-to-be & Dad-to-be)

"Every pregnancy comes with questions, doubts and new experiences. Your pregnancy questions deserve answers. Let's understand this journey together!"

Please reserve my seat and send me the webinar link!`;
    const waUrl = `https://wa.me/${WISDACARE_PHONE}?text=${encodeURIComponent(quickMsg)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#0a2558] to-[#168038] text-white p-5 sm:p-6 shrink-0 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-300" />
            <span>WisdaCare · Free Live Webinar Registration</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
            Motherhood Diaries – Episode 2
          </h3>
          <p className="text-emerald-100 text-sm font-semibold mt-0.5">
            Two Pink Lines. Now What?
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/90">
            <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-lg">
              <Calendar className="w-3.5 h-3.5 text-emerald-300" />
              <span>December 12</span>
            </span>
            <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-lg">
              <Clock className="w-3.5 h-3.5 text-emerald-300" />
              <span>11 AM – 12 PM IST</span>
            </span>
            <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-lg font-bold text-amber-300">
              <span>With Dr. Nandhini</span>
            </span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Quote / Invitation Note */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed space-y-1">
            <p className="font-semibold text-emerald-900">
              "Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn."
            </p>
            <p className="text-[11px] text-emerald-800">
              Join Dr. Nandhini as we discuss <strong>early pregnancy doubts, food and nutrition, safe exercise, common symptoms and warning signs</strong>.
            </p>
            <div className="pt-1 text-[11px] font-bold text-[#168038]">
              For Mom-to-be &amp; Dad-to-be · 100% Free Live Session
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya & Karthik / Ananya"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] focus:ring-1 focus:ring-[#168038] text-sm text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  WhatsApp Number (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Attending As
                </label>
                <select
                  value={attendingAs}
                  onChange={(e: any) => setAttendingAs(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800 bg-white"
                >
                  <option value="Mom-to-be">Mom-to-be</option>
                  <option value="Dad-to-be">Dad-to-be</option>
                  <option value="Expecting Couple (Both)">Expecting Couple (Both)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Current Pregnancy Stage / Trimester
              </label>
              <select
                value={pregnancyStage}
                onChange={(e) => setPregnancyStage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800 bg-white"
              >
                <option value="First Trimester (Weeks 1–12)">First Trimester (Weeks 1–12)</option>
                <option value="Newly Tested Positive / Two Pink Lines">Newly Tested Positive / Two Pink Lines</option>
                <option value="Planning Pregnancy / Conception">Planning Pregnancy / Preconception</option>
                <option value="Second Trimester (Weeks 13–27)">Second Trimester (Weeks 13–27)</option>
                <option value="Third Trimester (Weeks 28+)">Third Trimester (Weeks 28+)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                <span>Any Question for Dr. Nandhini? (Optional)</span>
                <span className="text-[11px] font-normal text-slate-500">Addressed live</span>
              </label>
              <textarea
                rows={2}
                placeholder="Ask your doubts regarding morning sickness, diet, exercise, ultrasound scans, or warning signs..."
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-xs text-slate-800"
              />
            </div>

            <p className="text-[11px] text-slate-500">
              Clicking below opens WhatsApp addressed directly to WisdaCare (<strong className="text-slate-700">{WISDACARE_PHONE_DISPLAY}</strong>) with your registration details pre-filled. Simply tap <strong>Send</strong> in WhatsApp.
            </p>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#168038] hover:bg-[#136e2f] shadow-md shadow-emerald-800/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Registration on WhatsApp ({WISDACARE_PHONE_DISPLAY})</span>
            </button>
          </form>

          {/* Quick One-Tap Option */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>In a hurry?</span>
            <button
              onClick={handleDirectQuickRegister}
              className="font-bold text-[#0a2558] hover:underline flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>1-Click Instant Register via WhatsApp ↗</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
