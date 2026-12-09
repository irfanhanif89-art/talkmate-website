// Industry config — drives the overview page and every /industries/[slug] sub-page.
// Each entry has the brief's required fields: hero copy, demo conversation,
// "what TalkMate handles" bullets, Command examples, and a real testimonial
// where one is available.

export interface IndustryDef {
  slug: string
  name: string
  emoji: string
  tagline: string
  hero: { eyebrow: string; title: string; sub: string }
  handles: string[]      // 4-6 use cases
  demo: {
    business: string
    bubbles: Array<{ from: 'caller' | 'agent'; text: string; orange?: boolean }>
  }
  command: {
    intro: string
    examples: string[]
  }
  testimonial?: {
    quote: string
    name: string
    location: string
    badge: string
  }
  crm?: {
    intro: string
    useCases: string[]
  }
}

// CRM use cases per industry, surfaced on each /industries/[slug] page (Session 2 brief Part 6).
export const INDUSTRY_CRM: Record<string, { intro: string; useCases: string[] }> = {
  restaurants: {
    intro: 'Every caller is saved as a customer. TalkMate spots your regulars, flags the ones who have stopped ordering, and your customer list updates itself with every order.',
    useCases: [
      'Sorts callers by how often they order: regulars, regulars gone quiet, delivery customers',
      "Keeps each customer's order history, including what they usually spend and order",
      "Finds regulars who haven't ordered in 3 weeks, so you can send them a text to win them back",
      'Find the customers who spend the most, and say yes to extras, in one tap',
    ],
  },
  towing: {
    intro: 'Every breakdown call is saved with the vehicle, location and what happened. Regulars and account customers are kept track of for you.',
    useCases: [
      "Each customer's vehicles, including make, model and year",
      'See repeat breakdowns and account customers in one tap',
      'After-hours jobs marked so you can charge the after-hours rate',
      "Your driver can check the caller's history before they arrive",
    ],
  },
  real_estate: {
    intro: "Every enquiry is saved with the buyer's budget, whether they're pre-approved and the suburbs they want. Follow every buyer from first call to settlement.",
    useCases: [
      'Every enquiry call saved as a buyer, with their budget and pre-approval noted',
      'A list of pre-approved buyers, the ones to call back first',
      'Once an inspection is booked, the buyer moves to "Inspection booked" for you',
      'A list of buyers nobody has spoken to in 2 weeks, so no one slips through',
    ],
  },
  trades: {
    intro: 'Every job enquiry is saved with the address, how urgent it is and what work is needed. Quote requests are marked so you remember to follow up.',
    useCases: [
      'A list of everyone who asked for a quote in the last 30 days',
      'Spots your regular customers after 3 calls, handy for a loyalty deal',
      'Emergency jobs marked urgent and put at the top of your list in the app',
      "Each customer's address saved, so return visits are easy",
    ],
  },
  healthcare: {
    intro: "Every patient call is saved with what was booked and any follow-up needed. Patients who haven't been in for a while are flagged so you can reach out.",
    useCases: [
      "Keeps track of recent patients and those who haven't been in for 6 weeks or more",
      'What happened at each appointment, including no-shows',
      'New patient enquiries marked so your team can follow up',
      "Your practice manager can see each patient's calls from any phone or computer",
    ],
  },
  ndis: {
    intro: "Every participant and support coordinator call is handled with care and saved. Each participant's history stays together in one place.",
    useCases: [
      'Participants and support coordinators kept in separate lists',
      'New enquiries flagged so a coordinator looks at them within 24 hours',
      'Calls recorded only after the caller is asked, to keep you on the right side of the rules',
      "Each participant's service history saved for you",
    ],
  },
  retail: {
    intro: 'Stock questions, holds and laybys are all saved against each customer. Regulars and complaints are easy to spot.',
    useCases: [
      'Spots your regulars after 3 calls, handy for a loyalty program',
      'Stock enquiries marked so you can let the customer know when it arrives',
      'Complaints sent to you straight away',
      'Layby and hold history per customer at a glance',
    ],
  },
  professional_services: {
    intro: 'Every new enquiry is saved with the key details. Follow each one from the first call to signed-up client.',
    useCases: [
      'Every enquiry saved with the type of matter and how urgent it is',
      "A list of enquiries that didn't book a follow-up, so none slip through",
      'Follow each consultation from booked to signed up, or not',
      'Spots existing clients after 2 calls, so they get looked after',
    ],
  },
}

export const INDUSTRIES: IndustryDef[] = [
  {
    slug: 'restaurants',
    name: 'Restaurants & Takeaway',
    emoji: '🍔',
    tagline: 'Stop missing orders during the dinner rush.',
    hero: {
      eyebrow: 'Restaurants & Takeaway',
      title: 'Never miss another order. Even on Friday night.',
      sub: 'TalkMate answers every call straight away, takes the order, offers the sides and texts a confirmation. Your kitchen just keeps cooking.',
    },
    handles: [
      'Takes orders with full menu knowledge',
      'Offers garlic bread, drinks and sides on every call',
      'Checks you deliver to them and tells them when to expect it',
      'Texts them their order to confirm',
      'Answers questions about hours, location and allergies',
      'Transfers complaints or special requests immediately',
    ],
    demo: {
      business: '🐟 Example: fish & chip shop',
      bubbles: [
        { from: 'caller', text: "G'day, can I get one large fish and chips?" },
        { from: 'agent', text: "No worries. Would you like garlic bread for $4 to go with that?" },
        { from: 'caller', text: 'Yeah throw it in.' },
        { from: 'agent', text: "Is the number you're calling from the best one for your confirmation text?", orange: true },
      ],
    },
    command: {
      intro: 'Change the menu from your phone, no computer needed.',
      examples: [
        "Add tonight's special: Barramundi $28",
        "How many orders today?",
        "Pause TalkMate, we're closing early",
        "Yesterday's revenue?",
      ],
    },
  },
  {
    slug: 'towing',
    name: 'Towing & Transport',
    emoji: '🚛',
    tagline: 'Never miss a breakdown call. Day or night.',
    hero: {
      eyebrow: 'Towing & Transport',
      title: 'Every stranded driver. Every breakdown. Answered.',
      sub: 'TalkMate takes down the location, the vehicle and how urgent it is, gives an honest arrival time and texts the job details before the driver hangs up.',
    },
    handles: [
      "Takes down the location, the car's make and model, and how urgent it is",
      'Gives an arrival time based on which drivers are free',
      'Creates the job and texts the details straight away',
      'Puts safety first: someone stuck on the motorway goes to the front of the queue',
      'Books scheduled pickups for non-emergency tows',
      'Puts the call through to you if it needs a person to decide',
    ],
    demo: {
      business: '🚛 Hume Towing',
      bubbles: [
        { from: 'caller', text: "I've broken down on the M1 northbound, just past Robina." },
        { from: 'agent', text: "Got it. Are you safe? I'll send a tow now. Can I confirm your name and contact number?" },
        { from: 'caller', text: "Adam, 0412 555 234." },
        { from: 'agent', text: 'All booked in. The truck will be there in about 28 minutes, and the driver will text you when he is 5 minutes away.', orange: true },
      ],
    },
    command: {
      intro: 'Run your jobs from your phone.',
      examples: [
        "How many jobs in progress?",
        "Read me the last 5 calls",
        "What's tonight's roster?",
        "Pause TalkMate for 30 minutes",
      ],
    },
    testimonial: {
      quote: "I was driving at 11pm when a breakdown came in. TalkMate took the whole job, wrote it all down and texted the customer. I just drove to the location.",
      name: 'Ben, Hume Towing',
      location: 'Gold Coast',
      badge: '+$8,100 month 1',
    },
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    emoji: '🏡',
    tagline: 'Every buyer looked after. Every inspection booked.',
    hero: {
      eyebrow: 'Real Estate',
      title: 'Answers your calls during open homes. Books the inspections for you.',
      sub: 'Every buyer gets the right questions, every inspection gets booked, and every enquiry is saved in your customer list with all the details.',
    },
    handles: [
      "Asks buyers their budget and if they're pre-approved",
      'Books inspections directly into your calendar',
      'Notes the suburbs they want and when they want to buy',
      'Answers calls during open homes when you can\'t',
      'Texts them the inspection details',
      'Notes where they found you, how keen they are, and anything to follow up',
    ],
    demo: {
      business: '🏡 Example: real estate agency',
      bubbles: [
        { from: 'caller', text: 'Hi, I saw the listing on Norfolk Avenue, can I book an inspection?' },
        { from: 'agent', text: 'Sure. Are you pre-approved, and what budget range?' },
        { from: 'caller', text: 'Yes, pre-approved up to $1.2M.' },
        { from: 'agent', text: "You're booked in for Saturday at 11am. I'm texting you the details now.", orange: true },
      ],
    },
    command: {
      intro: 'Ask about your buyers without opening a computer.',
      examples: [
        'How many buyer enquiries this week?',
        'Read me Saturday\'s inspections',
        'Send Norfolk Ave details to the last caller',
        'Where are most of my enquiries coming from this month?',
      ],
    },
  },
  {
    slug: 'trades',
    name: 'Trades & Services',
    emoji: '🔧',
    tagline: 'Same-day jobs booked while you\'re on the tools.',
    hero: {
      eyebrow: 'Trades & Services',
      title: 'Spots the emergencies. Puts them straight through to you.',
      sub: 'TalkMate works out how urgent the call is, books the everyday jobs, takes the address and locks in a callback before the customer hangs up.',
    },
    handles: [
      "Works out if it's an emergency, a booking or a quote",
      "Books same-day jobs when you're free",
      'Takes down the address, the problem and how urgent it is',
      'Texts them the callback or arrival time',
      'Puts real emergencies (burst pipe, no power) straight through',
      'Saves photos and notes when the customer texts them in',
    ],
    demo: {
      business: '🔧 Example: plumbing business',
      bubbles: [
        { from: 'caller', text: "There's water leaking out of my hot water system, it's spreading." },
        { from: 'agent', text: "Sounds urgent. I'll get someone out today. Address and best contact number?" },
        { from: 'caller', text: '12 Banksia Drive, Mermaid Waters. 0412 999 100.' },
        { from: 'agent', text: "You're booked in for 3pm today. The plumber will text you 30 minutes before he arrives.", orange: true },
      ],
    },
    command: {
      intro: 'Run jobs and quotes from your ute.',
      examples: [
        'How many emergency jobs today?',
        'Send quote to Mike for $850',
        "What's my Friday looking like?",
        "Pause TalkMate, I'm on a job",
      ],
    },
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Clinics',
    emoji: '🏥',
    tagline: 'Every patient call answered with care.',
    hero: {
      eyebrow: 'Healthcare & Clinics',
      title: 'Books appointments. Answers questions. With care.',
      sub: 'TalkMate books new appointments, answers common questions and takes script requests. Medical questions always go straight to your team.',
    },
    handles: [
      'Books appointments when your practitioners are free',
      'Answers questions about hours, parking and health funds',
      "Takes down the patient's name, number and what they're coming in for",
      'Puts medical questions straight through to your team',
      'Texts appointment confirmations and reminders',
      'Handles cancellations and reschedules respectfully',
    ],
    demo: {
      business: '🏥 Example: medical clinic',
      bubbles: [
        { from: 'caller', text: "Hi, I'd like to book an appointment with Dr Patel." },
        { from: 'agent', text: 'Sure. Is this for a routine review or something specific?' },
        { from: 'caller', text: 'Routine, please.' },
        { from: 'agent', text: "You're booked in Tuesday at 2:30pm with Dr Patel. I'm texting you a confirmation now.", orange: true },
      ],
    },
    command: {
      intro: 'Manage the schedule without leaving reception.',
      examples: [
        "How many appointments today?",
        'Send today\'s reminder list',
        "What's tomorrow's first appointment?",
        'Pause new bookings until 3pm',
      ],
    },
  },
  {
    slug: 'ndis',
    name: 'NDIS Providers',
    emoji: '💚',
    tagline: 'Caring call handling that follows the rules.',
    hero: {
      eyebrow: 'NDIS Providers',
      title: 'Caring. By the book. Always there.',
      sub: 'Participants and support coordinators get a calm, professional answer on every call, with a full record of every conversation.',
    },
    handles: [
      'Takes new participant enquiries with care',
      'Support coordinator scheduling and follow-ups',
      'Notes their plan goals and the supports they want',
      'Asks before recording any call',
      'Confirmation texts written in plain, simple language',
      'Transfers any complex or sensitive matter to a coordinator',
    ],
    demo: {
      business: '💚 Example: NDIS provider',
      bubbles: [
        { from: 'caller', text: "Hi, I'd like to ask about getting some support hours for my son." },
        { from: 'agent', text: 'Of course. I\'ll arrange a coordinator to call you back. Can I take your name and best contact number?' },
        { from: 'caller', text: 'Sarah, 0412 444 022. He\'s on a self-managed plan.' },
        { from: 'agent', text: "Thanks Sarah. A coordinator will call you within 24 hours. I'm texting you a confirmation now.", orange: true },
      ],
    },
    command: {
      intro: 'Stay on top of every participant interaction.',
      examples: [
        "Read me today's intake calls",
        'How many follow-ups overdue?',
        'Send the welcome pack to Sarah',
        "What's our roster gap this week?",
      ],
    },
  },
  {
    slug: 'retail',
    name: 'Retail',
    emoji: '🛍️',
    tagline: 'Stock checks, holds and laybys, all handled for you.',
    hero: {
      eyebrow: 'Retail',
      title: 'Stock enquiries answered in seconds.',
      sub: "TalkMate checks what's in stock, puts items on hold and sorts out layby payments, without pulling your staff off the shop floor.",
    },
    handles: [
      "Checks your stock list while they're on the phone",
      'Holds items at the counter for 24 hours',
      'Sets up laybys, sends payment reminders and answers how much is left to pay',
      'Answers questions about opening hours, location and parking',
      'Texts them a confirmation of the hold',
      'Puts price-match and special-order requests through to you',
    ],
    demo: {
      business: '🛍️ Example: retail store',
      bubbles: [
        { from: 'caller', text: 'Do you have the linen blazer in size 12?' },
        { from: 'agent', text: "Yes, we've got two in stock. Want me to put one on hold for you?" },
        { from: 'caller', text: 'Please. I can come in this afternoon.' },
        { from: 'agent', text: "It's on hold under your name till 5pm. I'm texting you the details now.", orange: true },
      ],
    },
    command: {
      intro: 'Quick answers between customers.',
      examples: [
        "What's on hold today?",
        'Send today\'s sales total',
        'Pause TalkMate during stocktake',
        'What\'s our top seller this week?',
      ],
    },
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    emoji: '⚖️',
    tagline: 'Sorts out new enquiries before they reach you.',
    hero: {
      eyebrow: 'Professional Services',
      title: 'Sorts out new clients before they reach you.',
      sub: 'TalkMate takes down what they need, how urgent it is and their budget, books a consult in your calendar and sends a confirmation. You stay focused on your existing clients.',
    },
    handles: [
      'Asks new clients what they need, how big the job is and how urgent',
      'Books initial consultations directly into your calendar',
      'Texts them what to bring and a form to fill in',
      'Answers questions about fees using your standard rates',
      'Transfers complex matters or existing-client calls immediately',
      'Keeps a record of every enquiry for your files and follow-ups',
    ],
    demo: {
      business: '⚖️ Example: law firm',
      bubbles: [
        { from: 'caller', text: "I'm looking at buying a property and need help with conveyancing." },
        { from: 'agent', text: 'Sure. Are you the buyer, and have you signed any contracts yet?' },
        { from: 'caller', text: "Buyer, no contracts signed." },
        { from: 'agent', text: "You're booked in with Olivia Thursday at 11am for 30 minutes. I'm texting you a short form to fill in.", orange: true },
      ],
    },
    command: {
      intro: 'Run your practice from your phone between meetings.',
      examples: [
        "How many new matters this week?",
        'Send invoice to Smith & Co for $2,450',
        "What's tomorrow's diary?",
        "Pause new bookings, I'm out of the office",
      ],
    },
  },
]

export function getIndustry(slug: string): IndustryDef | undefined {
  return INDUSTRIES.find(i => i.slug === slug)
}
