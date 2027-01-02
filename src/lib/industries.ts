// Industry config: drives the overview page and every /industries/[slug] page.
// Copy follows the homepage style: the owner's outcome first, then each thing
// TalkMate does (bold) with what it means for them (grey). No emojis.

export interface IndustryDef {
  slug: string
  name: string
  tagline: string
  seoTitle?: string        // overrides the default '<name> · TalkMate AI Receptionist'
  seoDescription?: string
  hero: { eyebrow: string; title: string; accent: string; sub: string }
  handles: Array<[string, string]>   // [what it does, what that means for you]
  demo: {
    business: string
    bubbles: Array<{ from: 'caller' | 'agent'; text: string; orange?: boolean }>
  }
  testimonial?: {
    quote: string
    name: string
    location: string
    badge: string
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
    intro: 'Every caller is saved with what they want: sellers with their address and timeline, buyers with their budget and pre-approval.',
    useCases: [
      'Every appraisal request saved with the address and when they want to sell',
      'A list of pre-approved buyers, the ones to call back first',
      "Private inspection requests kept in one list until you have the owner's OK",
      'A list of buyers and sellers nobody has spoken to in 2 weeks, so no one slips through',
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
  property_management: {
    intro: 'Every caller is saved as a tenant, an owner or a prospective renter, with their property address, so you always know who is ringing about what.',
    useCases: [
      'Every repair request saved against the property, so you can see what keeps breaking',
      'Urgent repairs marked and put at the top of your list in the app',
      'A list of everyone who asked about a rental, ready to follow up',
      'Landlords asking about management saved as leads, so none slip through',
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
    slug: 'trades',
    name: 'Trades & Services',
    tagline: "Jobs booked while you're on the tools.",
    seoTitle: 'AI Receptionist for Tradies in Australia · TalkMate',
    seoDescription: 'An AI receptionist and answering service for Australian tradies. TalkMate answers every call in your business name while you are on the tools, spots the emergencies and books the jobs. $297 a month, no lock-in.',
    hero: {
      eyebrow: 'Trades & Services',
      title: 'You stay on the tools.',
      accent: 'TalkMate books the jobs.',
      sub: "It's like having a second you in the office. TalkMate answers every call, spots the emergencies, books the everyday jobs into your calendar and texts the customer, so you never have to down tools to pick up the phone.",
    },
    handles: [
      ['Answers every call, day or night.', 'No more missed calls from under a house or up a ladder. Every caller gets a real answer, not voicemail.'],
      ['Spots the emergencies.', 'A burst pipe or no power gets put straight through to you. Everything else gets booked in.'],
      ['Books jobs straight into your calendar.', "Takes the address, the problem and how urgent it is, then locks in a time you're free."],
      ['Texts the customer to confirm.', 'They get the booking straight away and a reminder before you turn up. Fewer no-shows.'],
      ['Sends the invoice and gets you paid.', 'Once the job is done, the invoice goes out with a link to pay.'],
      ['Sends you a summary of every call.', 'Read it in ten seconds between jobs. Nothing gets lost.'],
    ],
    demo: {
      business: 'Example: plumbing business',
      bubbles: [
        { from: 'caller', text: "There's water leaking out of my hot water system, it's spreading." },
        { from: 'agent', text: "Sounds urgent. I'll get someone out today. What's the address and best contact number?" },
        { from: 'caller', text: '12 Banksia Drive, Mermaid Waters. 0412 999 100.' },
        { from: 'agent', text: "You're booked in for 3pm today. The plumber will text you 30 minutes before arriving.", orange: true },
      ],
    },
  },
  {
    slug: 'towing',
    name: 'Towing & Transport',
    tagline: 'Never miss a breakdown call. Day or night.',
    hero: {
      eyebrow: 'Towing & Transport',
      title: 'You drive the truck.',
      accent: 'TalkMate takes the call.',
      sub: "Breakdowns don't wait for you to pull over. TalkMate answers every call, takes the location, the vehicle and how urgent it is, and texts you the job before the caller hangs up.",
    },
    handles: [
      ['Answers every call, day or night.', 'Including the 2am breakdowns. The caller gets a calm answer, not voicemail.'],
      ['Takes the details that matter.', 'Exact location, make and model, and whether the car can still be driven.'],
      ['Puts safety first.', 'Someone stuck on the motorway is told to stay safe and goes to the front of the queue.'],
      ['Texts you the job straight away.', 'Everything your driver needs, before the caller has hung up.'],
      ['Books scheduled tows.', 'Non-urgent pickups go straight into your calendar.'],
      ['Puts the tricky ones through to you.', 'If a call needs a person to decide, it comes straight to your phone.'],
    ],
    demo: {
      business: 'Example: towing company',
      bubbles: [
        { from: 'caller', text: "I've broken down on the M1 northbound, just past Robina." },
        { from: 'agent', text: "Got it. Are you somewhere safe? I'll get a truck to you. Can I confirm your name and number?" },
        { from: 'caller', text: 'Adam, 0412 555 234.' },
        { from: 'agent', text: "All booked in, Adam. The driver will text you when they're 5 minutes away.", orange: true },
      ],
    },
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    tagline: 'Appraisals booked. Buyers looked after. You just sell.',
    hero: {
      eyebrow: 'Real Estate',
      title: 'You sell the houses.',
      accent: 'TalkMate handles the calls.',
      sub: "TalkMate answers while you're at an open home or sitting with a vendor. It books appraisals into your calendar, tells buyers when the next open home is and sends the admin to your assistant, so you spend your day selling.",
    },
    handles: [
      ['Books appraisals into your calendar.', 'Takes the address, when they want to sell and how ready they are. You turn up to a warm lead.'],
      ['Tells buyers the open home times.', 'And texts them the details, so they actually turn up.'],
      ['Takes private inspection requests.', "Never books them without you. You check with the owner first, then call the buyer back."],
      ['Asks buyers the right questions.', 'Budget, pre-approval, suburbs and timeline, so you know who to call back first.'],
      ['Sends the admin to your assistant.', 'Paperwork and contract questions go to the right person in your office, not your mobile.'],
      ["Answers when you can't.", 'During open homes, auctions and after hours. No seller or buyer ends up on voicemail.'],
    ],
    demo: {
      business: 'Example: real estate agency',
      bubbles: [
        { from: 'caller', text: "Hi, we're thinking of selling our place. Can someone come and value it?" },
        { from: 'agent', text: "Of course. What's the address, and when are you hoping to sell?" },
        { from: 'caller', text: '14 Norfolk Avenue. Probably in the next three months.' },
        { from: 'agent', text: "You're booked in for an appraisal Thursday at 4pm. I'm texting you the details now.", orange: true },
      ],
    },
  },
  {
    slug: 'property-management',
    name: 'Property Management',
    tagline: 'Repairs logged. Rental enquiries answered. Your phone stays quiet.',
    hero: {
      eyebrow: 'Property Management',
      title: 'You look after the properties.',
      accent: 'TalkMate handles the calls.',
      sub: "Tenants ring about repairs, people ring about rentals and owners ring with questions, usually while you're at an inspection. TalkMate answers every one, writes down the details and sends you a summary, so nothing waits until you're back at your desk.",
    },
    handles: [
      ['Takes repair requests from tenants.', 'The address, what is broken and how bad it is, written down for you. No more chasing tenants for the details.'],
      ['Flags the urgent ones.', 'No hot water, a burst pipe or a door that will not lock goes to the top of your list, not the bottom of your voicemail.'],
      ['Answers rental enquiries.', 'Tells people what is available and the inspection times, and takes their details so you can follow up.'],
      ['Takes landlord enquiries.', 'Owners asking about management or switching agents are noted with their property and number, ready for you to call back.'],
      ['Passes on owner messages.', 'Questions about rent, statements or a repair are taken down properly, not lost on a sticky note.'],
      ["Answers when you can't.", 'During inspections, at the routine check you are halfway through and after hours. No tenant or owner ends up on voicemail.'],
    ],
    demo: {
      business: 'Example: property management office',
      bubbles: [
        { from: 'caller', text: "Hi, I rent 3/18 Beach Road. The hot water stopped working this morning." },
        { from: 'agent', text: "Sorry to hear that. Is there no hot water at all, or is it just lukewarm?" },
        { from: 'caller', text: 'None at all. The heater is making a clicking noise.' },
        { from: 'agent', text: "Thanks. I've marked this as urgent and passed it to your property manager. They'll be in touch about getting someone out.", orange: true },
      ],
    },
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Clinics',
    tagline: 'Every patient call answered with care.',
    hero: {
      eyebrow: 'Healthcare & Clinics',
      title: 'You look after the patients.',
      accent: 'TalkMate looks after the phone.',
      sub: 'Your front desk is flat out. TalkMate answers every call, books appointments when your practitioners are free, answers the common questions and texts reminders. Anything medical goes straight to your team.',
    },
    handles: [
      ['Books appointments.', "Into the gaps in your practitioners' calendars, without putting anyone on hold."],
      ['Answers the common questions.', 'Hours, parking, health funds and what to bring. Your team stops repeating themselves.'],
      ['Texts confirmations and reminders.', 'Patients get a reminder before their appointment. Fewer no-shows, fewer empty chairs.'],
      ['Handles cancellations and reschedules.', 'Politely, and frees up the slot for someone else.'],
      ['Sends medical questions to your team.', 'TalkMate never gives medical advice. Those calls go straight to a person.'],
      ['Gets new patients ready.', "Takes their name, number and what they're coming in for, before they walk in the door."],
    ],
    demo: {
      business: 'Example: medical clinic',
      bubbles: [
        { from: 'caller', text: "Hi, I'd like to book an appointment with Dr Patel." },
        { from: 'agent', text: 'Sure. Is this for a routine review or something specific?' },
        { from: 'caller', text: 'Routine, please.' },
        { from: 'agent', text: "You're booked in Tuesday at 2:30pm with Dr Patel. I'm texting you a confirmation now.", orange: true },
      ],
    },
  },
  {
    slug: 'ndis',
    name: 'NDIS Providers',
    tagline: 'Calm, caring call handling that follows the rules.',
    hero: {
      eyebrow: 'NDIS Providers',
      title: 'You support participants.',
      accent: 'TalkMate handles the calls.',
      sub: 'Participants and support coordinators get a calm, caring answer on every call, and you get a full record of every conversation. Anything sensitive goes straight to a coordinator.',
    },
    handles: [
      ['Takes new participant enquiries with care.', "Notes their plan type, their goals and the supports they're after."],
      ['Looks after support coordinators.', 'Takes their requests and books follow-ups, so they keep referring to you.'],
      ['Asks before recording.', 'Every caller is asked first, to keep you on the right side of the rules.'],
      ['Texts in plain, simple language.', 'Easy-to-read confirmations that everyone can understand.'],
      ['Sends sensitive calls to a person.', 'Anything complex or sensitive goes straight to a coordinator.'],
      ['Keeps a record of every call.', "Each participant's history stays together in one place."],
    ],
    demo: {
      business: 'Example: NDIS provider',
      bubbles: [
        { from: 'caller', text: "Hi, I'd like to ask about getting some support hours for my son." },
        { from: 'agent', text: "Of course. I'll arrange for a coordinator to call you back. Can I take your name and best contact number?" },
        { from: 'caller', text: "Sarah, 0412 444 022. He's on a self-managed plan." },
        { from: 'agent', text: "Thanks Sarah. A coordinator will call you within 24 hours. I'm texting you a confirmation now.", orange: true },
      ],
    },
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    tagline: 'New enquiries sorted before they reach you.',
    hero: {
      eyebrow: 'Professional Services',
      title: 'You do the billable work.',
      accent: 'TalkMate handles the enquiries.',
      sub: 'TalkMate finds out what each new caller needs, how urgent it is and their budget, books a consult into your calendar and texts them the details. Existing clients get put straight through.',
    },
    handles: [
      ['Finds out what they need.', 'Type of matter, how big it is and how urgent, before you spend a minute on it.'],
      ['Books consults into your calendar.', 'First meetings locked in, with no back and forth.'],
      ['Texts them the details.', 'The booking time and what to bring, so the first meeting starts on time.'],
      ['Answers fee questions.', 'Using your standard rates, so the time wasters sort themselves out.'],
      ['Puts existing clients straight through.', 'Your clients always reach you, or you get their message straight away.'],
      ['Keeps a record of every enquiry.', 'Nothing slips through, and follow-ups are easy.'],
    ],
    demo: {
      business: 'Example: law firm',
      bubbles: [
        { from: 'caller', text: "I'm looking at buying a property and need help with conveyancing." },
        { from: 'agent', text: 'Sure. Are you the buyer, and have you signed any contracts yet?' },
        { from: 'caller', text: 'Buyer, no contracts signed.' },
        { from: 'agent', text: "You're booked in with Olivia on Thursday at 11am. I'm texting you the details and what to bring.", orange: true },
      ],
    },
  },
  {
    slug: 'restaurants',
    name: 'Restaurants & Takeaway',
    tagline: 'Stop missing orders during the dinner rush.',
    hero: {
      eyebrow: 'Restaurants & Takeaway',
      title: 'You run the kitchen.',
      accent: 'TalkMate takes the orders.',
      sub: 'Friday night, the phone is ringing off the hook and nobody is free to grab it. TalkMate answers every call straight away, takes the order, offers the sides and texts a confirmation. Your kitchen just keeps cooking.',
    },
    handles: [
      ['Takes orders off your menu.', 'Every item, every extra and every special, written down right.'],
      ['Offers the extras.', 'Garlic bread, drinks and sides on every call. Bigger orders without anyone having to ask.'],
      ['Checks delivery and pickup.', "Tells them if you deliver to their area and when it'll be ready."],
      ['Texts the order to confirm.', 'Fewer wrong orders and fewer arguments at the counter.'],
      ['Answers the common questions.', 'Hours, location and allergies, without pulling staff off the pass.'],
      ['Puts complaints through to you.', 'Anything tricky goes straight to a person.'],
    ],
    demo: {
      business: 'Example: fish and chip shop',
      bubbles: [
        { from: 'caller', text: "G'day, can I get one large fish and chips?" },
        { from: 'agent', text: 'No worries. Would you like garlic bread for $4 to go with that?' },
        { from: 'caller', text: 'Yeah, throw it in.' },
        { from: 'agent', text: "Is the number you're calling from the best one for your confirmation text?", orange: true },
      ],
    },
  },
  {
    slug: 'retail',
    name: 'Retail',
    tagline: 'Stock questions, holds and laybys, handled from the phone.',
    hero: {
      eyebrow: 'Retail',
      title: 'You look after the shop floor.',
      accent: 'TalkMate takes the calls.',
      sub: 'TalkMate answers stock questions, puts items on hold and takes layby requests, so your staff never have to walk away from a paying customer to grab the phone.',
    },
    handles: [
      ['Answers stock questions.', 'From the stock list you give us, or takes the details so you can call them back.'],
      ['Puts items on hold.', 'Holds it under their name and texts them the details, so they come in.'],
      ['Takes layby requests.', 'Notes what they want and how they want to pay, ready for you to set up.'],
      ['Answers the common questions.', 'Opening hours, location and parking, without pulling staff off the floor.'],
      ['Puts special requests through to you.', 'Price matches and special orders go straight to a person.'],
      ['Sends you a summary of every call.', "You know who's coming in and what they're after."],
    ],
    demo: {
      business: 'Example: clothing store',
      bubbles: [
        { from: 'caller', text: 'Do you have the linen blazer in size 12?' },
        { from: 'agent', text: "We do. Would you like me to put one on hold for you?" },
        { from: 'caller', text: 'Please. I can come in this afternoon.' },
        { from: 'agent', text: "It's on hold under your name until 5pm. I'm texting you the details now.", orange: true },
      ],
    },
  },
]

export function getIndustry(slug: string): IndustryDef | undefined {
  return INDUSTRIES.find(i => i.slug === slug)
}
