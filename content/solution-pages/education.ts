import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const educationPage: SolutionPageContent = {
  slug: 'education',
  navLabel: 'Education',
  badge: 'DataNest BD for Education',
  whatsappMessage: `Hello DataNest BD, I want to use the WhatsApp Business API for our school, college or coaching centre. ${consultation}`,
  heroPoints: [
    'Course promotions that reach the right students',
    'Instant answers to common admission questions',
    'Reminders for exams, classes and events',
    'Updates for parents and staff',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Admission enquiry',
    business: 'Bright Future Academy',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'in', text: 'Welcome to Bright Future Academy! 🎓 How can we help you today?' },
      { from: 'out', text: 'Hi, what does the IELTS course cover, and when does the next batch start?' },
      { from: 'in', text: 'All four modules: Listening, Reading, Writing and Speaking, with weekly mock tests. The next batch starts on 5 January.' },
      { from: 'out', text: 'Great, how do I enrol?' },
    ],
    chips: [
      { label: 'Answered by', value: 'AI chatbot, instantly' },
      { label: 'Admission reminder', value: 'Scheduled' },
    ],
  },

  cards: {
    eyebrow: 'What institutions use it for',
    title: 'WhatsApp solutions for educational institutions',
    body: 'From the first enquiry to the last exam, in the app students and parents already use.',
    items: [
      { icon: 'megaphone', title: 'Course promotion', description: 'Lift course visibility and enrolments with targeted WhatsApp campaigns.' },
      { icon: 'bot', title: 'Automated FAQs', description: 'Answer common questions about fees, schedules and admission at once.' },
      { icon: 'users', title: 'Student and parent updates', description: 'Personal messages and progress updates for students and their parents.' },
      { icon: 'bell', title: 'Event notifications', description: 'Keep everyone informed about exams, results, holidays and events.' },
      { icon: 'star', title: 'Feedback collection', description: 'Gather feedback from students and parents with quick WhatsApp surveys.' },
      { icon: 'book', title: 'Learning resources', description: 'Share class notes, routines and practice material in the chat.' },
    ],
  },

  toolkit: {
    eyebrow: 'Education toolkit',
    title: 'Communication that supports quality education',
    body: 'Reach students where they are most active and keep each message relevant.',
    rows: [
      {
        id: 'course-promotion',
        label: 'Course promotion',
        title: 'Fill your courses with the right students',
        body: 'Promote new courses, batches and offers to prospective students with targeted messages that land straight in their WhatsApp.',
        points: [
          'Reach students where they are most active',
          'Tailored messages for each course and audience',
          'More sign-ups from every campaign',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'broadcast',
          label: 'Course campaign',
          imageText: 'New HSC batch · Admission open',
          message: 'Hi Tanvir, admission for the new HSC science batch is open. Early registration gets 10% off until 20 December.',
          buttons: ['Enrol now', 'Ask a question'],
          schedule: 'Scheduled: Sat 10:00 AM',
          segments: [
            { label: 'All enquiries', targeted: 3800, sent: 3742, read: 2510, clicks: 820 },
            { label: 'HSC students', targeted: 1600, sent: 1588, read: 1210, clicks: 430 },
            { label: 'Parents', targeted: 1100, sent: 1092, read: 860, clicks: 210 },
          ],
        },
      },
      {
        id: 'student-updates',
        label: 'Student and parent updates',
        title: 'Keep students and parents informed',
        body: 'Send personal reminders about exams, schedule changes and events, and let students ask follow-up questions in the same chat.',
        points: [
          'Communication that is relevant and on time',
          'Messages shaped to each student’s needs and questions',
          'Fewer missed dates and deadlines',
        ],
        link: { label: 'See AI automation', href: '/services/ai-automation' },
        mockup: {
          kind: 'quickReplyBot',
          label: 'Exam reminder',
          business: 'Bright Future Academy',
          status: 'Student updates',
          greeting: 'Hi Jannat 👋 Your mid-term exams start next Sunday. Tap below for details.',
          answers: [
            { question: 'Exam routine', answer: 'Sun: Physics · Mon: Chemistry · Tue: Mathematics · Wed: Biology. All exams start at 10 AM.' },
            { question: 'Math topics', answer: 'Algebra, geometry and trigonometry, chapters 1 to 6. Practice sheets are in your class group.' },
            { question: 'Talk to a teacher', answer: 'Sure! I’ve let your class teacher know. They’ll reply here during office hours.' },
          ],
        },
      },
      {
        id: 'counselling',
        label: 'Counselling and visits',
        title: 'Let students book counselling and campus visits',
        body: 'Students and parents pick a time for a counselling session or a campus visit right inside WhatsApp, and get a reminder before it.',
        points: [
          'Open slots shown in the chat',
          'Automatic confirmations and reminders',
          'Fewer phone calls for your front desk',
        ],
        mockup: {
          kind: 'slotPicker',
          label: 'Counselling booking',
          business: 'Bright Future Academy',
          prompt: 'When would you like to visit for a free counselling session?',
          days: [
            { day: 'Sat', slots: ['10:00 AM', '12:00 PM', '3:00 PM'] },
            { day: 'Sun', slots: ['11:00 AM', '2:00 PM', '5:00 PM'] },
            { day: 'Mon', slots: ['10:30 AM', '1:00 PM', '4:30 PM'] },
          ],
          confirm: 'Your counselling session is booked for {day} at {slot} ✅ Please bring your latest marksheet.',
        },
      },
    ],
  },

  bandTitle: 'Ready to grow enrolments on WhatsApp?',
  whyTitle: 'A local team behind your institution’s WhatsApp',
  more: {
    title: 'More you can do with DataNest BD for education',
    items: [
      { icon: 'send', title: 'Bulk broadcasting', description: 'One announcement to every student, or to one class.' },
      { icon: 'brain', title: 'AI agent', description: 'An AI trained on your courses and your FAQs.' },
      { icon: 'clipboard', title: 'WhatsApp forms', description: 'Take applications and enquiries inside WhatsApp.' },
      { icon: 'calendar', title: 'Appointment booking', description: 'Counselling sessions and campus visits, booked in the chat.' },
      { icon: 'inbox', title: 'Shared inbox', description: 'Admissions and student support in one team inbox.' },
      { icon: 'wallet', title: 'Fee reminders', description: 'Polite reminders before fees are due, with a payment link.' },
    ],
  },

  faqTitle: 'Questions schools and coaching centres ask us',
  faqs: [
    {
      q: 'Can we message all our students and parents at once?',
      a: 'Yes. Bulk broadcasts send Meta-approved templates to everyone who opted in, or to a segment such as one class or batch. You see how many were delivered and read.',
    },
    {
      q: 'Can the chatbot answer admission questions?',
      a: 'Yes. We set up a chatbot or AI agent with your course details, fees, schedules and admission steps, so common questions are answered instantly, day or night. Anything else goes to your admissions team.',
    },
    {
      q: 'Do students need to install anything?',
      a: 'No. Students and parents use the WhatsApp they already have. Only your institution uses the DataNest BD dashboard.',
    },
    {
      q: 'Can several staff members answer messages?',
      a: 'Yes. Admissions, accounts and teachers can work from one shared inbox on the same number, with each chat assigned to the right person.',
    },
    costFaq,
  ],
  closing: 'Tell us about your school, college or coaching centre, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
