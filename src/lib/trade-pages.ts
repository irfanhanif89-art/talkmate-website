// Trade-specific landing pages at /ai-receptionist/[slug].
// Each one targets the way tradies search ("AI receptionist for electricians",
// "answering service for plumbers") and explains how TalkMate handles the
// calls that trade actually gets.
//
// Rules for this copy: plain English, no dashes, no invented numbers, no
// customer quotes unless real and approved, no rebate or savings promises,
// and only features that are live today.

export interface TradeCallType {
  title: string
  body: string
}

export interface TradePage {
  slug: string
  trade: string            // "electricians"
  tradeSingular: string    // "electrician"
  seoTitle: string
  seoDescription: string
  eyebrow: string
  h1: string
  sub: string
  problemHeading: string
  problem: string[]
  callTypes: TradeCallType[]
  demo: { business: string; bubbles: Array<{ from: 'caller' | 'agent'; text: string; orange?: boolean }> }
  faqs: Array<{ q: string; a: string }>
}

// Shared answers that are true for every trade (mirrors /faq).
const COMMON_FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'Do I need to change my phone number?',
    a: 'No. You keep the number your customers already ring. When you cannot answer, the call goes to your TalkMate receptionist instead of voicemail. We walk you through switching it on, step by step, on a short call.',
  },
  {
    q: 'What does it cost?',
    a: 'TalkMate is $297 a month, GST included, with 300 answered calls a month. There is no setup fee and no lock-in. We set it up for free and you try it on your real calls for 14 days, with no card needed.',
  },
  {
    q: 'Will my customers know it is an AI?',
    a: 'Most will not notice. It answers in your business name and chats like a person would. If a caller asks, it always tells them it is an AI. We do not believe in fooling anyone.',
  },
  {
    q: 'I work on my own. Is this for me?',
    a: 'Yes, that is who we built it for. If you are the one on the tools and the one answering the phone, TalkMate takes the phone off your hands so you can finish the job in front of you.',
  },
]

export const TRADE_PAGES: TradePage[] = [
  {
    slug: 'electricians',
    trade: 'electricians',
    tradeSingular: 'electrician',
    seoTitle: 'AI Receptionist for Electricians in Australia · TalkMate',
    seoDescription:
      'An AI receptionist and answering service for Australian electricians. TalkMate answers every call in your business name, sorts urgent jobs from quotes and sends you the details. $297 a month, no lock-in.',
    eyebrow: 'For electricians',
    h1: 'AI receptionist for electricians.',
    sub: "Your phone rings while you're in a roof space or elbow deep in a switchboard. TalkMate answers in your business name, sorts the urgent jobs from the quotes, and sends you the details so you can call back when you're down.",
    problemHeading: 'The calls you miss are the jobs someone else gets.',
    problem: [
      'Sparkies miss calls because the calls come when your hands are full. You cannot pick up from the top of a ladder, in a ceiling, or while you are testing a circuit.',
      'A customer with no power does not leave a voicemail. They ring the next electrician on Google. A builder chasing a price for a fit-out moves on if nobody picks up. A property manager with a work order gives it to whoever answers.',
      'TalkMate answers every one of those calls, day or night, and gets the details to you in a way you can read in ten seconds between jobs.',
    ],
    callTypes: [
      { title: 'Power out at their place', body: 'It asks whether it is the whole house or one part, whether the neighbours are out too, and gets the address and best number. The job is marked urgent and you are told straight away.' },
      { title: 'A burning smell, sparking or a hot switch', body: 'It is marked urgent and sent to you straight away. TalkMate does not give electrical advice or try to diagnose anything. It gets the job to you fast.' },
      { title: 'A quote for bigger work', body: 'Switchboard upgrades, renovations, EV chargers, new builds. It takes the address, what they want done, when they want it and the best time to call, so you can ring back with a price.' },
      { title: 'Smoke alarms and safety checks', body: 'Everyday jobs like these can be booked straight into your calendar, and the customer gets a text to confirm.' },
      { title: 'Property managers and real estate agents', body: 'It takes the property address, the tenant contact, access details and the work order number, so you have everything before you turn up.' },
      { title: 'Work you do not do', body: 'If someone asks for work you do not take on, it tells them politely so they are not left waiting, and you are not chasing jobs you do not want.' },
    ],
    demo: {
      business: 'Example: electrical business',
      bubbles: [
        { from: 'caller', text: "Half my house has lost power and the switch keeps flicking off." },
        { from: 'agent', text: "That sounds like it needs a look soon. Is anyone at home relying on power for anything medical? And what's the address?" },
        { from: 'caller', text: 'No, just us. 8 Coral Street, Burleigh Heads.' },
        { from: 'agent', text: "Thanks. I've marked this urgent and sent it to the electrician now. They'll call you back shortly.", orange: true },
      ],
    },
    faqs: [
      { q: 'Can it tell an emergency from a quote?', a: 'Yes. We set it up with the questions you would ask, like whether the whole house is out or if there is a burning smell. Urgent jobs are flagged and sent to you straight away. Quotes and everyday jobs are booked in or saved for a callback.' },
      { q: 'Will it give my customers electrical advice?', a: 'No. It takes the details and gets the job to you. It will not diagnose faults or tell anyone how to do electrical work.' },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: 'plumbers',
    trade: 'plumbers',
    tradeSingular: 'plumber',
    seoTitle: 'AI Receptionist for Plumbers in Australia · TalkMate',
    seoDescription:
      'An AI receptionist and answering service for Australian plumbers. TalkMate answers every call in your business name, spots the burst pipes and hot water emergencies, and books the everyday jobs. $297 a month.',
    eyebrow: 'For plumbers',
    h1: 'AI receptionist for plumbers.',
    sub: "The phone always rings when you're under a house or halfway through a hot water swap. TalkMate answers in your business name, spots the emergencies, books the everyday jobs and sends you a summary of every call.",
    problemHeading: 'Burst pipes do not wait for you to call back.',
    problem: [
      'Plumbing calls are urgent more often than not. Water is coming through the ceiling, there is no hot water before work, or the toilet is blocked and there is only one in the house.',
      'When you cannot answer, that customer rings the next plumber on the list, and the one after that, until someone picks up. The job goes to whoever answers first, not whoever is best.',
      'TalkMate answers straight away, every time, gets the address and the problem, and tells you which calls need you now and which can wait until you are free.',
    ],
    callTypes: [
      { title: 'Burst pipe or water everywhere', body: 'It gets the address and what is happening, marks the job urgent and sends it to you straight away, so you can decide if you go now.' },
      { title: 'No hot water', body: 'It asks whether the system is gas, electric or solar, roughly how old it is and whether it is leaking, so you know what to bring before you call back.' },
      { title: 'Blocked drains and toilets', body: 'It asks how many fixtures are affected and whether it is overflowing, then books the job in or marks it urgent, the way you want.' },
      { title: 'A smell of gas', body: 'It is marked urgent and sent to you straight away. TalkMate does not give repair advice. It gets the call to you fast.' },
      { title: 'Quotes for renovations and new work', body: 'Bathrooms, kitchens, new builds. It takes the address, what they want and when, and the best time to ring, so you can call back with a price.' },
      { title: 'Property managers and strata', body: 'It takes the property address, tenant contact, access details and the work order number, all in one message.' },
    ],
    demo: {
      business: 'Example: plumbing business',
      bubbles: [
        { from: 'caller', text: "There's water leaking out of my hot water system and it's spreading." },
        { from: 'agent', text: "Sounds urgent. Is it gas or electric, and what's the address?" },
        { from: 'caller', text: 'Electric. 12 Banksia Drive, Mermaid Waters.' },
        { from: 'agent', text: "Thanks. I've marked this urgent and sent it to the plumber now. You'll get a call back shortly.", orange: true },
      ],
    },
    faqs: [
      { q: 'Can it tell an emergency from an everyday job?', a: 'Yes. We set it up with the questions you would ask. Burst pipes, flooding and gas smells are flagged and sent to you straight away. Everyday jobs are booked in or saved for a callback.' },
      { q: 'Can it book jobs into my calendar?', a: 'Yes, if you want it to. It can book everyday jobs into the times you are free and text the customer to confirm. Or it can just take the details and you ring them back. Your choice.' },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: 'air-conditioning',
    trade: 'air conditioning businesses',
    tradeSingular: 'aircon tech',
    seoTitle: 'AI Receptionist for Air Conditioning Businesses · TalkMate',
    seoDescription:
      'An AI receptionist and answering service for Australian air conditioning installers and techs. TalkMate answers every call in summer and winter, takes the install and service details and books the jobs. $297 a month.',
    eyebrow: 'For air conditioning',
    h1: 'AI receptionist for air conditioning businesses.',
    sub: "On a hot day your phone does not stop, and you're on a roof or in a ceiling for most of it. TalkMate answers every call in your business name, takes the install and service details, and books the jobs while you work.",
    problemHeading: 'Your busiest days are when you miss the most calls.',
    problem: [
      'Aircon work comes in waves. The first hot week of summer, everyone wants a system fixed or installed at once, and that is exactly when you are too busy to answer.',
      'A family with a broken system on a hot night is not going to wait for a callback tomorrow. A customer after a quote for a new split system rings around and often goes with the first business that answers.',
      'TalkMate answers every call, even at the peak, takes the details you need to quote or book, and sends them to you so nothing falls through the cracks.',
    ],
    callTypes: [
      { title: 'System not cooling or not working', body: 'It asks what the system is doing, the brand if they know it, and the address, and marks it urgent if that is how you want those calls handled.' },
      { title: 'Quotes for a new install', body: 'It asks about the home, the rooms they want cooled, whether they want split or ducted, and whether there is an old system to remove, so you can quote without a second phone call.' },
      { title: 'Servicing and cleans', body: 'Regular services can be booked straight into your calendar, and the customer gets a text to confirm.' },
      { title: 'Noisy or leaking units', body: 'It takes the details and the address and books a time, or saves it for you to call back.' },
      { title: 'Commercial and property manager work', body: 'It takes the site address, contact person, access details and any work order number.' },
      { title: 'After hours and weekends', body: 'Calls at night and on weekends are answered too. You wake up to a list of jobs, not a list of missed calls.' },
    ],
    demo: {
      business: 'Example: air conditioning business',
      bubbles: [
        { from: 'caller', text: "Hi, I'm after a quote for air con in two bedrooms and the lounge." },
        { from: 'agent', text: 'Happy to help. Are you thinking split systems or ducted, and is there an old system to take out?' },
        { from: 'caller', text: 'Split systems, nothing there now. 4 Palm Avenue, Robina.' },
        { from: 'agent', text: "Got it. I've sent your details through for a quote. When's the best time to call you?", orange: true },
      ],
    },
    faqs: [
      { q: 'Can it handle the summer rush?', a: 'Yes. It can take more than one call at a time, so callers are not left on voicemail on your busiest days.' },
      { q: 'Can it take the details I need to quote?', a: 'Yes. We set it up with the questions you would ask, like how many rooms, split or ducted, and whether there is an old system to remove.' },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: 'solar-and-battery',
    trade: 'solar and battery installers',
    tradeSingular: 'solar installer',
    seoTitle: 'AI Receptionist for Solar and Battery Installers · TalkMate',
    seoDescription:
      'An AI receptionist and answering service for Australian solar and battery installers. TalkMate answers every enquiry in your business name, takes the details you need to quote and books site visits. $297 a month.',
    eyebrow: 'For solar and battery',
    h1: 'AI receptionist for solar and battery installers.',
    sub: "Solar and battery leads are worth a lot, and they ring around. TalkMate answers every enquiry in your business name, takes the details you need to quote, and sends them to you while you're on the roof.",
    problemHeading: 'Solar leads ring around. The first to answer usually wins.',
    problem: [
      'People shopping for solar or a battery usually call more than one installer. If your phone rings out, they just move down the list.',
      'You are on a roof most of the day, and the calls that come in while you are up there are often the best leads you will get all week.',
      'TalkMate answers every call, asks the questions you would ask, and sends you a tidy summary so you can call back with a real answer, not just "sorry I missed you".',
    ],
    callTypes: [
      { title: 'New solar enquiries', body: 'It takes the address, the type of home and roof, whether they own it, and roughly what their power bill is like, so you can prepare before you call back.' },
      { title: 'Adding a battery', body: 'It asks whether they already have solar, roughly how big the system is, and what they want the battery for, then sends it through for a quote.' },
      { title: 'System not working or an inverter error', body: 'It takes the details of the system and the error, and books a service visit or saves it for a callback.' },
      { title: 'Rebate and savings questions', body: 'TalkMate does not quote rebates or promise savings. It takes the question and the details so you can give the caller the right answer yourself.' },
      { title: 'EV chargers', body: 'If you install them, it takes the address, the car and where they want the charger, so you can quote.' },
      { title: 'Booking site visits', body: 'Site visits can be booked straight into your calendar, and the customer gets a text to confirm.' },
    ],
    demo: {
      business: 'Example: solar business',
      bubbles: [
        { from: 'caller', text: "We've got solar already and we're thinking about a battery." },
        { from: 'agent', text: 'Great. Roughly how big is your solar system, and do you own the home?' },
        { from: 'caller', text: 'About 6.6 kilowatts, and yes we own it. 21 Ocean Parade, Coolangatta.' },
        { from: 'agent', text: "Thanks. I've sent this through for a battery quote. When's a good time to call you?", orange: true },
      ],
    },
    faqs: [
      { q: 'Will it promise savings or quote rebates?', a: 'No. It never quotes rebates, prices or savings. It takes the details so you can give the caller the right answer yourself.' },
      { q: 'Can it book site visits?', a: 'Yes, if you want it to. It can book site visits into the times you are free and text the customer to confirm. Or it can just take the details for a callback.' },
      ...COMMON_FAQS,
    ],
  },
]

export function getTradePage(slug: string): TradePage | undefined {
  return TRADE_PAGES.find(t => t.slug === slug)
}
