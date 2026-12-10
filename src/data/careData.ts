import { CareTopic } from '../types';
import { WISDACARE_PHONE, WISDACARE_PHONE_DISPLAY } from './contactData';

export const CARE_PHONE = WISDACARE_PHONE;
export const CARE_PHONE_DISPLAY = WISDACARE_PHONE_DISPLAY;

export const CARE_TOPICS: CareTopic[] = [
  {
    id: 'pregnancy-motherhood',
    title: 'Pregnancy & Motherhood',
    tagline: 'Empathetic prenatal education, trimester guidance, and gentle newborn care',
    description: 'Empowering expectant and new mothers with medically verified knowledge on nutrition, physical changes, labor preparation, emotional wellbeing, and postpartum healing.',
    icon: 'Baby',
    highlights: ['Trimester-by-trimester health milestones', 'Nutrition & safe prenatal exercise', 'Postpartum recovery and lactation education', 'Emotional wellness and partner support']
  },
  {
    id: 'womens-health',
    title: "Women's Health & Hormonal Balance",
    tagline: 'Navigating PCOS, menstrual wellness, fertility awareness, and menopause',
    description: 'Demystifying female reproductive health through clear, respectful medical education that equips women at every life stage to advocate for their health with confidence.',
    icon: 'HeartHandshake',
    highlights: ['PCOS & PCOD lifestyle management', 'Menstrual health and pain awareness', 'Thyroid and metabolic balance', 'Perimenopause and healthy aging']
  },
  {
    id: 'child-health',
    title: 'Child Health & Developmental Milestones',
    tagline: 'Nurturing physical growth, immunity, childhood nutrition, and routine screening',
    description: 'Practical, evidence-grounded guidance for parents on early childhood milestones, balanced nutrition, common pediatric conditions, vaccination schedules, and sleep routines.',
    icon: 'Sparkles',
    highlights: ['Early childhood growth benchmarks', 'Nutrition for picky eaters and immunity', 'Common allergies and illness prevention', 'Healthy screen-time and sleep hygiene']
  },
  {
    id: 'adolescent-health',
    title: 'Adolescent & Teen Wellbeing',
    tagline: 'Supporting youth through physical changes, emotional growth, and healthy habits',
    description: 'Age-appropriate education addressing puberty, hormonal transitions, skin health, body image, mental resilience, and stress management for teens and concerned parents.',
    icon: 'Smile',
    highlights: ['Pubertal transitions and body confidence', 'Acne and skin health facts', 'Managing academic pressure and exam anxiety', 'Open communication channels with parents']
  },
  {
    id: 'mens-health',
    title: "Men's Health & Preventive Fitness",
    tagline: 'Cardiovascular wellness, stress management, metabolic health, and vitality',
    description: 'Breaking down barriers to men seeking proactive care. Covering cardiac risk factors, workplace ergonomics, work-life balance, and routine annual preventive screening.',
    icon: 'Activity',
    highlights: ['Cardiovascular risk assessment', 'Desk posture, back health, and stamina', 'Stress and blood pressure management', 'Prostate health awareness for ages 40+']
  },
  {
    id: 'mental-wellbeing',
    title: 'Mental Wellbeing & Emotional Resilience',
    tagline: 'De-stigmatizing anxiety, burnout, sleep health, and mindful living',
    description: 'Fostering approachable conversations about mental wellness, coping mechanisms for everyday burnout, caregiver fatigue, mindfulness practices, and when to seek counseling.',
    icon: 'Brain',
    highlights: ['Coping with burnout and caregiver fatigue', 'Mindfulness and breathwork strategies', 'Sleep hygiene and insomnia management', 'Building compassionate family support']
  },
  {
    id: 'preventive-nutrition',
    title: 'Preventive Nutrition & Lifestyle Medicine',
    tagline: 'Whole-food nutrition, diabetes prevention, gut health, and family meal planning',
    description: 'Practical, culturally rooted nutrition education that translates clinical guidelines into delicious, accessible everyday family meals and preventative habits.',
    icon: 'Apple',
    highlights: ['Managing blood sugar through balanced plates', 'Gut microbiome and digestive wellness', 'Interpreting food labels and portion guides', 'Healthy traditional Indian food choices']
  },
  {
    id: 'hospital-partnerships',
    title: 'Hospital & Healthcare Expert Collaborations',
    tagline: 'Bridging medical expertise with community awareness and corporate wellness',
    description: 'Partnering with accredited healthcare institutions, senior gynecologists, pediatricians, and psychologists to deliver interactive public webinars and workplace health drives.',
    icon: 'Building2',
    highlights: ['Specialist-moderated live interactive Q&A sessions', 'Corporate employee wellness workshops', 'Community public health seminars', 'Patient education literature co-creation']
  }
];

export interface WebinarEvent {
  id: string;
  series: string;
  title: string;
  dateStr: string;
  dayNumber: string;
  monthShort: string;
  time: string;
  status: 'conducted' | 'upcoming';
  statusBadge: string;
  topicHighlights: string[];
  speakers: string;
  audience: string;
  actionText: string;
  description?: string;
}

export interface ActiveEpisodeDetails {
  episode: string;
  series: string;
  title: string;
  shortTitle: string;
  date: string;
  dateFull: string;
  time: string;
  doctor: string;
  audience: string;
  type: string;
  badge: string;
  quote: string;
  summaryText: string;
  discussionPoints: string;
  description: string;
  phone: string;
  whatsappUrl: string;
}

export const CURRENT_EPISODE: ActiveEpisodeDetails = {
  episode: 'Episode 2',
  series: 'Motherhood Diaries',
  title: 'Motherhood Diaries – Episode 2: Two Pink Lines. Now What?',
  shortTitle: 'Two Pink Lines. Now What?',
  date: 'December 12',
  dateFull: 'December 12, 2026',
  time: '11 AM – 12 PM IST',
  doctor: 'Dr. Nandhini',
  audience: 'For Mom-to-be & Dad-to-be',
  type: 'FREE first-trimester webinar',
  badge: '100% Free',
  quote: "Your pregnancy questions deserve answers. Let's understand this journey together!",
  summaryText: "Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn.",
  discussionPoints: 'early pregnancy doubts, food and nutrition, exercise, common symptoms and warning signs',
  description: "Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn. Join Motherhood Diaries – Episode 2: Two Pink Lines. Now What? – a FREE first-trimester webinar with Dr. Nandhini, where we discuss early pregnancy doubts, food and nutrition, exercise, common symptoms and warning signs. For Mom-to-be & Dad-to-be. December 12, 11 AM – 12 PM IST with Dr. Nandhini. Your pregnancy questions deserve answers. Let's understand this journey together!",
  phone: '9344010644',
  whatsappUrl: `https://wa.me/919344010644?text=${encodeURIComponent(`Hello WisdaCare! I would like to register for:
*Motherhood Diaries – Episode 2: Two Pink Lines. Now What?*
📅 December 12 | 11 AM – 12 PM IST
🩺 With Dr. Nandhini
🎟 FREE Webinar (For Mom-to-be & Dad-to-be)

"Every pregnancy comes with questions, doubts and new experiences. Your pregnancy questions deserve answers. Let's understand this journey together!"

Please reserve my seat and send me the webinar link!`)}`
};

// Backwards-compatible alias
export const EPISODE_2_DETAILS = CURRENT_EPISODE;

export const WEBINAR_CALENDAR: WebinarEvent[] = [
  {
    id: 'webinar-dec-12',
    series: 'Motherhood Diaries · Episode 2',
    title: 'Two Pink Lines. Now What?',
    dateStr: 'December 12, 2026',
    dayNumber: '12',
    monthShort: 'DEC',
    time: '11:00 AM – 12:00 PM IST',
    status: 'upcoming',
    statusBadge: 'Upcoming Live Webinar · Free Entry',
    audience: 'For Mom-to-be & Dad-to-be',
    speakers: 'With Dr. Nandhini',
    description: "Every pregnancy comes with questions, doubts and new experiences. Whether it's your first pregnancy or you've been through it before, every journey can bring something new to learn. Join Motherhood Diaries – Episode 2: Two Pink Lines. Now What? – a FREE first-trimester webinar with Dr. Nandhini, where we discuss early pregnancy doubts, food and nutrition, exercise, common symptoms and warning signs. Your pregnancy questions deserve answers. Let's understand this journey together!",
    topicHighlights: [
      'Early pregnancy doubts & first-trimester reassurance',
      'Food & nutrition: essential micronutrients & managing morning sickness',
      'Safe exercises & physical movement during pregnancy',
      'Common symptoms & critical warning signs to watch for'
    ],
    actionText: 'Register Free for Dec 12 via WhatsApp'
  },
  {
    id: 'webinar-nov-1',
    series: 'Motherhood Diaries · Episode 1',
    title: 'Conception, Trimester Milestones & Maternal Mindset',
    dateStr: 'November 1, 2026',
    dayNumber: '01',
    monthShort: 'NOV',
    time: '11:00 AM IST',
    status: 'conducted',
    statusBadge: 'Episode 1 · Successfully Completed on Nov 1',
    audience: 'For Expectant & New Mothers',
    speakers: 'Handled & Designed by Certified Doctors',
    description: 'Our inaugural live session covering early scans, maternal mindset, and nutrition.',
    topicHighlights: [
      'Trimester 1 & 2 scan interpretation and routine screenings',
      'Evidence-based maternal nutrition with kitchen foods',
      'Gentle mindfulness for early pregnancy'
    ],
    actionText: 'Nov 1 Episode Concluded'
  }
];

export const WEBINAR_FEATURE = {
  title: 'Motherhood Diaries',
  badge: 'WisdaCare Signature Series',
  tagline: "Let's talk, her health.",
  subtitle: 'Evidence-Based Maternal Education Designed by Certified Doctors',
  description: 'WisdaCare health webinars and educational sessions are handled and designed exclusively by certified doctors and medical practitioners grounded in peer-reviewed scientific proof. No myths, no unverified hearsay—just trusted, empathetic medical literacy.',
  points: [
    'Handled & designed by certified doctors and registered medical practitioners with scientific proofs',
    'Live Q&A: Have your personal maternal wellness questions addressed by verified medical faculty',
    'Clinical facts without judgment: clear, jargon-free explanations of ultrasound scans and prenatal tests',
    '100% Free educational registration via WhatsApp (+91 93440 10644)'
  ],
  image: '/assets/aistudio/Motherhood_Diaries_Wellness_Poster_c33e5d9c.png',
  calendar: WEBINAR_CALENDAR,
  nextNotice: 'Next live session: December 12 (11 AM – 12 PM IST) with Dr. Nandhini. Tap Register to join via WhatsApp (+91 93440 10644).'
};


