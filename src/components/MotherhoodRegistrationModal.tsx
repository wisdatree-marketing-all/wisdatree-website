import React, { useState } from 'react';
import { X, MessageCircle, Calendar, Clock, HeartPulse, CheckCircle2, AlertCircle, Copy, Check, MapPin, Globe, Share2 } from 'lucide-react';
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
  const [trimester, setTrimester] = useState('1st Trimester (Weeks 1 to 12)');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [phone, setPhone] = useState('');
  const [userQuestion, setUserQuestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const buildWhatsAppMessage = (name: string, tri: string, userCity: string, userCountry: string, userPhone: string, question: string) => {
    return `Hello WisdaCare! I would like to register for:
*Motherhood Diaries – Episode 2: Two Pink Lines. Now What?*

📅 Date: December 12 (11 AM – 12 PM IST)
🩺 With: Dr. Nandhini
🎟 Entry: FREE (For Mom-to-be & Dad-to-be)

*Participant Registration Details:*
• Name: ${name}
• Trimester: ${tri}
• City: ${userCity || 'Not specified'}
• Country: ${userCountry || 'India'}
• WhatsApp Number: ${userPhone || 'Provided via WhatsApp'}
• Question for Dr. Nandhini: ${question.trim() ? question.trim() : 'I will ask during the live session'}

"Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn. Your pregnancy questions deserve answers. Let's understand this journey together!"

Please reserve my seat and send me the webinar join link!`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!city.trim()) {
      setErrorMsg('Please enter your city.');
      return;
    }
    setErrorMsg('');

    const message = buildWhatsAppMessage(fullName, trimester, city, country, phone, userQuestion);
    const waUrl = `https://wa.me/${WISDACARE_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}/#register`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#0a2558] via-[#0d3468] to-[#168038] text-white p-5 sm:p-6 shrink-0 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-300" />
            <span>WisdaCare · Free Live Webinar</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
            Motherhood Diaries – Episode 2
          </h3>
          <p className="text-emerald-200 text-sm font-semibold mt-0.5">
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
            <span className="flex items-center gap-1 bg-emerald-500/30 px-2.5 py-1 rounded-lg font-bold text-amber-300 border border-emerald-400/30">
              <span>With Dr. Nandhini</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-200 font-bold">
              100% Free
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
              Join Dr. Nandhini to understand <strong>early pregnancy doubts, food and nutrition, safe exercise, common symptoms and warning signs</strong>.
            </p>
            <div className="pt-1 text-[11px] font-bold text-[#168038]">
              For Mom-to-be &amp; Dad-to-be · Send details below to receive your webinar access link.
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
            {/* 1. Name */}
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Full Name <span className="text-rose-500">*</span>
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

            {/* 2. Which Trimester */}
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                Which Trimester? <span className="text-rose-500">*</span>
              </label>
              <select
                value={trimester}
                onChange={(e) => setTrimester(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800 bg-white"
              >
                <option value="1st Trimester (Weeks 1 to 12)">1st Trimester (Weeks 1 to 12)</option>
                <option value="2nd Trimester (Weeks 13 to 27)">2nd Trimester (Weeks 13 to 27)</option>
                <option value="3rd Trimester (Weeks 28+)">3rd Trimester (Weeks 28+)</option>
                <option value="Newly Tested Positive / Two Pink Lines">Newly Tested Positive / Two Pink Lines</option>
                <option value="Planning Pregnancy / Preconception">Planning Pregnancy / Preconception</option>
              </select>
            </div>

            {/* 3. Which City & Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>City</span> <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chennai, Bangalore, Hyderabad..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Country</span> <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. India, UAE, USA, UK..."
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800"
                />
              </div>
            </div>

            {/* 4. WhatsApp Number (Optional) */}
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                WhatsApp Number <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                type="tel"
                placeholder="e.g. 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-sm text-slate-800"
              />
            </div>

            {/* 5. Question for Doctor (Optional) */}
            <div>
              <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                <span>Any Question for Dr. Nandhini? (Optional)</span>
                <span className="text-[11px] font-normal text-slate-500">Answered live in Q&amp;A</span>
              </label>
              <textarea
                rows={2}
                placeholder="e.g. doubts about morning sickness, scans, diet, exercise, or warning signs..."
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#168038] text-xs text-slate-800"
              />
            </div>

            <p className="text-[11px] text-slate-500">
              Clicking below opens WhatsApp addressed directly to WisdaCare (<strong className="text-slate-700">{WISDACARE_PHONE_DISPLAY}</strong>) with your details pre-populated.
            </p>

            {/* Primary Action Button: Register via WhatsApp Form */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-white bg-[#168038] hover:bg-[#136e2f] shadow-md shadow-emerald-800/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Register via WhatsApp Form</span>
            </button>
          </form>

          {/* Shareable Link Box */}
          <div className="pt-3 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5 text-[#168038]" />
                  <span>Share this form link with others:</span>
                </span>
                <code className="text-[11px] text-emerald-800 font-mono select-all">
                  wisdatree.com/#register
                </code>
              </div>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-semibold text-slate-700 flex items-center gap-1 transition-colors shrink-0"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Quick One-Tap Option */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Prefer instant message?</span>
            <button
              type="button"
              onClick={handleDirectQuickRegister}
              className="font-bold text-[#0a2558] hover:underline flex items-center gap-1 cursor-pointer"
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
