/** English UI strings. Every key here must exist in ar.ts too (TypeScript enforces it). */
const en = {
  meta: {
    title: "Ahmed Hassan — AI Developer",
    description:
      "Computer Science graduate from Nile University building AI-powered products end to end — from model integration and APIs to Docker and cloud deployment.",
  },
  nav: {
    home: "Home",
    about: "About",
    education: "Education",
    skills: "Skills",
    experience: "Experience",
    services: "Services",
    projects: "Projects",
    achievements: "Achievements",
    testimonials: "Testimonials",
    contact: "Contact",
    cta: "Let's Connect",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    skipToContent: "Skip to content",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    language: "Language",
    switchTo: "Switch to Arabic",
  },
  about: {
    // Hook: first part muted, second part in full contrast
    hookLead: "For me, the interesting part",
    hookTail: "starts with the problem.",
    // Two paragraphs (spacing only, no titles). Segments with hl: true are shown brighter.
    body: [
      [
        { t: "I'm Ahmed Hassan, an AI Developer. I build AI-powered web products " },
        { t: "end to end", hl: true },
        {
          t: ", covering the website your customers see, the assistant logic behind it, the APIs that connect them, and the cloud deployment that puts it in front of real users.",
        },
      ],
      [
        { t: "I specialize in " },
        { t: "websites with built-in RAG assistants", hl: true },
        {
          t: " that answer from your business information instead of guessing. What sets my work apart is helping ",
        },
        { t: "small and medium-sized service businesses", hl: true },
        {
          t: " strengthen their online presence, serve customers faster, and reduce repetitive work through tailored AI websites that make their information instantly accessible.",
        },
      ],
    ] as { t: string; hl?: boolean }[][],
    tools: ["FastAPI", "Docker", "Azure", "Next.js", "Tailwind CSS", "RAG & LLMs"],
  },
  education: {
    title: "Education & certification",
    degree: {
      type: "Degree",
      name: "Bachelor of Science in Computer Science",
      school: "Faculty of Computer Science, Nile University",
      projectLabel: "Graduation project",
      project: "KoraVision: Real-Time, Unbiased Football Insights for Coaches & Referees",
      gradeLabel: "Grade",
      grade: "A",
      gpaLabel: "GPA",
      gpa: "3.27",
      gpaMax: "/ 4.00",
      honors: "Very Good",
      gradLabel: "Graduated",
      year: "2026",
      logoAlt: "Nile University logo",
    },
    cert: {
      type: "Certificate",
      kind: "Certificate of Attendance",
      name: "Summer Training Course in Computer Science",
      issuer: "Regional Training Center for Water Resources & Irrigation (RCTWS)",
      dates: "Aug 3 – Sep 1, 2025",
      duration: "30 days",
      description:
        "Summer training in Computer Science at RCTWS, focused on data analysis and machine learning.",
      link: "View certificate",
      logoAlt: "RCTWS logo",
    },
  },
  skills: {
    title: "Skills & tools",
    inProgress: "In progress",
    open: "Open",
    close: "Close",
    count: "skills",
    categories: [
      {
        id: "frontend",
        name: "Frontend Development",
        description:
          "I build fast, responsive websites that present your business clearly and make your AI assistant easy to use.",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "Responsive Design"],
      },
      {
        id: "backend",
        name: "Backend & AI Development",
        description:
          "I build the APIs and AI logic behind the website, from RAG pipelines that answer from your data to reliable, secure endpoints that connect AI services to real products.",
        items: ["Python", "FastAPI", "REST APIs", "RAG", "LLMs", "OpenAI API", "ChromaDB", "PostgreSQL", "JSON / NDJSON"],
      },
      {
        id: "cloud",
        name: "Cloud Deployment",
        description:
          "I containerize and deploy applications to the cloud so they run reliably for real users, not just on my machine.",
        items: ["Docker", "Microsoft Azure (Container Apps)", "Modal", "Vercel"],
      },
      {
        id: "soft",
        name: "Soft Skills",
        description:
          "Sales and brand-activation work taught me to listen to customers, explain technical ideas in plain language, and deliver on what I promise.",
        items: ["Client Communication", "Reliability", "Presenting to Non-Technical Audiences", "Adaptability"],
      },
      {
        id: "learning",
        name: "Currently Learning",
        description:
          "Through the Microsoft Data Engineer track at DEPI, I'm building skills in databases, data pipelines, and Azure data services.",
        items: ["SQL & Database Management", "Data Pipelines", "Big Data Processing", "Azure Data Engineering"],
      },
    ],
  },
  experience: {
    title: "Experience & training",
    ongoing: "Ongoing",
    type: "Internship",
    inProgress: "in progress",
    labels: { challenge: "Challenge", action: "Action", result: "Result" },
    items: [
      {
        id: "depi",
        date: "Jul 2026 – Jan 2027 (expected)",
        tools: [{ name: "Python" }, { name: "SQL & Database Management", learning: true }] as { name: string; learning?: boolean }[],
        ongoing: true,
        name: "AI & Data Science Track: Microsoft Data Engineer Specialization",
        org: "Digital Egypt Pioneers Initiative (DEPI), Ministry of Communications and Information Technology (MCIT)",
        challenge:
          "My projects taught me to build AI applications, but not the data engineering behind them: databases, pipelines, and cloud data services.",
        action:
          "Joined the government-backed DEPI Microsoft Data Engineer track. I completed the Python fundamentals module (OOP, file handling, data structures) through hands-on assignments and am now working through SQL and database management.",
        result:
          "Python module completed. I'm building toward pipelines, big data processing and Azure data engineering, with a capstone project due January 2027.",
      },
      {
        id: "rctws",
        date: "Aug 3 – Sep 1, 2025 (30 days)",
        tools: [
          { name: "Python" },
          { name: "Pandas" },
          { name: "NumPy" },
          { name: "scikit-learn" },
          { name: "Matplotlib" },
          { name: "Google Colab" },
        ] as { name: string; learning?: boolean }[],
        ongoing: false,
        name: "Summer Training Course in Computer Science",
        org: "Regional Training Center for Water Resources & Irrigation (RCTWS)",
        challenge:
          "I wanted hands-on experience applying data analysis and machine learning to real-world data outside the classroom.",
        action:
          "Worked through data analysis and machine learning exercises in Python using Pandas, NumPy, scikit-learn and Matplotlib, applied to water quality, crop water use and soil moisture datasets.",
        result:
          "Completed a mini project in Google Colab that cleaned, analysed and visualized the three datasets, and earned a Certificate of Attendance.",
      },
    ],
  },
  services: {
    title: "How I can help",
    labels: { what: "What do I get?", result: "What's delivered?" },
    featured: "Most complete",
    cta: "Discuss this service",
    items: [
      {
        id: "website",
        question: "Customers search for you and find nothing?",
        name: "Business Website",
        what: "A fast, responsive website in English and Arabic, built around what your customers need to find: your services, prices, location, and how to reach you.",
        result: "A live, professional website you fully own that makes your business easy to find, understand, and contact.",
        featured: false,
      },
      {
        id: "assistant",
        question: "Your team answering the same questions all day?",
        name: "AI Customer Assistant",
        what: "An AI assistant on your website, trained on your own business information (services, prices, policies, opening hours), so it answers accurately instead of guessing.",
        result: "Customers get instant, accurate answers any time of day, and your team spends less time repeating the same replies.",
        featured: false,
      },
      {
        id: "complete",
        question: "Need an online presence with instant answers?",
        name: "Website + AI Assistant",
        what: "A complete website with a built-in AI assistant, designed and built together so the assistant feels like a natural part of your site.",
        result: "One launched, ready-to-use product that attracts customers, answers their questions instantly, and reduces repetitive work.",
        featured: true,
      },
    ],
  },
  projects: {
    title: "Selected work",
    labels: { challenge: "Challenge", action: "Action", result: "Result" },
    back: "All projects",
    open: "View details",
    otherProjects: "Other projects",
    viewProject: "View project",
    imagesLabel: "images",
    gallery: { close: "Close gallery", prev: "Previous image", next: "Next image", of: "of" },
    items: [
      {
        id: "koravision",
        badge: "Graduation Project",
        featured: true,
        name: "KoraVision",
        tagline: "Real-Time, Unbiased Football Insights for Coaches & Referees",
        description:
          "An AI-assisted football analysis platform designed with local leagues in mind. It turns footage from a single camera into officiating support and tactical insights.",
        challenge:
          "At the local league level, referees and coaches have limited access to analysis tools. Existing systems can be costly or require specialized equipment, making it difficult to provide timely insights while maintaining accuracy.",
        action:
          "We built a web platform that combines offside and foul review, tactical analysis, and expected goals (xG), with dedicated dashboards for referees and coaches.",
        result:
          "We validated an end-to-end, single-match workflow that processes video and delivers live alerts and tactical insights. It demonstrates a lower-cost approach to football analysis as an assistive system, rather than a certified VAR replacement.",
        tags: ["Python", "Computer Vision", "YOLOv8", "PyTorch", "OpenCV", "ByteTrack", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redis Streams"],
        captions: [
          "Landing page",
          "Starting a match analysis",
          "Live match intelligence & VAR replay",
          "Tactical overview",
          "System architecture",
        ],
      },
      {
        id: "nilometer",
        badge: "Case Study",
        featured: false,
        name: "Nilometer",
        tagline: "RAG-Based Academic Assistant",
        description:
          "An academic assistant for Nile University Computer Science students. It helps them find answers about registration, courses, academic plans, and university policies.",
        challenge:
          "Students needed reliable answers, but relevant information was spread across multiple sources. Questions could also arise outside working hours, when staff could not reasonably be expected to respond immediately.",
        action:
          "I built a web-based assistant that brings verified university information into one knowledge base. It combines semantic search with exact lookups for details such as prerequisites and credit hours.",
        result:
          "Nilometer lets students explore academic questions at any time, from quick policy answers to academic planning. It is deployed as a private beta, with a wider launch planned after the university data is reverified.",
        tags: ["RAG", "Python", "FastAPI", "ChromaDB", "OpenAI API", "Azure Container Apps"],
        captions: ["Welcome screen with suggested questions", "Answering a prerequisites question", "Built-in help panel"],
      },
      {
        id: "interior",
        badge: "Case Study",
        featured: false,
        name: "Interior Design Portfolio",
        tagline: "",
        description:
          "A portfolio website for an interior designer working across hospitality, corporate, and institutional spaces. It presents the client's projects and services to potential clients.",
        challenge:
          "The portfolio needed to showcase a wide range of projects while preserving the client's brand identity and reflecting their professional persona. It also had to make the work easy for visitors to explore.",
        action:
          "I built a responsive, multi-page website with project case studies, image galleries, category filters, and clear pages for services, background, and contact.",
        result:
          "The finished website gives visitors an organized way to explore the work, inspect project images, and get in touch, while presenting the client's practice as one cohesive experience.",
        tags: ["HTML", "CSS", "JavaScript", "Responsive Web Design", "UI Design"],
        captions: [
          "Home",
          "Featured projects",
          "Project gallery with category filters",
          "Moving between project pages",
          "Full-screen menu",
          "Contact call-to-action and footer",
        ],
      },
    ],
  },
  achievements: {
    title: "Milestones",
    items: [
      {
        id: "depi",
        icon: "depi",
        name: "Selected for the DEPI Microsoft Data Engineer Track",
        org: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
        date: "Jul 2026",
        description:
          "Accepted into Egypt's government-backed digital skills program, on the AI & Data Science track's Microsoft Data Engineer specialization.",
        logoAlt: "Digital Egypt Pioneers Initiative logo",
      },
      {
        id: "mostaql",
        icon: "star",
        name: "First Client · 5-Star Rating",
        org: "Mostaql",
        date: "Sep 2026",
        description:
          "Delivered my first freelance project: a 6+ slide PowerPoint deck for an online English teaching academy, rated 5/5 stars by the client.",
        logoAlt: "",
      },
    ],
  },
  testimonials: {
    title: "What clients say",
    rating: "Rated 5 out of 5",
    proof: "View profile on Mostaql",
    items: [
      {
        id: "meshal",
        quote: "Thank you so much for the great work and the outstanding collaboration.",
        name: "Meshal",
        role: "Business Owner",
        source: "Mostaql client · Sep 2026",
        tag: "5-Star Review",
        url: "https://mostaql.com/u/Meshal1986",
      },
    ],
  },
  contact: {
    title: "Let's build something that works.",
    intro: "Tell me about your business and what you need. I usually reply within 24 hours.",
    direct: "Reach me directly",
    labels: { email: "Email", phone: "Phone", whatsapp: "WhatsApp" },
    whatsappCta: "Chat on WhatsApp",
    copy: "Copy",
    copied: "Copied",
    location: "Based in Egypt · Working with clients remotely",
    form: {
      title: "Send a message",
      name: "Name",
      namePh: "Your name",
      email: "Email",
      emailPh: "you@company.com",
      service: "Desired service",
      servicePh: "Choose a service",
      other: "Something else",
      otherPh: "Tell me what you need",
      brief: "Project brief",
      briefPh: "A few lines about your business and what you'd like to build",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks! Your message is on its way. I'll get back to you soon.",
      error: "Sorry, the message couldn't be sent. Please email me or message me on WhatsApp.",
      required: "Please fill in this field.",
      invalidEmail: "Please enter a valid email address.",
    },
  },
  footer: {
    role: "AI Developer",
    contactTitle: "Get in touch",
    location: "Egypt · Available remotely",
    socialTitle: "Find me on",
    aboutTitle: "About",
    about:
      "AI Developer building websites with smart assistants for service businesses, end to end from idea to deployment. Based in Egypt, working with clients worldwide.",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    logoLabel: "Ahmed Hassan, back to top",
  },
  placeholder: {
    comingSoon: "This section is coming next.",
  },
  hero: {
    greeting: "Hello, I'm",
    firstName: "Ahmed",
    lastName: "Hassan",
    role: "AI Developer",
    // {highlight} is rendered in the primary text colour for emphasis
    uspBefore: "I help service businesses turn their websites into ",
    uspHighlight: "smart customer assistants",
    uspAfter:
      " that attract customers, answer their questions instantly, and save their team’s time.",
    ctaWork: "View My Work",
    ctaCv: "Download CV",
    photoAlt: "Portrait of Ahmed Hassan",
    // Max 3 — shown as floating chips around the portrait
    skills: ["RAG & LLM Systems", "FastAPI & REST APIs", "Cloud Deployment"],
    scroll: "Scroll",
  },
};

export default en;
export type Dictionary = typeof en;
