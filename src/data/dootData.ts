export type RoleKey = 'founder' | 'speaker';

export interface RoleInfo {
  label: string;
  overlayTitle: string;
  overlaySub: string;
}

export const ROLES: Record<RoleKey, RoleInfo> = {
  founder: {
    label: 'Founder Card',
    overlayTitle: '💼 Founder Card · Brightleaf Studio',
    overlaySub: 'Brand & space design · Live contact sync',
  },
  speaker: {
    label: 'Speaker Card',
    overlayTitle: '🎤 Speaker Card · Design Circle',
    overlaySub: 'Switched in 1 tap · Event QR & deck active',
  },
};

export interface PartnerItem {
  name: string;
  logo: string;
  alt: string;
  tagline: string;
}

export const PARTNERS: PartnerItem[] = [
  { name: 'HubSpot', logo: '/assets/images/hubspot.jpg', alt: 'HubSpot CRM Integration Logo', tagline: '2-Way Lead Sync' },
  { name: 'Pipedrive', logo: '/assets/images/pipedrive.png', alt: 'Pipedrive CRM Integration Logo', tagline: 'Instant Deal Pipeline' },
  { name: 'Zoho', logo: '/assets/images/zoho.png', alt: 'Zoho CRM Integration Logo', tagline: 'Auto Contact Capture' },
  { name: 'GoHighLevel', logo: '/assets/images/gohighlevel.jpg', alt: 'GoHighLevel Integration Logo', tagline: 'Agency & Team Workflows' },
  { name: 'Zapier', logo: '/assets/images/zapier.jpg', alt: 'Zapier Automation Logo', tagline: '5,000+ App Triggers' },
  { name: 'WhatsApp', logo: '/assets/images/whatsapp-icon.png', alt: 'WhatsApp Direct Share Logo', tagline: '1-Tap Pre-Typed Intro' },
  { name: 'Google', logo: '/assets/images/google.jpg', alt: 'Google Meet & Calendar Logo', tagline: 'Instant Meet & Invites' },
  { name: 'MCP', logo: '/assets/images/mcp.jpg', alt: 'ChatGPT and Claude MCP Integration Logo', tagline: 'AI Assistant MCP Server' },
];

export type ShareModeKey = 'qr' | 'link' | 'nfc' | 'wallet' | 'widget';

export interface ShareModeItem {
  key: ShareModeKey;
  label: string;
  description: string;
}

export const SHARE_MODES: ShareModeItem[] = [
  { key: 'qr', label: 'QR Code', description: 'Instant QR Code: They point their camera and save your card — zero app required.' },
  { key: 'link', label: 'WhatsApp / Link', description: 'Direct Link: Pre-typed WhatsApp, SMS, or email message ready for you to press send.' },
  { key: 'nfc', label: 'NFC Tap', description: 'NFC Tap: Write your card to an NFC tag or sticker and tap any phone.' },
  { key: 'wallet', label: 'Phone Wallet', description: 'Phone Wallet: Keep your Doot pass inside Apple or Google Wallet for instant access.' },
  { key: 'widget', label: 'Home Widget', description: 'Home-Screen Widget: Your QR code sits one glance away on your lock or home screen.' },
];

export type AskQueryKey = 'demo' | 'kitebridge' | 'designer' | 'reconnect';

export interface AskResult {
  prompt: string;
  person: string;
  reason: string;
  action: string;
}

export const ASK_DATABASE: Record<AskQueryKey, AskResult> = {
  demo: {
    prompt: 'Who wanted a demo at the expo?',
    person: 'Robert Dsouza · VP Supply at Harbor Foods',
    reason: 'Met at Bengaluru Expo · Note: "Wants a product demo for 45 field reps; prefers mornings."',
    action: 'Follow-up due today · Quote promised Friday 10:00 AM',
  },
  kitebridge: {
    prompt: 'Who do I know at Kitebridge?',
    person: 'Priya Nair & Nina Thomas · Kitebridge',
    reason: 'Priya: Product brochure due tomorrow. Nina: 48 days since last conversation.',
    action: 'Google Meet scheduled with Priya at 4:00 PM today',
  },
  designer: {
    prompt: 'I need a designer',
    person: 'Maria Joseph · Senior Brand Designer',
    reason: 'Connected via Design Circle · Birthday today (turning 29)!',
    action: 'Sweet or funny birthday wish drafted & ready to send',
  },
  reconnect: {
    prompt: 'Who should I reconnect with?',
    person: 'Nina Thomas (48 days quiet) & David Roy (61 days quiet)',
    reason: 'Doot surfaces people you have not spoken to in over a month with past meeting context.',
    action: 'Drafted personal check-in message ready for WhatsApp',
  },
};

export type ExplorerTabKey = 'contacts' | 'crm' | 'commitments' | 'meetings' | 'messages' | 'celebrations';

export interface ExplorerFeature {
  key: ExplorerTabKey;
  label: string;
  tag: string;
  title: string;
  desc: string;
  bullets: [string, string][];
}

export const EXPLORER_FEATURES: Record<ExplorerTabKey, ExplorerFeature> = {
  contacts: {
    key: 'contacts',
    label: 'Contacts Memory',
    tag: 'CAPTURE · PAGE 08',
    title: 'Not a phone book. A relationship memory.',
    desc: 'Every contact carries the full story: where you met, voice notes transcribed to text, tags, what they can help with, and your next step.',
    bullets: [
      ['Tags & Smart Search', 'Find people by name, company, tag, or city.'],
      ['Voice Notes', 'Speak a quick note after a meeting; Doot writes it down.'],
      ['AI Enrichment (Pro)', 'Profile photo and job details enriched automatically.'],
      ['One-Tap Phone Sync', 'Copy contacts directly into your phone address book.'],
    ],
  },
  crm: {
    key: 'crm',
    label: 'Export & CRM',
    tag: 'EXPORT & CRM · PAGE 09',
    title: 'Your contacts, right where your team works.',
    desc: 'Push captured leads into HubSpot, Pipedrive, Zoho, GoHighLevel, or Zapier — or connect ChatGPT and Claude via MCP.',
    bullets: [
      ['Native CRM Sync', 'HubSpot, Pipedrive, Zoho, and GoHighLevel ready.'],
      ['Zapier Workflows', 'Trigger automated team workflows from every new scan.'],
      ['Clean CSV Export', 'Download a structured spreadsheet anytime.'],
      ['ChatGPT & Claude MCP', 'Query your Doot network securely through MCP.'],
    ],
  },
  commitments: {
    key: 'commitments',
    label: 'Commitments & Promises',
    tag: 'REMEMBER · PAGE 11',
    title: 'Every promise kept in sight — both ways.',
    desc: 'Track what you owe them and what they owe you, pulled automatically from AI Notetaker recordings or typed in seconds.',
    bullets: [
      ['Two-Way Ledger', 'Filter by You Owe, They Owe, Overdue, and Closed.'],
      ['Morning Due Nudges', 'Get reminded on the morning a promise is due.'],
      ['Proof Attached', 'Attach a signed photo or voice note when fulfilled.'],
      ['Gentle WhatsApp Nudge', 'Remind them politely in a single tap.'],
    ],
  },
  meetings: {
    key: 'meetings',
    label: 'Meetings & Maps',
    tag: 'FOLLOW THROUGH · PAGE 12 & 19',
    title: 'Online or in person, booked in seconds.',
    desc: 'Generate a Google Meet link with calendar invite sent automatically, or pick a cafe with a live map and directions.',
    bullets: [
      ['Instant Google Meet', 'Link created and guest invited automatically.'],
      ['In-Person Maps', 'Address, pin on map, and 10-minute travel reminder.'],
      ['In-Chat Scheduling', 'Type "Set up a meet with Arjun" and pick a slot.'],
      ['Safe Cancellation', 'Doot always asks your confirmation before cancelling.'],
    ],
  },
  messages: {
    key: 'messages',
    label: 'AI Message Writer',
    tag: 'FOLLOW THROUGH · PAGE 14 & 24',
    title: 'The first hello, already written for you.',
    desc: 'Doot drafts welcome, follow-up, and thank-you notes using where you met. Choose friendly, formal, or short — and you press send.',
    bullets: [
      ['Context-Aware Drafts', 'Mentions the exact event or topic you discussed.'],
      ['Tone Selector', 'Switch between Friendly, Formal, Short, or another language.'],
      ['Opens in WhatsApp/Email', 'Pre-typed inside your own app.'],
      ['You Stay in Control', 'Doot never sends a message without you pressing send.'],
    ],
  },
  celebrations: {
    key: 'celebrations',
    label: 'Birthday Wishes',
    tag: 'FOLLOW THROUGH · PAGE 15 & 25',
    title: 'Never miss their big day.',
    desc: '9:00 AM reminders for birthdays and work anniversaries with custom wishes in five moods — from sweet to funny.',
    bullets: [
      ['9:00 AM Morning Alert', 'See today and upcoming celebrations at a glance.'],
      ['5 Wish Moods', 'Sweet, friendly, formal, short, or funny.'],
      ['Multilingual Wishes', 'Generate warm wishes in English, Tamil, Hindi & more.'],
      ['1-Tap Send', 'Open directly in WhatsApp or email before breakfast.'],
    ],
  },
};

export interface TimelineMoment {
  time: string;
  title: string;
  titleColor: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const TIMELINE_MOMENTS: TimelineMoment[] = [
  {
    time: '9:00 AM',
    title: 'A warm start',
    titleColor: '#FBBF24',
    description: "Doot reminds you of Maria's birthday. Sending a thoughtful wish takes less than a minute.",
    image: '/assets/images/birthday.jpg',
    imageAlt: 'Birthday reminder and greeting',
  },
  {
    time: '11:00 AM',
    title: 'Meet & capture',
    titleColor: '#60A5FA',
    description: 'At the expo you share your QR card and scan five paper cards with zero typing.',
    image: '/assets/images/qr-scan.jpg',
    imageAlt: 'Scanning a business card at an event',
  },
  {
    time: '1:00 PM',
    title: 'Lunch, noted',
    titleColor: '#34D399',
    description: 'AI Notetaker writes up your client chat and captures two promises automatically.',
    image: '/assets/images/cafe.jpg',
    imageAlt: 'A client conversation over lunch',
  },
  {
    time: '4:00 PM',
    title: 'Demo on time',
    titleColor: '#FBBF24',
    description: 'One tap joins the Google Meet with Priya — with her full context right beside you.',
    image: '/assets/images/desk.jpg',
    imageAlt: 'Desk setup for a scheduled video call',
  },
  {
    time: '7:00 PM',
    title: 'Close the loop',
    titleColor: '#60A5FA',
    description: 'Ask AI drafts personalized follow-ups for everyone you met. You press send.',
    image: '/assets/images/followups-visual.svg',
    imageAlt: 'Personalized contact follow-up reminders',
  },
];

export interface PricingPlan {
  name: string;
  badge: string;
  badgeClass: string;
  price: string;
  priceColor?: string;
  subColor: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaClass: string;
  recommended?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Free',
    badge: 'FREE FOREVER',
    badgeClass: 'pill-emerald',
    price: '₹0',
    subColor: '#64748B',
    description: 'Everything you need to replace paper cards.',
    features: [
      '1 digital business card',
      'Share by QR code & link',
      'Scan up to 20 contacts / month',
      'Basic contact notes & offline mode',
    ],
    ctaText: 'Get Started Free',
    ctaClass: 'btn-ink',
  },
  {
    name: 'Basic',
    badge: '1 WEEK FREE',
    badgeClass: 'pill-ink',
    price: '₹199',
    subColor: '#64748B',
    description: 'For active networkers & event regulars.',
    features: [
      'Up to 3 role-based cards',
      'Scan up to 200 contacts / month',
      'Smart tags & reminders',
      'One-tap export to phone contacts',
    ],
    ctaText: 'Start 7-Day Free Trial',
    ctaClass: 'btn-emerald',
  },
  {
    name: 'Pro',
    badge: '1 WEEK FREE',
    badgeClass: 'pill-amber',
    price: '₹499',
    priceColor: '#FBBF24',
    subColor: '#94A3B8',
    description: 'Full AI Notetaker, enrichment & unlimited scale.',
    features: [
      'Up to 5 cards with custom brand colours',
      'Branded QR code & CRM / MCP export',
      'Unlimited card scans & tags',
      'AI Contact Enrichment',
      'Unlimited AI Notetaker & promise tracking',
    ],
    ctaText: 'Try Pro Free for 7 Days →',
    ctaClass: 'btn-amber',
    recommended: true,
  },
];
