import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

/** Original page (no source on whatchimp.com): recruiting agencies sending workers abroad. */
export const overseasPage: SolutionPageContent = {
  slug: 'overseas',
  navLabel: 'Overseas & manpower',
  badge: 'DataNest BD for Overseas & Manpower Agencies',
  whatsappMessage: `Hello DataNest BD, we are an overseas recruiting (manpower) agency and want to use the WhatsApp Business API for candidates. ${consultation}`,
  heroPoints: [
    'Job circulars sent to the right candidates',
    'Documents collected in the chat, not at the office',
    'Status updates from medical to flight, sent automatically',
    'Families kept informed until the worker lands',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Candidate update',
    business: 'Your Overseas Agency',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'out', text: 'Assalamu alaikum, is there any update on my Saudi visa?' },
      { from: 'in', text: 'Walaikum assalam, Jamal bhai. Your visa has been stamped ✅ BMET clearance is in process.' },
      { from: 'out', text: 'Alhamdulillah! When is the flight?' },
      { from: 'in', text: 'Your flight is booked for 14 March from Dhaka. We’ll send the pre-departure briefing details this week.' },
    ],
    chips: [
      { label: 'Visa', value: 'Stamped' },
      { label: 'Flight', value: '14 March' },
    ],
  },

  cards: {
    eyebrow: 'What agencies use it for',
    title: 'WhatsApp for overseas recruiting agencies',
    body: 'Candidates and their families already live on WhatsApp. Every step of the process can reach them there, from the job circular to the day they land.',
    items: [
      { icon: 'megaphone', title: 'Job circulars', description: 'Share new openings for Saudi Arabia, Malaysia, the UAE, Qatar and more with matching candidates.' },
      { icon: 'filter', title: 'Candidate screening', description: 'A chatbot asks about trade, experience, age and passport status before your team steps in.' },
      { icon: 'file', title: 'Document collection', description: 'Passport, photos, certificates and police clearance sent as photos or PDFs in the chat.' },
      { icon: 'stethoscope', title: 'Medical and training reminders', description: 'Dates, centres and what to bring for medical tests and trade training.' },
      { icon: 'passport', title: 'Visa and processing status', description: 'Updates at every stage, so candidates stop calling the office to ask.' },
      { icon: 'plane', title: 'Flight and briefing', description: 'Flight details, pre-departure briefing and airport checklists.' },
      { icon: 'users', title: 'Family updates', description: 'Keep a family contact informed, with the candidate’s permission.' },
      { icon: 'globe', title: 'After-arrival support', description: 'Check in after arrival and keep in touch for the next contract.' },
    ],
  },

  process: {
    eyebrow: 'From circular to departure',
    title: 'One WhatsApp thread for the whole journey',
    body: 'Every candidate’s process runs in a single conversation your whole team can see, so nobody has to repeat a question or lose a document.',
    steps: [
      { title: 'A candidate applies', description: 'From a job circular, a Facebook ad or a referral, straight into your WhatsApp inbox.' },
      { title: 'Screened and documented', description: 'A chatbot asks the basics and collects passport and documents in the chat.' },
      { title: 'Medical, visa and clearance', description: 'Each step’s update goes out automatically as your team moves the file.' },
      { title: 'Ready to fly', description: 'Flight details, briefing and an airport checklist, plus a check-in after arrival.' },
    ],
    callout: {
      title: 'Fewer calls to your office',
      points: ['Candidates see their status without calling', 'Documents in one place, not scattered across phones', 'Every agent sees the full history'],
    },
  },

  toolkit: {
    eyebrow: 'Agency toolkit',
    title: 'Built for the way a manpower agency works',
    body: 'Four tools that take a candidate from the first enquiry to departure.',
    rows: [
      {
        id: 'job-circulars',
        label: 'Job circulars',
        title: 'Send each opening to the candidates who fit',
        body: 'Broadcast new openings to candidates who opted in, segmented by trade and country, so drivers hear about driving jobs and factory workers about factory jobs.',
        points: [
          'Segment candidates by trade, country and experience',
          'Add a picture of the circular and quick-reply buttons',
          'See who read the circular and who replied',
          'Reach thousands without risking your number',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'broadcast',
          label: 'Job circular',
          imageText: 'Malaysia · Factory workers',
          message: 'Assalamu alaikum Rakib, new openings for factory workers in Malaysia. Accommodation and overtime as per the employer’s contract. Interested?',
          buttons: ['I’m interested', 'Ask a question'],
          schedule: 'Scheduled: Sun 11:00 AM',
          segments: [
            { label: 'Factory workers', targeted: 2400, sent: 2361, read: 1870, clicks: 610 },
            { label: 'Drivers', targeted: 900, sent: 884, read: 702, clicks: 240 },
            { label: 'Construction', targeted: 1500, sent: 1478, read: 1090, clicks: 330 },
          ],
        },
      },
      {
        id: 'screening',
        label: 'Candidate screening',
        title: 'Answer candidates’ questions instantly, day or night',
        body: 'Most candidates ask the same questions. A chatbot answers them at once, in Bangla or English, and hands serious candidates to your team.',
        points: [
          'Instant answers about documents, process and timelines',
          'Basic screening before an agent steps in',
          'Works after office hours and on Fridays',
          'Every answer reviewed and approved by your team',
        ],
        link: { label: 'See AI automation', href: '/services/ai-automation' },
        mockup: {
          kind: 'quickReplyBot',
          label: 'Candidate chatbot',
          business: 'Your Overseas Agency',
          status: 'Replies instantly · 24/7',
          greeting: 'Assalamu alaikum 👋 Thank you for your interest. What would you like to know?',
          answers: [
            { question: 'Documents needed', answer: 'Passport (6+ months valid), 4 photos, NID copy, police clearance and any trade certificates. You can send them here as photos.' },
            { question: 'Processing time', answer: 'Usually 2 to 3 months from medical to flight, depending on the country and the employer. We’ll update you at every step.' },
            { question: 'Talk to an officer', answer: 'Sure! I’ve passed you to our processing officer. They’ll reply here during office hours.' },
          ],
        },
      },
      {
        id: 'documents',
        label: 'Document collection',
        title: 'Collect every document in the chat',
        body: 'Candidates send their documents as photos or PDFs on WhatsApp. Your team sees what’s in and what’s missing, and reminders go out for the rest.',
        points: [
          'No trips to the office just to drop off papers',
          'A clear list of what is still missing',
          'Automatic reminders for missing documents',
          'Everything saved with the candidate’s conversation',
        ],
        mockup: {
          kind: 'checklist',
          label: 'Document checklist',
          title: 'Jamal Uddin · Saudi Arabia',
          items: [
            { label: 'Passport copy', detail: 'Valid for at least 6 more months' },
            { label: 'Passport-size photos', detail: 'White background, 4 copies' },
            { label: 'NID copy', detail: 'Both sides' },
            { label: 'Police clearance', detail: 'Reminder sent yesterday' },
            { label: 'Medical report', detail: 'Appointment on Tuesday' },
          ],
        },
      },
      {
        id: 'status',
        label: 'Processing updates',
        title: 'Keep candidates and families updated at every step',
        body: 'As your team moves a file forward, the candidate gets an update automatically: medical, visa, BMET clearance and flight.',
        points: [
          'Updates sent the moment the status changes',
          'Far fewer “any update?” calls and visits',
          'An optional copy for a family contact',
          'Trust built through clear, regular communication',
        ],
        mockup: {
          kind: 'stepper',
          label: 'Processing tracker',
          steps: [
            { icon: 'stethoscope', title: 'Medical', detail: 'Medical test passed. The report has been sent to the employer.' },
            { icon: 'passport', title: 'Visa', detail: 'Visa stamped on the passport. A copy has been shared in the chat.' },
            { icon: 'clipboard', title: 'BMET clearance', detail: 'Emigration clearance and smart card are being processed.' },
            { icon: 'plane', title: 'Flight', detail: 'Flight booked. Briefing date, ticket and airport checklist sent.' },
          ],
        },
      },
    ],
  },

  bandTitle: 'Ready to move your candidates to WhatsApp?',
  whyTitle: 'A local team behind your agency’s WhatsApp',
  more: {
    title: 'More you can do with DataNest BD for overseas agencies',
    items: [
      { icon: 'inbox', title: 'Shared inbox', description: 'Processing officers and front desk on one number.' },
      { icon: 'mask', title: 'Number masking', description: 'Candidate numbers stay hidden from staff who don’t need them.' },
      { icon: 'clipboard', title: 'WhatsApp forms', description: 'Collect candidate details in a short form inside the chat.' },
      { icon: 'calendar', title: 'Appointment booking', description: 'Interview, medical and briefing slots booked in the chat.' },
      { icon: 'megaphone', title: 'Click-to-WhatsApp ads', description: 'Facebook ads for openings that open a chat with your agency.' },
      { icon: 'file', title: 'Google Sheets sync', description: 'Every candidate and status in a sheet your team already uses.' },
    ],
  },

  faqTitle: 'Questions overseas agencies ask us',
  faqs: [
    {
      q: 'Can we send job circulars to all our candidates?',
      a: 'Yes, to candidates who agreed to receive messages from you. Circulars go out as Meta-approved templates on the official API, which is the safe way to message thousands of people without getting your number blocked.',
    },
    {
      q: 'Can candidates send passports and documents on WhatsApp?',
      a: 'Yes. Candidates send photos or PDFs in the chat, and they are saved with that candidate’s conversation, so your whole team can find them.',
    },
    {
      q: 'Does the chatbot work in Bangla?',
      a: 'Yes. We can set up the chatbot’s questions and answers in Bangla, English or both, based on how your candidates write to you.',
    },
    {
      q: 'Can several officers handle candidates from one number?',
      a: 'Yes. All your officers work from one shared inbox on the agency’s number, with each candidate assigned to the right person and the full history visible.',
    },
    {
      q: 'Are there rules we must follow?',
      a: 'Yes. Meta’s policies require opt-in before you message people and do not allow misleading content. Job circulars should describe real openings accurately. We guide your team on these rules during onboarding.',
    },
    costFaq,
  ],
  closing: 'Tell us how your agency handles candidates today, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
