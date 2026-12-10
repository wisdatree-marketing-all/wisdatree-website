# Wisdatree & WisdaCare · Knowledge Base & Developer Guide

This document explains the architecture of the **WisdaCare Motherhood Diaries Webinar Registration System**, how the reusable template works, and how to create a new registration whenever a new episode is scheduled.

---

## 1. System Overview & Architecture

The registration system uses a **Single Source of Truth** pattern. When a new episode is scheduled, you do **not** need to recreate form components or rebuild HTML layouts. Updating one central configuration object automatically refreshes:

1. **The Live Registration Modal** (`src/components/MotherhoodRegistrationModal.tsx`): Header, doctor name, dates, badges, quotes, form hints, and the formatted WhatsApp message payload.
2. **The WisdaCare Hub Hero Banner** (`src/components/WisdaCareHub.tsx`): The featured episode banner, date chips, doctor credentials, and direct registration CTAs.
3. **The Shareable URL Handler** (`src/App.tsx`): Automatic detection of `/#register` or `/register` to open the modal on arrival.
4. **The Web & Social Crawlers** (`public/register/index.html` & `sitemap.xml`): Open Graph metadata, Schema.org Event structured data, and search engine indexing.

```
                  ┌──────────────────────────────────────────────┐
                  │          src/data/careData.ts                │
                  │        (CURRENT_EPISODE Config)              │
                  └──────────────────────┬───────────────────────┘
                                         │
                 ┌───────────────────────┼────────────────────────┐
                 ▼                       ▼                        ▼
    ┌────────────────────────┐ ┌──────────────────────┐ ┌───────────────────┐
    │ MotherhoodRegistration │ │    WisdaCareHub      │ │  1-Click WhatsApp │
    │         Modal          │ │     Hero Banner      │ │     URL Links     │
    │  (Name/Trimester/City) │ │ (Featured Episode)   │ │  (wa.me/9193440...)│
    └────────────────────────┘ └──────────────────────┘ └───────────────────┘
```

---

## 2. Central Configuration File: `src/data/careData.ts`

All active episode data is managed through `CURRENT_EPISODE`:

```typescript
export interface ActiveEpisodeDetails {
  episode: string;          // e.g. 'Episode 3'
  series: string;           // e.g. 'Motherhood Diaries'
  title: string;            // Full title for headings & WhatsApp
  shortTitle: string;       // Concise subtitle/topic
  date: string;             // Short date (e.g. 'January 10')
  dateFull: string;         // Full date with year (e.g. 'January 10, 2027')
  time: string;             // Time range with timezone (e.g. '11 AM – 12 PM IST')
  doctor: string;           // Doctor name with prefix (e.g. 'Dr. Nandhini')
  audience: string;         // Target attendees (e.g. 'For Mom-to-be & Dad-to-be')
  type: string;             // e.g. 'FREE second-trimester webinar'
  badge: string;            // e.g. '100% Free'
  quote: string;            // Emotional/encouraging quote
  summaryText: string;      // 1-2 sentences setting the tone
  discussionPoints: string; // Key topics covered in the session
  description: string;      // Full description paragraph
  phone: string;            // Target WhatsApp phone (strictly '9344010644')
  whatsappUrl: string;      // Pre-filled direct registration link
}
```

---

## 3. Step-by-Step: How to Create a New Episode Registration

Follow these 4 steps whenever you launch a new webinar:

### Step 1: Update `CURRENT_EPISODE` in `src/data/careData.ts`
Edit `src/data/careData.ts` and replace `CURRENT_EPISODE` with your new episode information:

```typescript
export const CURRENT_EPISODE: ActiveEpisodeDetails = {
  episode: 'Episode 3',
  series: 'Motherhood Diaries',
  title: 'Motherhood Diaries – Episode 3: The Second Trimester & Anomaly Scans',
  shortTitle: 'The Second Trimester & Anomaly Scans',
  date: 'January 10',
  dateFull: 'January 10, 2027',
  time: '11 AM – 12 PM IST',
  doctor: 'Dr. Nandhini',
  audience: 'For Mom-to-be & Dad-to-be',
  type: 'FREE second-trimester webinar',
  badge: '100% Free',
  quote: "Your pregnancy questions deserve answers. Let's understand this journey together!",
  summaryText: "Entering the golden trimester brings new milestones, baby movements, and crucial scan benchmarks.",
  discussionPoints: 'second-trimester nutrition, anomaly scan preparation, managing back pain, and fetal movement',
  description: "Join Motherhood Diaries – Episode 3: The Second Trimester & Anomaly Scans – a FREE webinar with Dr. Nandhini, where we discuss ultrasound scans, iron & calcium nutrition, physical posture, and fetal development.",
  phone: '9344010644',
  whatsappUrl: `https://wa.me/919344010644?text=${encodeURIComponent(`Hello WisdaCare! I would like to register for:
*Motherhood Diaries – Episode 3: The Second Trimester & Anomaly Scans*
📅 January 10 | 11 AM – 12 PM IST
🩺 With Dr. Nandhini
🎟 FREE Webinar (For Mom-to-be & Dad-to-be)

"Your pregnancy questions deserve answers. Let's understand this journey together!"

Please reserve my seat and send me the webinar link!`)}`
};
```

---

### Step 2: Archive the Previous Episode in `WEBINAR_CALENDAR`
In the same file (`src/data/careData.ts`), find `WEBINAR_CALENDAR`:

1. Change the previous episode's `status` from `'upcoming'` to `'conducted'`.
2. Add the new episode object at the top with `status: 'upcoming'`.

```typescript
export const WEBINAR_CALENDAR: WebinarEvent[] = [
  {
    id: 'webinar-jan-10',
    series: 'Motherhood Diaries · Episode 3',
    title: 'The Second Trimester & Anomaly Scans',
    dateStr: 'January 10, 2027',
    dayNumber: '10',
    monthShort: 'JAN',
    time: '11:00 AM – 12:00 PM IST',
    status: 'upcoming',
    statusBadge: 'Upcoming Live Webinar · Free Entry',
    audience: 'For Mom-to-be & Dad-to-be',
    speakers: 'With Dr. Nandhini',
    description: '...',
    topicHighlights: [
      'Second-trimester nutrition & blood counts',
      'Anomaly scan walkthrough and FAQs',
      'Safe sleeping postures & pelvic stretches'
    ],
    actionText: 'Register Free for Jan 10 via WhatsApp'
  },
  {
    id: 'webinar-dec-12',
    series: 'Motherhood Diaries · Episode 2',
    title: 'Two Pink Lines. Now What?',
    dateStr: 'December 12, 2026',
    dayNumber: '12',
    monthShort: 'DEC',
    time: '11:00 AM – 12:00 PM IST',
    status: 'conducted',
    statusBadge: 'Episode 2 · Successfully Completed on Dec 12',
    audience: 'For Mom-to-be & Dad-to-be',
    speakers: 'With Dr. Nandhini',
    description: 'First trimester webinar on early doubts and warning signs.',
    topicHighlights: [...],
    actionText: 'Dec 12 Episode Concluded'
  },
  // Previous concluded episodes (e.g. Episode 1 Nov 1)
];
```

---

### Step 3: (Optional but Recommended) Update `public/register/index.html`
For social media link previews (Facebook cards, WhatsApp link bubbles), update the `<title>`, `<meta property="og:title">`, and `startDate` in `public/register/index.html` to match the new episode name and date.

---

### Step 4: Recompile and Synchronize the Production Bundle
Always run the repository build script:

```powershell
node build_site.cjs
```

> **Why `build_site.cjs`?**  
> GitHub Pages serves production assets directly from the repository root and `docs/`. Running `node build_site.cjs` automatically:
> 1. Compiles React/TypeScript with Vite.
> 2. Syncs `dist/index.html` and hashed CSS/JS to the root and `docs/`.
> 3. Syncs static `/school`, `/care`, and `/register` routing endpoints.

---

### Step 5: Test and Deploy to GitHub
1. Test type safety:
   ```powershell
   node ./node_modules/typescript/bin/tsc --noEmit
   ```
2. Commit and push:
   ```powershell
   git add -A
   git commit -m "feat: launch Motherhood Diaries Episode 3 registration"
   git push origin main
   ```

Within 60–90 seconds, GitHub Pages automatically deploys the updated bundle.

---

## 4. How the Registration Form Fields Work

The interactive form (`src/components/MotherhoodRegistrationModal.tsx`) collects:

| Field | Type | Required | Notes |
|---|---|---|---|
| **Full Name** | Text input | **Yes** | Participant's name |
| **Which Trimester** | Select dropdown | **Yes** | Options: 1st Trimester (Weeks 1–12), 2nd Trimester (Weeks 13–27), 3rd Trimester (Weeks 28+), Planning / New Parent |
| **City** | Text input | **Yes** | Participant's current city |
| **Country** | Text input | **Yes** | Defaults to `India`, editable for international attendees |
| **WhatsApp Number** | Tel input | Optional | If they want SMS / WhatsApp backup |
| **Question for Doctor** | Textarea | Optional | Question addressed live in the doctor Q&A |

### What happens when the user clicks **"Register via WhatsApp Form"**:
1. Form validates that Name and City are filled.
2. Formats all answers into a clean, professional WhatsApp text block.
3. Automatically opens WhatsApp addressed to `+91 93440 10644` with the message ready to send.
4. Closes the modal and resets the URL hash.

---

## 5. Shareable Links Reference for Marketing

| Channel | URL Link | What it Does |
|---|---|---|
| **Website Form Link** | `https://wisdatree.com/#register`<br>*(or `https://wisdatree.com/register`)* | Opens the website directly with the registration form popup. Collects Name, Trimester, City & Country before opening WhatsApp. |
| **Direct WhatsApp Link** | `https://wa.me/919344010644?text=...` | Direct one-click registration without opening the website form. Ideal for WhatsApp Status or short bios. |
| **WisdaCare Hub** | `https://wisdatree.com/#care` | Full maternal health page with doctors' profiles, past webinars, and health topics. |

---

## 6. Official Contact & Regulatory Information

Never alter these official contact details without administrative authorization:

* **WisdaCare Phone / WhatsApp:** `+91 93440 10644` (`9344010644`)
* **Wisdatree Phone:** `+91 70101 00644` (`7010100644`)
* **Official Campus Address:**  
  `E211, Bollineni Hillside, Phase 2, Perumbakkam, Medavakkam, Kanchipuram, Tambaram, Tamil Nadu, India, 600100`
* **Official Email:** `marketing@wisdatree.com`
* **Doctor Guarantee:** All WisdaCare modules and webinars are handled and moderated exclusively by certified doctors and registered medical practitioners.
