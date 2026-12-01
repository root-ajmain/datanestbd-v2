/**
 * Shared shape for every /solutions/* page. Pages are pure data: the template in
 * components/solutions/SolutionPage.tsx lays them out, and each `mockup` is a
 * serialisable spec rendered by components/solutions/Mockups.tsx.
 *
 * Content rules: no third-party customer counts, ratings, testimonials or partner
 * badges; all mockup numbers are sample data and labelled as such.
 */

/** Icon names resolved to lucide icons by the template. */
export type IconName =
  | 'share' | 'qr' | 'megaphone' | 'globe' | 'inbox' | 'bot' | 'users' | 'calendar' | 'bell'
  | 'chart' | 'clock' | 'shield' | 'sparkles' | 'brain' | 'file' | 'cart' | 'package' | 'truck'
  | 'star' | 'refresh' | 'graduation' | 'heart' | 'pill' | 'flask' | 'siren' | 'briefcase'
  | 'send' | 'filter' | 'link' | 'wallet' | 'plane' | 'passport' | 'stethoscope' | 'clipboard'
  | 'message' | 'target' | 'route' | 'eye' | 'mask' | 'book' | 'gift' | 'tag' | 'phone';

export interface ChatLine {
  from: 'in' | 'out';
  text: string;
}

export type MockupSpec =
  | {
      kind: 'chatScene';
      label: string;
      business: string;
      status: string;
      messages: ChatLine[];
      chips?: { label: string; value: string }[];
      /** Optional ad card shown beside the chat (Click-to-WhatsApp hero). */
      ad?: { headline: string; sub: string; button: string };
      counters?: { label: string; values: number[] }[];
    }
  | {
      kind: 'quickReplyBot';
      label: string;
      business: string;
      status: string;
      greeting: string;
      answers: { question: string; answer: string }[];
    }
  | {
      kind: 'broadcast';
      label: string;
      imageText: string;
      message: string;
      buttons: string[];
      schedule: string;
      segments: { label: string; targeted: number; sent: number; read: number; clicks: number }[];
    }
  | {
      kind: 'stepper';
      label: string;
      steps: { icon: IconName; title: string; detail: string }[];
    }
  | {
      kind: 'catalog';
      label: string;
      business: string;
      products: { name: string; price: number; swatch: string }[];
    }
  | {
      kind: 'analytics';
      label: string;
      title: string;
      tabs: {
        label: string;
        stats: { label: string; value: string }[];
        columns: [string, string, string];
        rows: { name: string; status: string; values: [number, number, number] }[];
      }[];
    }
  | {
      kind: 'sharedInbox';
      label: string;
      agents: string[];
      chats: { name: string; preview: string; tag: string; time: string }[];
    }
  | {
      kind: 'followUp';
      label: string;
      contact: string;
      lastMessage: string;
      delays: { label: string; message: string }[];
    }
  | {
      kind: 'intentBoard';
      label: string;
      intents: { id: string; label: string; tone: 'hot' | 'warm' | 'cool' }[];
      chats: { name: string; message: string; intent: string }[];
    }
  | {
      kind: 'numberMasking';
      label: string;
      customer: string;
      number: string;
      masked: string;
      messages: ChatLine[];
    }
  | {
      kind: 'aiRewrite';
      label: string;
      draft: string;
      rewritten: string;
    }
  | {
      kind: 'aiTraining';
      label: string;
      sources: { label: string; detail: string; icon: IconName; weight: number }[];
      question: string;
      /** Shown once enough sources are switched on; otherwise the AI hands over to a person. */
      answer: string;
    }
  | {
      kind: 'slotPicker';
      label: string;
      business: string;
      prompt: string;
      days: { day: string; slots: string[] }[];
      confirm: string;
    }
  | {
      kind: 'checklist';
      label: string;
      title: string;
      items: { label: string; detail: string }[];
    }
  | {
      kind: 'clientSwitcher';
      label: string;
      clients: { name: string; campaign: string; schedule: string; stats: { label: string; value: string }[] }[];
    };

export interface SolutionCard {
  icon: IconName;
  title: string;
  description: string;
}

export interface SolutionFeatureRow {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  link?: { label: string; href: string };
  mockup: MockupSpec;
}

export interface SolutionPageContent {
  /** URL slug; the heading, introduction and SEO text live in content/seo-pages.json under /solutions/<slug>. */
  slug: string;
  /** Short name used in the Solutions section and breadcrumbs, e.g. "For Sales". */
  navLabel: string;
  /** Hero badge, e.g. "DataNest BD for Sales". */
  badge: string;
  heroPoints: string[];
  heroMockup: MockupSpec;
  /** Pre-filled WhatsApp message for every CTA on the page. */
  whatsappMessage: string;

  /** Card grid (channels or use cases), with an optional highlighted side card. */
  cards: {
    eyebrow: string;
    title: string;
    body: string;
    items: SolutionCard[];
    aside?: { icon: IconName; title: string; body: string; points: string[] };
  };

  /** Optional numbered process, e.g. how a sales lead moves. */
  process?: {
    eyebrow: string;
    title: string;
    body: string;
    steps: { title: string; description: string }[];
    callout?: { title: string; points: string[] };
  };

  toolkit: {
    eyebrow: string;
    title: string;
    body: string;
    rows: SolutionFeatureRow[];
  };

  /** Optional text + mockup spotlight, e.g. campaign analytics. */
  spotlight?: {
    eyebrow: string;
    title: string;
    body: string;
    metrics: { term: string; description: string }[];
    mockup: MockupSpec;
  };

  /** Title of the gradient call-to-action band, e.g. "Ready to sell on WhatsApp?" */
  bandTitle: string;
  /** Title over the "Why DataNest BD" showcase. */
  whyTitle: string;
  more: { title: string; items: { title: string; description: string; icon: IconName }[] };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  /** Closing line under "Your customers are on WhatsApp. Are you?" */
  closing: string;
}
