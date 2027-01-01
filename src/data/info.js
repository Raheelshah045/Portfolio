export const INFO = {
  name: "Raheel Jamal",
  roles: [
    "Software Developer",
    "Automation Engineer",
    "AI Integration",
    "Educator"
  ],
  tagline: "Software Development • Intelligent Automation • AI Integration",
  summary: "I build practical software products, intelligent automation workflows, and AI-powered solutions while pursuing a BS in Computer Science.",
  bio: "I build practical software products, workflow automation, and AI-powered solutions. Alongside my BS in Computer Science at SZABIST, I work in ADC Operations at UBL, bringing an operational perspective to technology and problem-solving.",
  email: "syedraheelshah0318@gmail.com",
  phone: "+923110338480",
  location: "Karachi, Pakistan",
  availability: "Available for Software Engineering & AI Integration Projects",
  status: "Online // Building & Optimizing Systems",
  links: {
    github: "https://github.com/Raheelshah045",
    linkedin: "https://www.linkedin.com/in/Raheel-Jamal-dev/",
    whatsapp: "https://wa.me/923110338480",
    facebook: "https://web.facebook.com/raheel.shah.92123015/",
    instagram: "https://www.instagram.com/raheel_shah315/"
  }
};

export const EXP = [
  {
    title: "ADC Operations Officer",
    company: "United Bank Limited (UBL)",
    date: "Jul 2026 - Present",
    icon: "🏦",
    logo: "/logos/ubl.jpg",
    location: "Karachi, Sindh, Pakistan",
    type: "Industry Role",
    desc: [
      "Support day-to-day Alternate Delivery Channels (ADC) and card operations within a banking environment.",
      "Contribute to User Acceptance Testing (UAT), Change Requests (CR), and Business Requirements Documentation (BRD) for system enhancements.",
      "Monitor operational workflows, help resolve transaction-related issues, and coordinate with relevant teams."
    ],
    skills: ["ADC Operations", "Card Operations", "UAT", "Change Requests", "BRD"]
  },
  {
    title: "Online Quran Teacher",
    company: "Hassaan Online Academy",
    date: "Nov 2025 - Jul 2026",
    icon: "📚",
    logo: "/logos/hassaan-academy.png",
    location: "Online",
    type: "Educational Leadership",
    desc: [
      "Teaching Quran (Nazira, Tajweed, Hifz) and Islamic Studies online.",
      "Conducting structured and interactive sessions for students with different learning levels."
    ]
  },
  {
    title: "SEO Specialist",
    company: "Freelance Projects",
    date: "2023 - Present",
    icon: "📈",
    logo: "/logos/seo.png",
    location: "Remote",
    type: "Digital Growth",
    desc: [
      "Executed keyword research and on-page and technical SEO to improve search visibility.",
      "Optimized website structure, content, and performance.",
      "Managed competitor analysis and off-page SEO activities to strengthen organic visibility."
    ],
    skills: ["SEO", "Keyword Research", "Technical SEO", "Content Optimization"]
  },
  {
    title: "Tutor",
    company: "QTV Tutor",
    date: "May 2025 - Oct 2025",
    icon: "🎓",
    logo: "/logos/qtv-tutor.png",
    location: "Online",
    type: "Educational Leadership",
    desc: [
      "Teaching Quran (Nazira, Tajweed, Hifz) and Islamic Studies online.",
      "Conducting interactive sessions for international and local students."
    ]
  },
  {
    title: "Online Quran Teacher",
    company: "Hassaan Online Academy",
    date: "Sep 2024 - May 2025",
    icon: "📖",
    logo: "/logos/hassaan-academy.png",
    location: "Online",
    type: "Educational Leadership",
    desc: [
      "Taught Quran from foundational to advanced levels, including Nazira, Tajweed, and Hifz.",
      "Delivered online Islamic Studies lessons through structured and engaging sessions."
    ]
  },
  {
    title: "Teacher",
    company: "Private Home Tuition",
    date: "Jan 2020 - May 2026",
    icon: "🏠",
    logo: "/logos/home-tuition.png",
    location: "Karachi, Pakistan",
    type: "Independent Instruction",
    desc: [
      "Taught Quran (Nazira, Tajweed, Hifz) to students at different learning levels.",
      "Provided Islamic guidance and personalized support according to students' learning needs."
    ]
  },
  {
    title: "Graphic Designer",
    company: "Freelance Projects (Part-time)",
    date: "Part-time",
    icon: "🎨",
    logo: "/logos/design.png",
    location: "Remote",
    type: "Creative Design",
    desc: [
      "Designed virtual backgrounds, logos, marketing materials, and business cards, and performed photo editing.",
      "Continued taking on varied design projects after completing formal graphic design education."
    ],
    skills: ["Graphic Design", "Branding", "Photo Editing", "Marketing Materials"]
  }
];

export const PROJ = [
  {
    id: "taskly",
    title: "Taskly — Smart Task Planner",
    subtitle: "PWA Task Management with Priority Filtering",
    desc: "A task-planning Progressive Web App built with React, TypeScript, Vite, and Supabase. Organizes work through Inbox, Today, Upcoming, and Completed views, with task priorities, due dates, search, and a responsive app experience.",
    img: "/taskly-project.webp",
    alt: "Taskly task planner application showcase",
    tags: ["React", "TypeScript", "Vite", "Supabase", "PWA"],
    category: "Software",
    link: "https://taskly-261.pages.dev/",
    github: "https://github.com/Raheelshah045/Taskly",
    problem: "Balancing academic studies and high-volume daily banking responsibilities requires a reliable, lightweight task management workflow without cognitive clutter.",
    solution: "Engineered a rapid-load Progressive Web App featuring offline syncing via Supabase, date grouping, priority flags, and instant keyboard search.",
    architecture: "React 18 • TypeScript • Vite • Supabase PostgreSQL Auth & Realtime • Service Worker PWA",
    highlights: [
      "Full offline support and PWA installable manifest",
      "Dynamic view filtering (Today, Upcoming, Completed)",
      "Instant debounced search and priority color tags",
      "Deployed on Cloudflare Pages"
    ]
  },
  {
    id: "architecture-designer",
    title: "System Architecture Designer",
    subtitle: "Interactive Logic Simulation & 3D Topology Canvas",
    desc: "An interactive system architecture design and logic-simulation workspace. Create, place, connect, and configure components, explore layered architecture in 3D, simulate event flows and failures, and export editable projects.",
    img: "/system-architecture-designer.webp",
    alt: "System Architecture Designer interactive architecture canvas",
    tags: ["JavaScript", "React", "Vite", "Simulation", "3D"],
    category: "Design Engineering",
    link: "https://systemflows.vercel.app/",
    github: null,
    problem: "Visualizing complex distributed systems, failure points, and data flows statically is difficult to communicate and verify prior to implementation.",
    solution: "Built an interactive node canvas that renders dynamic system dependencies, packet telemetry animations, layered 3D perspectives, and failure mode simulations.",
    architecture: "React • Canvas API & Three.js 3D Layering • Event Dispatch Simulation Engine • JSON Schema Export",
    highlights: [
      "Interactive node placement and bidirectional bus connections",
      "Layered 3D isometric perspective toggle",
      "Packet flow and bottleneck failure simulation",
      "Zero-dependency import/export project format"
    ]
  },
  {
    id: "banking-dashboard",
    title: "Banking Operations Dashboard",
    subtitle: "Operational Visibility & Card Processing Surveillance",
    desc: "A confidential banking operations dashboard concept focused on operational visibility, structured reporting, and workflow monitoring. Project details and source code are confidential and cannot be publicly shared.",
    img: "/banking-operations-dashboard.webp",
    alt: "Illustrative banking operations dashboard interface with anonymized sample data",
    tags: ["Dashboard", "Operations", "Data Visualization", "Confidential"],
    category: "AI & Automation",
    link: null,
    github: null,
    confidential: true,
    problem: "High-volume banking operations require unified visibility across transaction routing rails, settlement anomalies, and card gateway latencies.",
    solution: "Architected a synthetic, anonymized surveillance console visualizing synthetic card transaction rates, settlement statuses, and SLA operational thresholds.",
    architecture: "Synthetic Operational Mockup • Data Visualization • Strict Confidentiality Boundary",
    highlights: [
      "Anonymized synthetic telemetry and mock settlement pipelines",
      "SLA threshold alerting and uptime monitoring visualization",
      "Zero customer or financial institution proprietary data exposed",
      "Strict confidentiality boundary: code and real banking assets withheld"
    ]
  },
  {
    id: "finflow",
    title: "FinFlow (Balancify ERP)",
    subtitle: "Multi-Tenant Enterprise Resource Planning for SMEs",
    desc: "A comprehensive multi-tenant Enterprise Resource Planning platform for SMEs, featuring financial accounting, inventory management, stakeholder tracking, and real-time executive dashboards.",
    img: "/finflow-erp-finance-dashboard.webp",
    alt: "FinFlow Balance ERP software dashboard featuring account summaries and net yield calculations",
    tags: ["React", "Express", "MongoDB", "Full Stack"],
    category: "Software",
    link: "https://finflow-3-xpyy.onrender.com/",
    github: "https://github.com/Raheelshah045/FinFlow",
    problem: "Small and medium enterprises struggle with fragmented accounting, manual inventory ledgers, and delayed financial reporting across disparate tools.",
    solution: "Engineered an integrated ERP system with real-time financial tracking, multi-tenant data isolation, inventory valuation, stakeholder credit tracking, and executive analytics dashboards.",
    architecture: "React • Express.js • Node.js • MongoDB Multi-Tenant Cluster • JWT Role-Based Access Control",
    highlights: [
      "Real-time ledger balancing and balance sheet auto-generation",
      "Multi-tenant database schema ensuring complete data isolation",
      "Automated PDF invoice generation and transaction receipts",
      "Live analytics tracking accounts receivable and revenue yields"
    ]
  },
  {
    id: "jarvis",
    title: "JARVIS AI Voice Assistant",
    subtitle: "Voice-Driven Desktop Automation Engine",
    desc: "A Python-based AI voice assistant exploring speech recognition, natural language processing, and desktop automation.",
    img: "/jarvis-ai-voice-assistant_enhanced.webp",
    alt: "JARVIS AI Voice Assistant interface",
    tags: ["Python", "AI", "NLP", "Speech Recognition"],
    category: "AI & Automation",
    link: "https://github.com/Raheelshah045/Jarvis",
    github: "https://github.com/Raheelshah045/Jarvis",
    problem: "Repetitive desktop tasks like application launching, system volume adjustments, and web lookups cause workflow friction during active programming sessions.",
    solution: "Developed an asynchronous voice command loop with offline speech recognition, natural language intent mapping, and OS automation scripts.",
    architecture: "Python 3 • SpeechRecognition Engine • pyttsx3 Audio Synthesizer • Wikipedia & OS Command Bridge",
    highlights: [
      "Offline and online intent parsing with customized wake-word detection",
      "Automated system-level controls: audio levels, media, window management",
      "Modular command handler architecture allowing custom skill extensions",
      "Modular voice intent processing and command handling"
    ]
  },
  {
    id: "attendance",
    title: "Attendance Management System",
    subtitle: "Role-Based Academic Roster & Tracking Portal",
    desc: "A full-stack attendance tracking solution featuring an admin dashboard, student management, and reporting tools.",
    img: "/attendance-management-system-dashboard_enhanced.webp",
    alt: "Attendance Management System dashboard",
    tags: ["Node.js", "Express", "Full Stack"],
    category: "Client Applications",
    link: "https://www.linkedin.com/posts/hafiz-raheel-shah_fullstackdevelopment-nodejs-webdevelopment-activity-7421260706097954816-8v1_",
    github: "https://github.com/Raheelshah045/Attendance-management-system",
    problem: "Manual classroom attendance tracking on paper registers results in lost records, time consumption, and delayed reporting to educational administration.",
    solution: "Built a centralized web portal with administrative role access, multi-class roster tracking, date filters, and exportable attendance summaries.",
    architecture: "Node.js • Express • EJS / Vanilla JS Client • MongoDB Schema Models",
    highlights: [
      "Role-based access permissions for instructors and administrators",
      "Instant batch attendance marking with status toggles",
      "Automatic percentage attendance reporting per student",
      "Secure credential authentication and session integrity"
    ]
  },
  {
    id: "almaas",
    title: "Almaas Online Quran Academy",
    subtitle: "Educational Institution Portal & Course Hub",
    desc: "A web platform for Quranic education, featuring online learning resources and a student-focused interface.",
    img: "/almaas-online-quran-academy-portal_enhanced.webp",
    alt: "Almaas Online Quran Academy web portal",
    tags: ["Full Stack", "Web Development"],
    category: "Client Applications",
    link: "https://almaasonlinequranacademy.online/",
    github: "https://github.com/Raheelshah045/Academy-Website",
    problem: "International online education requires a transparent, trustworthy web presence showcasing course outlines, tutor credentials, and flexible schedule booking.",
    solution: "Designed and launched a multi-page responsive academy platform with WhatsApp consultation integration, course catalogs, and student testimonials.",
    architecture: "HTML5 Semantic Structure • CSS Grid System • Vanilla JavaScript • WhatsApp Gateway",
    highlights: [
      "Full mobile responsiveness across all devices and screen sizes",
      "Direct integration with WhatsApp consultation and enrollment pipelines",
      "Optimized web asset loading for international visitors across high-latency connections",
      "Live production deployment serving active student cohorts"
    ]
  },
  {
    id: "woodart",
    title: "Ahmed Wood Art",
    subtitle: "Custom Craftsmanship & Bespoke Furniture Showcase",
    desc: "A premium woodwork and bespoke furniture brand website showcasing custom furniture and interior design services.",
    img: "/woodart-custom-furniture-website.webp",
    alt: "Ahmed Wood Art website showcase",
    tags: ["Next.js", "Web Design", "Frontend"],
    category: "Design Engineering",
    link: "https://ahmed-woodart.vercel.app/",
    github: "https://github.com/Raheelshah045/wood_website",
    problem: "High-end bespoke artisanal woodworking requires a digital gallery that conveys tactile craftsmanship, material quality, and custom inquiry workflows.",
    solution: "Created an image-first visual experience using Next.js with optimized responsive galleries, custom quotation forms, and smooth layout transitions.",
    architecture: "Next.js • React • CSS Modules • Vercel Edge Network",
    highlights: [
      "Next.js image optimization delivering crisp visual assets with minimal bandwidth",
      "Responsive bespoke product showroom with category filters",
      "Custom commission request workflow with inquiry capture",
      "Deployed to Vercel with a responsive, image-led product showcase"
    ]
  }
];

export const SKILLS = [
  { cat: "Banking & Operations", icon: "Briefcase", items: ["ADC Operations", "Card Operations", "UAT", "Change Requests", "BRD"] },
  { cat: "Software & Web Dev", icon: "Code", items: ["Java", "JavaScript", "React", "TypeScript", "HTML5", "CSS3", "GitHub"] },
  { cat: "Automation & AI", icon: "Cpu", items: ["Python", "Playwright", "Workflow Automation", "AI Integration"] },
  { cat: "Teaching", icon: "BookOpen", items: ["Academic Tutoring", "Quranic Studies", "Tajweed", "Hifz"] },
  { cat: "Design", icon: "Palette", items: ["Photoshop", "Illustrator", "Graphic Design"] },
  { cat: "Marketing", icon: "TrendingUp", items: ["SEO", "Keyword Research", "Technical SEO"] },
  { cat: "Video", icon: "Star", items: ["Premiere Pro", "Filmora", "Video Editing"] }
];

export const SKILL_GROUPS = [
  {
    id: "software",
    category: "Software & Web Engineering",
    icon: "Code",
    summary: "Frontend and backend technologies used to build and improve practical web applications.",
    skills: [
      { name: "JavaScript & TypeScript", level: "Applied", desc: "Used in interactive web applications, typed components, asynchronous logic, and browser-side functionality." },
      { name: "React & Vite", level: "Applied", desc: "Used to build component-based interfaces, manage UI state, and develop responsive web applications." },
      { name: "Node.js & Express", level: "Applied", desc: "Used for server-side application logic, routing, API endpoints, and backend integration." },
      { name: "HTML5 & CSS3", level: "Applied", desc: "Semantic page structure, responsive layouts, styling systems, and accessible interface patterns." },
      { name: "Java Programming", level: "Academic", desc: "Object-oriented programming, core language concepts, data structures, and algorithmic problem-solving." }
    ]
  },
  {
    id: "automation",
    category: "Automation & AI Workflows",
    icon: "Cpu",
    summary: "Practical scripting, browser automation, and AI-enabled workflows explored through development projects.",
    skills: [
      { name: "Python Scripting", level: "Applied", desc: "Used for scripting, file handling, workflow experiments, and the JARVIS voice-assistant project." },
      { name: "Workflow Automation", level: "Applied", desc: "Breaking repeatable tasks into structured steps and exploring ways to reduce manual handling." },
      { name: "Playwright", level: "Working Knowledge", desc: "Browser automation and repeatable interaction flows for testing and operational tasks." },
      { name: "AI Integration", level: "Applied", desc: "Exploring speech recognition, natural-language workflows, and API-based AI capabilities in software projects." }
    ]
  },
  {
    id: "fintech",
    category: "Banking & Operations",
    icon: "Briefcase",
    summary: "Banking operations knowledge that informs practical thinking about transaction workflows, controls, and system changes.",
    skills: [
      { name: "ADC Operations", level: "Role Experience", desc: "Current operational experience supporting Alternate Delivery Channels at UBL." },
      { name: "Card Operations", level: "Role Experience", desc: "Exposure to card operations and transaction-related operational workflows." },
      { name: "UAT & Change Requests", level: "Role Experience", desc: "Contributing to User Acceptance Testing, change requests, and business requirements documentation." },
      { name: "Operational Monitoring", level: "Role Experience", desc: "Monitoring operational workflows and coordinating with relevant teams to address issues." }
    ]
  },
  {
    id: "creative",
    category: "Design, Marketing & Media",
    icon: "Palette",
    summary: "Supporting digital products with visual design, search optimization, and multimedia content skills.",
    skills: [
      { name: "Photoshop & Illustrator", level: "Applied", desc: "Creating and editing visual assets, brand materials, and marketing graphics." },
      { name: "SEO & Keyword Strategy", level: "Applied", desc: "Keyword research, on-page improvements, technical checks, and competitor review for websites." },
      { name: "Video Editing", level: "Applied", desc: "Editing and sequencing video content using tools including Premiere Pro and Filmora." }
    ]
  }
];

export const EDU = [
  {
    deg: "BS Computer Science",
    inst: "SZABIST University",
    location: "Karachi, Pakistan",
    yr: "2025 - Ongoing",
    icon: "🎓",
    logo: "/logos/szabist.png",
    desc: "Currently pursuing a Bachelor's degree in Computer Science, focusing on software development, programming fundamentals, and modern computing technologies."
  },
  {
    deg: "Hifz-ul-Quran",
    inst: "Madrasa-tul-Madina Dar-ul-Salam",
    location: "Korangi, Karachi",
    yr: "Completed",
    icon: "📿",
    logo: "/logos/madrasa.png",
    desc: "Completed memorization of the Holy Quran with proper Tajweed and recitation techniques."
  },
  {
    deg: "FSC Pre-Medical",
    inst: "Govt. Superior Science College",
    location: "Shah Faisal, Karachi",
    yr: "Completed",
    icon: "🔬",
    logo: "/logos/gssc.png",
    desc: "Intermediate education with focus on sciences - Board of Intermediate Education Karachi (BIEK)."
  },
  {
    deg: "Matriculation (Science)",
    inst: "TCF School",
    location: "Karachi, Pakistan",
    yr: "Completed",
    icon: "📚",
    logo: "/logos/tcf.png",
    desc: "Secondary education under Board of Secondary Education Karachi (BSEK)."
  }
];

export const PILLARS = [
  {
    id: "software",
    title: "Software Products",
    subtitle: "Full-Stack Web & Applications",
    description: "Developing scalable, maintainable web applications and enterprise platforms with modern functional architectures, clean APIs, and responsive frontends.",
    icon: "Layers",
    metrics: ["React & TypeScript Architecture", "RESTful API Integration", "Supabase & Database Systems"]
  },
  {
    id: "automation",
    title: "Intelligent Automation",
    subtitle: "Python, AI & Workflow Systems",
    description: "Engineering automation pipelines, NLP voice interfaces, background bots, and scheduled task executors to eliminate manual operational overhead.",
    icon: "Cpu",
    metrics: ["Python Automated Workflows", "JARVIS Speech & NLP Core", "Scheduled Process Execution"]
  },
  {
    id: "fintech",
    title: "FinTech & Operations",
    subtitle: "Digital Banking & Transaction Systems",
    description: "Applying operational rigor from banking operations at UBL to software reliability, transaction logging, risk awareness, and compliance standards.",
    icon: "ShieldCheck",
    metrics: ["ADC & Card Operations", "UAT & Change Requests", "Security & Data Governance"]
  }
];

export const PHILOSOPHY = [
  {
    title: "Zero Fluff, Tangible Utility",
    desc: "Software is built to solve operational headaches. Whether it's an ERP dashboard or a voice bot, every line of code must deliver measurable speed, clarity, or automation."
  },
  {
    title: "Security & Operations-First",
    desc: "Drawing from banking operations at UBL, I treat transaction integrity, data privacy, and operational stability as non-negotiable fundamentals from day one."
  },
  {
    title: "Continuous Craftsmanship",
    desc: "Bridging academic computer science at SZABIST with active freelance engineering ensures modern functional practices, clean architectures, and performant web delivery."
  }
];
