// All copy and project data for the homepage. Components only render this.

export const site = {
  name: "Hussein Khamis",
  email: "khamishussein2003@gmail.com",
  whatsapp: "https://wa.me/96181396666",
  whatsappLabel: "WhatsApp · +961 81 396 666",
  github: "https://github.com/khamis9",
  githubHandle: "khamis9",
  githubLabel: "github.com/khamis9",
  linkedin: "https://www.linkedin.com/in/hussein-khamis-8a648435b",
  cv: "/Hussein_Khamis_CV.pdf",
  cvFilename: "Hussein_Khamis_CV.pdf",
};

export const nav = {
  links: [
    { href: "#about", label: "about" },
    { href: "#work", label: "work" },
    { href: "#experience", label: "experience" },
    { href: "#services", label: "services" },
    { href: "#contact", label: "contact" },
  ],
  cvLabel: "CV",
};

export const hero = {
  status: "open to freelance",
  prompt: "whoami",
  firstName: "Hussein",
  lastName: "Khamis",
  lede: "Full-stack developer from Beirut. I build web, mobile and desktop software for real businesses, from the database to the last pixel.",
  primaryCta: { href: "#work", label: "See my work" },
  secondaryCta: { href: "#contact", label: "Get in touch" },
  location: "Beirut, Lebanon · UTC+2",
  portrait: {
    src: "/hussein-portrait.webp",
    alt: "Photo of Hussein Khamis",
    width: 1584,
    height: 1318,
    filename: "~/hussein.ascii",
    hintDesktop: "hover to decode",
    hintMobile: "tap to decode",
  },
};

export const marquee = {
  label: "Tech I work with",
  items: [
    "Laravel",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "Supabase",
    "ESP32",
  ],
};

export const about = {
  n: "01",
  title: "about",
  lead: "I'm a Computer Science graduate from Haigazian University. Since 2024 I've been building software for real clients: a custom ERP for a furniture store and its factory, a POS that runs in two stores, websites and mobile apps.",
  body: "Alongside my full-time job I still take on freelance builds, because I like seeing something I made get used every day.",
  facts: [
    {
      label: "education",
      title: "BS Computer Science",
      text: "Haigazian University, 2026",
    },
    {
      label: "speaks",
      title: "Arabic, English, French",
      text: "Works with clients in Lebanon and abroad.",
    },
    {
      label: "recognition",
      title: "Sevan Startup Summit 2026",
      text: "Ma3akBand, accepted to pitch in Armenia.",
      highlight: true,
    },
  ],
};

export const work = {
  n: "02",
  title: "selected work",
  tabs: [
    { id: "all", label: "all" },
    { id: "client", label: "client work" },
    { id: "personal", label: "personal" },
    { id: "hardware", label: "hardware" },
  ],
  featured: [
    {
      id: "zawaya",
      n: "01",
      kind: "client",
      meta: "client · custom ERP",
      title: "Zawaya Home Furniture",
      highlight: "Used every day across the store and the factory.",
      description:
        "A custom ERP with many modules for a furniture store and its factory, built from the client's own paper forms.",
      bullets: [
        "Many modules in one system",
        "Built around the client's real workflow",
        "Deployed on the client's own server",
      ],
      tags: ["Laravel", "Inertia", "React"],
    },
    {
      id: "farchat",
      n: "02",
      kind: "client",
      meta: "client · desktop",
      title: "Farchat Al Ahlam POS",
      highlight: "Live in two stores.",
      description:
        "An offline point of sale for a bedding store, built for the shop counter: fast, simple and reliable without internet.",
      bullets: [
        "Works fully offline",
        "Barcode scanning and thermal receipts",
        "User roles and login",
      ],
      tags: ["Python", "SQLite", "ESC/POS"],
    },
    {
      id: "ma3ak",
      n: "03",
      kind: "hardware",
      meta: "hardware · capstone",
      title: "Ma3akBand",
      highlight: "Accepted to pitch at Sevan Startup Summit 2026.",
      description:
        "A wristband and phone app that watch over someone's health and alert a paired partner when something looks wrong.",
      bullets: [
        "ESP32 band with heart rate, stress and motion sensors",
        "Streams data over BLE twice a second",
        "University-funded capstone",
      ],
      tags: ["ESP32", "BLE", "React Native", "Supabase"],
    },
  ],
  moreLabel: "more work",
  more: [
    {
      id: "kidz",
      n: "04",
      kind: "client",
      title: "Kidz Corner",
      meta: "client · Lagos",
      description:
        "Playground and toy shop site with WhatsApp ordering and an owner admin page.",
      tags: ["Astro", "Supabase"],
    },
    {
      id: "dari",
      n: "05",
      kind: "client",
      title: "Dari",
      meta: "client · property",
      description:
        "Property management for building owners: rentals, maintenance and PDF statements.",
      tags: ["Laravel", "Livewire", "Tailwind", "MySQL"],
    },
    {
      id: "mo3amala",
      n: "06",
      kind: "personal",
      title: "Mo3amala",
      meta: "hackathon",
      href: "https://github.com/khamis9/Mo3amale",
      description:
        "AI paralegal agent for Lebanese paperwork, built at AlphaHack 2026. I built the frontend.",
      tags: ["Next.js", "Supabase"],
    },
    {
      id: "nextthursday",
      n: "07",
      kind: "personal",
      title: "NextThursday",
      meta: "personal · mobile",
      href: "https://github.com/khamis9/NextThursday",
      description:
        "Task manager with location-tagged tasks, a map, a calendar and its own API.",
      tags: ["React Native", "Express", "PostgreSQL"],
    },
    {
      id: "proxy",
      n: "08",
      kind: "personal",
      title: "Proxy Caching Server",
      meta: "personal · networking",
      href: "https://github.com/khamis9/proxy-caching-server",
      description:
        "Multithreaded HTTP proxy on raw Python sockets, with caching and HTTPS tunneling.",
      tags: ["Python", "Sockets"],
    },
  ],
};

export const experience = {
  n: "03",
  title: "experience",
  // Items flagged `extra` are hidden on phones until "show 2 more" is pressed.
  items: [
    {
      date: "Oct 2026 - now",
      current: true,
      title: "Presales Engineer · ProIT",
      text: "HPE server and storage configurations for tenders, client pitches on Nutanix, OpenNebula and TrueNAS.",
    },
    {
      date: "May - Oct 2026",
      title: "Oracle APEX Developer Intern · Do360",
      text: "Built APEX apps and the print report layout the company plans to use as its standard template.",
    },
    {
      date: "2024 - now",
      title: "Freelance Software Developer",
      text: "Web, mobile and desktop systems for clients in Lebanon and Nigeria.",
    },
    {
      date: "Jun - Aug 2025",
      extra: true,
      title: "Full-Stack Engineer Intern · SE Factory",
      text: "8-week bootcamp building full-stack apps with Laravel, Docker and AWS in agile teams.",
    },
    {
      date: "2024 - 2026",
      extra: true,
      title: "Coding & Robotics Tutor · Coducators, Kalimat",
      text: "Taught programming and robotics, and ran student projects and a summer camp.",
    },
  ],
  showMore: "show 2 more",
  showLess: "show less",
};

export const services = {
  n: "04",
  title: "what I do",
  items: [
    {
      n: "01",
      title: "Full-stack web apps",
      text: "End-to-end builds: data model, backend, and a frontend that feels obvious to use.",
    },
    {
      n: "02",
      title: "APIs & backend systems",
      text: "REST/JSON APIs, auth, and integrations designed to hold up under real traffic.",
    },
    {
      n: "03",
      title: "Database design",
      text: "Schemas and queries that stay fast and sane as the data grows.",
    },
  ],
  processTitle: "how I work",
  process: [
    {
      n: "01",
      title: "Discovery call",
      text: "We talk through what you need, walk through the rough edges, and figure out if it's a fit. No charge, no pressure.",
    },
    {
      n: "02",
      title: "Design & build",
      text: "I scope it, share progress as I go, and flag anything that changes the plan early rather than at the end.",
    },
    {
      n: "03",
      title: "Launch & handoff",
      text: "Shipped, documented, and handed off cleanly. Available for questions after launch.",
    },
  ],
  principlesTitle: "how I build",
  principles: [
    {
      title: "Security",
      text: "Auth, input handling, and secrets are treated as first-class, not an afterthought.",
    },
    {
      title: "Performance",
      text: "Pages load fast and queries stay efficient as data grows, not just in the demo.",
    },
    {
      title: "Code quality",
      text: "Code that the next person, often future me, can read and change without fear.",
    },
    {
      title: "Communication",
      text: "Clear updates on progress and blockers, so there are no surprises at launch.",
    },
  ],
};

export const github = {
  n: "05",
  title: "github",
  summary: "contributions in the last year",
  unit: "contributions",
  weeks: 53,
  days: 7,
  note: "Pulled live from GitHub.",
  legendLess: "less",
  legendMore: "more",
};

export const stack = {
  n: "06",
  title: "stack",
  groups: [
    {
      label: "languages",
      items: "TypeScript, JavaScript, PHP, Python, SQL, Java, C++, C#",
    },
    {
      label: "web & mobile",
      items:
        "React, Next.js, Laravel, Inertia, Node.js, Express, Astro, Tailwind, React Native",
    },
    {
      label: "data",
      items: "PostgreSQL, SQLite, MongoDB, Prisma, Supabase, Oracle APEX",
    },
    {
      label: "infra",
      items: "Nutanix, HPE OCA, Linux, KVM, Docker, AWS EC2, Vercel",
    },
    {
      label: "hardware",
      items: "ESP32, Arduino, BLE, thermal printers, barcode scanners",
    },
  ],
};

export const reviews = {
  n: "07",
  title: "what clients say",
  // At least this many reviews must exist for the list to render.
  minToShow: 2,
  cta: {
    title: "Worked with me?",
    text: "Leave a short review about the project we did together.",
    label: "Write a review",
  },
  form: {
    name: "name",
    role: "role / company (optional)",
    rating: "rating",
    message: "your review",
    submit: "Submit review",
    sending: "Sending…",
    cancel: "Cancel",
    success: "Thanks, your review is live.",
  },
};

export const faq = {
  n: "08",
  title: "common questions",
  items: [
    {
      q: "What's your typical timeline?",
      a: "Depends on scope. A focused feature can be days, a full build is usually weeks. I'll give a real estimate after the discovery call.",
    },
    {
      q: "What do you charge?",
      a: "Projects start around $200 to $300 as a base, then the final number depends on scope, timeline, and complexity. I'll give you a clear quote after the discovery call, no surprise costs.",
    },
    {
      q: "Do you work with clients outside Lebanon?",
      a: "Yes, I work remotely with clients anywhere, async-friendly with regular check-ins.",
    },
    {
      q: "What's your tech stack?",
      a: "It depends on the project. I lean on JavaScript and TypeScript most, React and Node especially, but I've also shipped things in PHP and Laravel, Python, and native mobile with React Native. I'd rather use the right tool for what you're building than force everything through one stack.",
    },
    {
      q: "How do we get started?",
      a: "Reach out through the form below or email me directly, and I'll follow up to set up a quick call.",
    },
  ],
};

export const contact = {
  n: "09",
  title: "contact",
  headline: ["Have something", "to build"],
  text: "Tell me what you need and I'll follow up to set up a quick call.",
  fields: {
    name: "name",
    email: "email",
    message: "what are you building?",
  },
  submit: "Send message",
  sending: "Sending…",
  success: "Thanks, I'll get back to you soon.",
};

export const footer = {
  copyright: "© 2026 Hussein Khamis",
  note: "built with Next.js · press Ctrl K anywhere",
};

export const palette = {
  label: "Command menu",
  placeholder: "type a command or search…",
  noResults: "no results",
  close: "esc",
  navigateLabel: "navigate",
  actionsLabel: "actions",
  navigate: [
    { href: "#about", label: "About", hint: "01" },
    { href: "#work", label: "Selected work", hint: "02" },
    { href: "#experience", label: "Experience", hint: "03" },
    { href: "#services", label: "Services", hint: "04" },
    { href: "#faq", label: "FAQ", hint: "08" },
    { href: "#contact", label: "Contact", hint: "09" },
  ],
  actions: [
    { href: "/Hussein_Khamis_CV.pdf", label: "Download CV", icon: "file", download: "Hussein_Khamis_CV.pdf" },
    { href: "mailto:khamishussein2003@gmail.com", label: "Email me", icon: "mail" },
    { href: "https://github.com/khamis9", label: "Open GitHub", icon: "github" },
  ],
};

export const workPage = {
  back: "all work",
  linkLabel: "View project",
  ctaTitle: "Have something similar to build?",
  ctaLabel: "Get in touch",
};
