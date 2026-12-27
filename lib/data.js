// All Mova Haus content lives here — edit prices, classes, schedule and
// FAQs in this one file and every page updates.

export const studio = {
  name: "Mova Haus",
  tagline: "Move · Stretch · Feel better",
  address: "Wabp Plaza, Jahi, Abuja",
  phoneDisplay: "0703 922 0290",
  whatsapp: "2347039220290",
  instagram: "@mova_haus_",
  instagramUrl: "https://www.instagram.com/mova_haus_/",
};

export const classes = [
  {
    slug: "mova-burn",
    name: "Mova Burn",
    style: "Reformer Pilates",
    image: "/images/reformer-room.jpg",
    alt: "Woman training with reformer straps at Mova Haus",
    short: "Sculpt core, glutes and legs on the reformer. Our signature full-body burn.",
    long: "Our signature reformer class. Spring resistance, slow controlled reps and a serious core, glute and leg sculpt — low impact, high burn.",
    price: "₦23,000",
    intensity: 3,
    tags: ["All levels", "Coach-led", "Grip socks"],
  },
  {
    slug: "hot-haus",
    name: "Hot Haus",
    style: "Mat Pilates",
    image: "/images/mothers-mat-balls.jpg",
    alt: "Woman in a mat Pilates class at Mova Haus",
    short: "Heated mat Pilates for strength, sweat and deep core control.",
    long: "Mat Pilates turned up. Heat, music and mat work that builds strength, stamina and deep core control.",
    price: "₦13,500",
    intensity: 4,
    tags: ["Intermediate", "Bring a towel", "High energy"],
  },
  {
    slug: "flow-haus",
    name: "Flow Haus",
    style: "Yoga",
    image: "/images/yoga-pink.jpg",
    alt: "Woman meditating in the Mova Haus yoga studio",
    short: "A little less rush, a little more room to breathe. Stretch, balance, stillness.",
    long: "A little less rush, a little more room to breathe. Flowing stretches, balance and stillness to reset body and mind.",
    price: "₦13,500",
    intensity: 2,
    tags: ["All levels", "First-timer friendly", "Breathwork"],
  },
  {
    slug: "mama-mova",
    name: "Mama Mova",
    style: "For mothers",
    image: "/images/mama-mova-mat.jpg",
    alt: "Mothers in a mat session at Mova Haus",
    short: "Gentle, supportive movement made for mums — before and after baby.",
    long: "Gentle, supportive movement designed for mothers — strength, posture and community, at your pace.",
    price: "₦20,000",
    intensity: 1,
    tags: ["Pre & postnatal", "Small groups", "Community"],
  },
];

export const privateSessions = [
  { name: "Private Reformer", style: "One-on-one", price: "₦50,000" },
  { name: "Private Mat / Yoga", style: "One-on-one", price: "₦35,000" },
];

// hot: true = fills fastest (shown in caramel)
export const schedule = [
  { day: "Monday", times: ["11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM"] },
  { day: "Tuesday", times: ["7:00 AM", "7:50 AM", "10:30 AM", "7:00 PM", "8:00 PM"], hot: ["7:00 AM"] },
  { day: "Wednesday", times: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"] },
  { day: "Thursday", times: ["2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"] },
  { day: "Friday", times: ["7:00 AM", "7:50 AM", "10:30 AM", "5:00 PM", "6:00 PM", "7:50 PM"], hot: ["7:00 AM"] },
  { day: "Saturday", times: ["6:30 AM", "10:30 AM", "7:00 PM"], hot: ["6:30 AM"] },
];

export const memberships = [
  {
    label: "5 classes",
    name: "Mova Five",
    amount: "₦65,500+",
    per: "valid 1 month · price by discipline",
    features: ["5 classes of your choice", "Reformer, mat or yoga", "Book any scheduled time"],
    cta: "Choose Mova Five",
  },
  {
    label: "Most popular · 10 classes",
    name: "Mova Ten",
    amount: "₦133,000+",
    per: "valid 1 month · price by discipline",
    features: ["10 classes of your choice", "Best value per class", "Priority booking", "Community events"],
    cta: "Choose Mova Ten",
    featured: true,
  },
  {
    label: "Unlimited",
    name: "Haus Members",
    amount: "₦300,000",
    per: "unlimited classes · 1 month",
    features: ["Every class, every day", "All disciplines included", "Café perks & events"],
    cta: "Become a member",
  },
];

export const benefits = [
  { title: "Core strength", text: "Build deep core and glute strength with your own body weight and spring resistance." },
  { title: "Better posture", text: "Stand taller and move pain-free — the thing that matters most for daily life." },
  { title: "Mobility & flexibility", text: "Feel the difference in two to three weeks of consistent practice." },
  { title: "Back health", text: "Gentle, guided exercises included in every training for a healthier back." },
  { title: "Breath & focus", text: "Leave every problem at the door and focus on your body and breath." },
  { title: "Community", text: "Events, café mornings and people who make showing up easy." },
];

export const faqs = [
  {
    q: "I have never done Pilates. Where do I start?",
    a: "Start with Discova Mova — three trial classes for ₦50,000. Your coach will guide every movement, whatever your level.",
  },
  {
    q: "What should I bring?",
    a: "Comfortable activewear and grip socks. We provide the reformers, mats and everything else.",
  },
  {
    q: "Can men join?",
    a: "Absolutely. Who told you men don't do Pilates? Everyone is welcome at the Haus.",
  },
  {
    q: "How do I book?",
    a: "Book on this website, send us a DM on Instagram @mova_haus_, or message us on WhatsApp.",
  },
  {
    q: "Where are you?",
    a: "Wabp Plaza, Jahi, Abuja. Classes run Monday to Saturday — see the weekly schedule.",
  },
];

export const pricingFaqs = [
  {
    q: "How long is my pack valid?",
    a: "Mova Five, Mova Ten and Haus Members are each valid for one month from your first class.",
  },
  {
    q: "Why do pack prices say “from”?",
    a: "Pack pricing depends on discipline — reformer packs differ from mat and yoga. Final price is confirmed at booking.",
  },
  {
    q: "Can I share my pack?",
    a: "Packs are for one person, so your progress and bookings stay personal. Bring a friend with Discova Mova instead.",
  },
  {
    q: "How do I pay?",
    a: "Message us on WhatsApp when you book and we will sort payment out with you.",
  },
];
