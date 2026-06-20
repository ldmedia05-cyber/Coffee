// ============================================================
//  SITE CONTENT  —  edit all text, links, and images here
// ============================================================
// This is the single place to change the words, links, address,
// hours, social links, and images across the whole site.
// You do NOT need to touch any component code.
//
// Images live in /public/images. To swap one, drop a new file
// in that folder and update the path here.
// ------------------------------------------------------------

// ---- Brand / global ----
export const brand = {
  // The two-tone wordmark in the navbar: "Brew.Bloom"
  nameStart: "Brew",
  nameEnd: "Bloom",
  fullName: "Brew & Bloom",
};

// ---- Navbar ----
export const navLinks = [
  { label: "Craft", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Visit", href: "#visit" },
  { label: "Stories", href: "#testimonials" },
];

export const orderCta = {
  label: "Order Online",
  href: "#newsletter",
};

// ---- Hero (top of page) ----
export const hero = {
  label: "Specialty Coffee, Est. 2018",
  // The headline is split into two lines; the second line is italic/accent.
  titleLine1: ["Slow", "coffee."],
  titleLine2: ["Quietly", "perfect."],
  paragraph:
    "A neighborhood roastery pulling shots from single-origin beans we source, roast, and brew with intention. No noise. Just craft.",
  primaryCta: { label: "View the menu", href: "#menu" },
  secondaryCta: { label: "Find the shop", href: "#visit" },
  image: "/images/hero-espresso.jpg",
  imageAlt: "Barista pouring espresso into a porcelain cup",
  imageCaption: "Signature Espresso",
  imageBadge: "est. ’18",
};

// ---- Marquee (scrolling words band) ----
export const marqueeItems = [
  "Single Origin",
  "Slow Roasted",
  "Hand Poured",
  "Locally Sourced",
  "Est. 2018",
  "Direct Trade",
];

// ---- Story (the scrolling chapters) ----
export const storyChapters = [
  {
    label: "Our Story",
    title: "From bean to bloom.",
    body: "We started in a 200-sq-ft corner shop with one machine and a stubborn belief that coffee should be slow, considered, and quietly perfect. Eight years on, that hasn’t changed.",
    img: "/images/story-origin.jpg",
  },
  {
    label: "The Roast",
    title: "Light hands, dark roast.",
    body: "Every batch is roasted in-house on a 12kg Probat. We profile each origin individually — never chasing a house style, always chasing the bean.",
    img: "/images/story-roast.jpg",
  },
  {
    label: "The Pour",
    title: "Twenty seconds of focus.",
    body: "Our baristas train for six months before they pull a shot for you. Because the difference between good and great is measured in milliseconds.",
    img: "/images/story-pour.jpg",
  },
];

// ---- Stats band (animated counters) ----
// value = the number it counts up to, suffix = text after it.
export const stats = [
  { value: 8, suffix: "+", label: "Years roasting" },
  { value: 14, suffix: "", label: "Single origins" },
  { value: 312, suffix: "k", label: "Cups poured" },
];

// ---- Menu section header ----
export const menuIntro = {
  label: "Menu",
  titleStart: "Signature",
  titleAccent: "pours.",
  description:
    "A short, rotating menu. Each drink built around a single bean, served the way it deserves.",
};

// ---- Visit section ----
export const visit = {
  label: "Visit",
  titleStart: "Come",
  titleAccent: "slow down.",
  // Address lines render on separate rows.
  addressLines: ["218 Maple Avenue", "Portland, OR 97204"],
  hours: [
    { days: "Mon — Fri", time: "7a — 5p" },
    { days: "Sat — Sun", time: "8a — 4p" },
  ],
  directionsLabel: "Get directions",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=218+Maple+Avenue+Portland+OR+97204",
  interiorImage: "/images/visit-interior.jpg",
  interiorImageAlt: "Interior of Brew & Bloom coffee shop",
  mapEmbedUrl: "https://www.google.com/maps?q=Portland%20Oregon&output=embed&z=13",
};

// ---- Testimonials ----
export const testimonials = [
  {
    quote: "The best cortado on the West Coast. I’d cross town for it.",
    author: "Mara K. — Portland Monthly",
  },
  {
    quote: "Quiet, intentional, and absurdly good. My new ritual.",
    author: "Daniel R. — Regular since ’21",
  },
  {
    quote: "They treat coffee the way a good kitchen treats produce.",
    author: "Sasha L. — Eater PDX",
  },
];

// ---- Newsletter / CTA ----
export const newsletter = {
  label: "Stay close",
  titleLine1: "First sip on us.",
  titleLine2: "10% off your first order.",
  placeholder: "your@email.com",
  buttonLabel: "Subscribe",
  successMessage: "Welcome to the table. ✦",
  errorMessage: "Something went wrong. Please try again.",
};

// ---- Footer ----
export const footer = {
  brandName: "Brew & Bloom",
  blurb:
    "A small roastery and coffee bar in Portland, Oregon. Slow coffee since 2018.",
  addressLines: ["218 Maple Avenue", "Portland, OR 97204", "hello@brewandbloom.co"],
  socials: [
    { label: "Instagram", icon: "instagram", href: "https://instagram.com" },
    { label: "Twitter", icon: "twitter", href: "https://twitter.com" },
  ],
  wordmark: "BREW & BLOOM",
  copyright: "© 2026 Brew & Bloom. All rights reserved.",
  builtBy: "Built with care",
};
