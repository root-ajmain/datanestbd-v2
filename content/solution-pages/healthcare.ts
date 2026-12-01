import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const healthcarePage: SolutionPageContent = {
  slug: 'healthcare',
  navLabel: 'Healthcare',
  badge: 'DataNest BD for Healthcare',
  whatsappMessage: `Hello DataNest BD, I want to use the WhatsApp Business API for our clinic, hospital or diagnostic centre. ${consultation}`,
  heroPoints: [
    'Appointments booked inside WhatsApp',
    'Automatic reminders that cut no-shows',
    'Follow-ups after every consultation',
    'Updates for patients and their families',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Appointment reminder',
    business: 'City Care Clinic',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'in', text: 'Hi Mr. Karim, this is City Care Clinic reminding you of your appointment with Dr. Ahmed tomorrow at 10 AM.' },
      { from: 'out', text: 'Thanks! Do I need to bring anything?' },
      { from: 'in', text: 'Please bring your NID, previous prescriptions and any recent test reports.' },
    ],
    chips: [
      { label: 'Reminder', value: 'Sent automatically' },
      { label: 'Appointment', value: 'Tomorrow, 10 AM' },
    ],
  },

  cards: {
    eyebrow: 'What providers use it for',
    title: 'WhatsApp solutions for healthcare providers',
    body: 'The messages a clinic sends every day, sent for you.',
    items: [
      { icon: 'calendar', title: 'Appointment booking', description: 'Patients book with a WhatsApp chatbot, without calling the front desk.' },
      { icon: 'bell', title: 'Appointment reminders', description: 'Timely reminders so patients don’t miss a visit.' },
      { icon: 'flask', title: 'Sample and report notices', description: 'Tell patients when to give samples and when reports are ready to collect.' },
      { icon: 'stethoscope', title: 'Consultation follow-up', description: 'Check in after a visit and share care instructions from the doctor.' },
      { icon: 'pill', title: 'Medicine reminders', description: 'Remind patients about refills and follow-up visits.' },
      { icon: 'siren', title: 'Urgent notices', description: 'Reach patients quickly about schedule changes or a doctor’s leave.' },
      { icon: 'file', title: 'Report delivery', description: 'Let patients know their lab report is ready, or send it securely as a PDF.' },
      { icon: 'shield', title: 'Official and secure', description: 'Conversations run on the official WhatsApp Business API, not an unofficial tool.' },
    ],
  },

  toolkit: {
    eyebrow: 'Patient communication',
    title: 'Patient communication that improves care',
    body: 'Less time on the phone for your staff, and clearer information for your patients.',
    rows: [
      {
        id: 'appointments',
        label: 'Appointment scheduling',
        title: 'Book and confirm appointments in the chat',
        body: 'Patients see available times and book inside WhatsApp. Confirmations and reminders go out by themselves.',
        points: [
          'Fewer no-shows with automatic reminders and confirmations',
          'Simpler scheduling for patients and staff',
          'Real-time updates when something changes',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'slotPicker',
          label: 'Appointment booking',
          business: 'City Care Clinic',
          prompt: 'Dr. Ahmed (Medicine) has these times free. Which suits you?',
          days: [
            { day: 'Sat', slots: ['10:00 AM', '11:30 AM', '6:00 PM'] },
            { day: 'Mon', slots: ['9:30 AM', '5:00 PM', '7:30 PM'] },
            { day: 'Wed', slots: ['10:30 AM', '4:00 PM', '6:30 PM'] },
          ],
          confirm: 'Your appointment with Dr. Ahmed is booked for {day} at {slot} ✅ Serial number 12. We’ll remind you the day before.',
        },
      },
      {
        id: 'patient-updates',
        label: 'Personal patient communication',
        title: 'Keep patients and families informed',
        body: 'Send personal updates, care instructions and check-ins after a visit, in the app patients already check every day.',
        points: [
          'Relevant, timely health information',
          'Messages shaped to each patient’s needs',
          'A personal touch after every consultation',
        ],
        mockup: {
          kind: 'chatScene',
          label: 'Follow-up after a visit',
          business: 'City Care Clinic',
          status: 'Patient care team',
          messages: [
            { from: 'in', text: 'Hi Mr. Karim, how are you feeling after last week’s visit with Dr. Ahmed?' },
            { from: 'out', text: 'Much better, thank you. The medicine seems to be working.' },
            { from: 'in', text: 'Glad to hear it! Your follow-up visit is due on 18 December. Shall we book it for you?' },
            { from: 'out', text: 'Yes, please.' },
          ],
          chips: [
            { label: 'Follow-up', value: 'Booked for 18 Dec' },
            { label: 'Sent by', value: 'Automatic check-in' },
          ],
        },
      },
      {
        id: 'reports',
        label: 'Reports and tests',
        title: 'Tell patients the moment their report is ready',
        body: 'From sample collection to report delivery, patients get a WhatsApp update at each step instead of calling to ask.',
        points: [
          'Updates sent automatically at each step',
          'Fewer “is my report ready?” calls',
          'Reports shared securely when the patient asks',
        ],
        mockup: {
          kind: 'stepper',
          label: 'Lab report updates',
          steps: [
            { icon: 'clipboard', title: 'Test booked', detail: 'The patient gets the test name, time and any fasting instructions.' },
            { icon: 'flask', title: 'Sample collected', detail: 'A message confirms the sample was received by the lab.' },
            { icon: 'file', title: 'Report ready', detail: 'The patient is told the report is ready to collect or can be sent as a PDF.' },
            { icon: 'stethoscope', title: 'Doctor review', detail: 'An option to book a follow-up visit to discuss the results.' },
          ],
        },
      },
    ],
  },

  bandTitle: 'Ready to care for patients on WhatsApp?',
  whyTitle: 'A local team behind your clinic’s WhatsApp',
  more: {
    title: 'More you can do with DataNest BD for healthcare',
    items: [
      { icon: 'calendar', title: 'Appointment booking', description: 'Open slots, bookings and reminders in WhatsApp.' },
      { icon: 'bot', title: 'WhatsApp chatbot', description: 'Answers about doctors, timings and fees, around the clock.' },
      { icon: 'inbox', title: 'Shared inbox', description: 'Front desk and care team in one inbox.' },
      { icon: 'send', title: 'Bulk broadcasting', description: 'Health tips, camps and notices to every patient.' },
      { icon: 'clipboard', title: 'WhatsApp forms', description: 'Collect patient details before the visit.' },
      { icon: 'mask', title: 'Number masking', description: 'Patient numbers stay hidden from staff who don’t need them.' },
    ],
  },

  faqTitle: 'Questions clinics and hospitals ask us',
  faqs: [
    {
      q: 'Can patients book appointments on WhatsApp?',
      a: 'Yes. We set up a booking flow where patients choose a doctor, a day and a time inside WhatsApp, and get a confirmation and a reminder before the visit.',
    },
    {
      q: 'Will reminders really reduce no-shows?',
      a: 'Reminders sent the day before and on the morning of a visit give patients the chance to confirm or reschedule, so empty slots can be offered to someone else.',
    },
    {
      q: 'Is patient information kept private?',
      a: 'Conversations run on Meta’s official WhatsApp Business Platform, you control which staff can see each chat, and number masking can hide patient numbers. We also recommend that diagnoses and sensitive results are discussed with the doctor rather than sent as plain messages.',
    },
    {
      q: 'Does the chatbot give medical advice?',
      a: 'No. The chatbot handles bookings, timings, fees and routine questions. Anything medical is passed to your staff or doctors.',
    },
    costFaq,
  ],
  closing: 'Tell us about your clinic, hospital or diagnostic centre, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
