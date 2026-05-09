/* ============================================================
   PORTFOLIO CONFIGURATION FILE
   ------------------------------------------------------------
   This is the ONLY file you need to edit to personalize your
   portfolio. Just change the values below — names, paths,
   links, projects, etc. — and everything updates automatically.
   ============================================================ */

const CONFIG = {

  /* ---------- 1. PERSONAL INFO ---------- */
  personal: {
    name: "Ujwal N",
    firstName: "Ujwal",
    lastName: "N",

    // Roles cycle through the typewriter on the hero
    titles: [
      "Full-Stack Developer",
      "AI / ML Enthusiast",
      "Problem Solver",
      "Tech Innovator"
    ],

    tagline: "Crafting digital experiences with code, creativity, and a little bit of magic.",

    // ------- IMPORTANT -------
    // Put your photo in: assets/images/  and update the file name below.
    // Example: assets/images/profile.jpg
    photo: "assets/images/profile.jpg",

    // Put your resume PDF in: assets/resume/  and update the file name below.
    // Example: assets/resume/Ujwal_N_Resume.pdf
    resume: "assets/resume/resume.pdf",

    // About section
    about: {
      bio: "Hi! I'm a passionate developer who loves turning complex problems into elegant, scalable solutions. With a strong foundation in software engineering and a keen eye for design, I build products that not only work flawlessly but also feel delightful to use.",
      bio2: "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sketching out the next big idea on a whiteboard.",
      location: "Bengaluru, India",
      email: "your.email@example.com",
      phone: "+91 00000 00000",
      availability: "Open to opportunities",
      languages: ["English", "Hindi", "Kannada"]
    },

    // Quick stats shown on the About section
    stats: [
      { value: "3+",  label: "Years of Experience" },
      { value: "25+", label: "Projects Completed" },
      { value: "15+", label: "Happy Clients" },
      { value: "10+", label: "Technologies Mastered" }
    ]
  },

  /* ---------- 2. SOCIAL LINKS ---------- */
  socials: [
    { name: "GitHub",   icon: "github",   url: "https://github.com/yourusername" },
    { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { name: "Twitter",  icon: "twitter",  url: "https://twitter.com/yourusername" },
    { name: "Email",    icon: "email",    url: "mailto:your.email@example.com" },
    { name: "Instagram",icon: "instagram",url: "https://instagram.com/yourusername" }
  ],

  /* ---------- 3. SKILLS ---------- */
  skills: {
    categories: [
      {
        title: "Frontend",
        icon: "code",
        items: [
          { name: "HTML5 / CSS3", level: 95 },
          { name: "JavaScript / TypeScript", level: 90 },
          { name: "React / Next.js", level: 88 },
          { name: "Tailwind CSS", level: 85 }
        ]
      },
      {
        title: "Backend",
        icon: "server",
        items: [
          { name: "Node.js / Express", level: 88 },
          { name: "Python / Django", level: 85 },
          { name: "Java / Spring Boot", level: 80 },
          { name: "REST & GraphQL APIs", level: 87 }
        ]
      },
      {
        title: "Database & Cloud",
        icon: "database",
        items: [
          { name: "MongoDB / PostgreSQL", level: 85 },
          { name: "AWS / Azure", level: 80 },
          { name: "Docker / Kubernetes", level: 75 },
          { name: "CI / CD Pipelines", level: 78 }
        ]
      },
      {
        title: "Tools & Other",
        icon: "tools",
        items: [
          { name: "Git / GitHub", level: 92 },
          { name: "Figma / UI-UX", level: 80 },
          { name: "Linux / Shell", level: 85 },
          { name: "Agile / Scrum", level: 88 }
        ]
      }
    ]
  },

  /* ---------- 4. EXPERIENCE ---------- */
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Amdocs",
      duration: "2024 — Present",
      location: "Bengaluru, India",
      description: "Leading development of large-scale telecom platforms, designing microservices architecture, and mentoring junior engineers.",
      tech: ["Java", "Spring Boot", "AWS", "Microservices", "Kafka"]
    },
    {
      role: "Software Engineer",
      company: "Tech Innovators Pvt Ltd",
      duration: "2022 — 2024",
      location: "Bengaluru, India",
      description: "Built end-to-end web applications, optimized database queries reducing load time by 60%, and delivered 10+ features to production.",
      tech: ["React", "Node.js", "MongoDB", "Docker"]
    },
    {
      role: "Junior Developer",
      company: "StartUp Co.",
      duration: "2021 — 2022",
      location: "Remote",
      description: "Developed and maintained client-facing web apps, collaborated with cross-functional teams in an Agile setup.",
      tech: ["JavaScript", "Python", "PostgreSQL", "Git"]
    }
  ],

  /* ---------- 5. PROJECTS ---------- */
  // For each project, drop an image into assets/projects/ and reference it below.
  // If you don't have an image yet, leave the path — a placeholder will be shown.
  projects: [
    {
      title: "AI-Powered Chatbot Platform",
      description: "Built an intelligent chatbot framework using LLMs that handles 10K+ daily conversations with 95% accuracy.",
      image: "assets/projects/project1.jpg",
      tech: ["Python", "FastAPI", "OpenAI", "React", "Redis"],
      liveUrl: "#",
      codeUrl: "#",
      featured: true
    },
    {
      title: "E-Commerce Dashboard",
      description: "Real-time analytics dashboard for tracking sales, inventory, and customer behavior with interactive charts.",
      image: "assets/projects/project2.jpg",
      tech: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
      liveUrl: "#",
      codeUrl: "#",
      featured: true
    },
    {
      title: "Cloud File Manager",
      description: "Secure cloud storage solution with end-to-end encryption, real-time sync, and granular sharing permissions.",
      image: "assets/projects/project3.jpg",
      tech: ["Next.js", "AWS S3", "PostgreSQL", "Tailwind"],
      liveUrl: "#",
      codeUrl: "#",
      featured: false
    },
    {
      title: "DevOps Automation Toolkit",
      description: "CLI tool that automates deployments, log monitoring, and rollbacks — reducing release time by 70%.",
      image: "assets/projects/project4.jpg",
      tech: ["Go", "Docker", "Kubernetes", "GitHub Actions"],
      liveUrl: "#",
      codeUrl: "#",
      featured: false
    },
    {
      title: "Real-Time Collaboration App",
      description: "Multiplayer document editor with live cursors, comments, and version history — built like Figma/Notion.",
      image: "assets/projects/project5.jpg",
      tech: ["WebSocket", "React", "CRDTs", "Node.js"],
      liveUrl: "#",
      codeUrl: "#",
      featured: false
    },
    {
      title: "Portfolio Website (this one!)",
      description: "Futuristic animated portfolio with particle effects, custom cursor, and smooth scroll storytelling.",
      image: "assets/projects/project6.jpg",
      tech: ["HTML5", "CSS3", "JavaScript", "Three.js"],
      liveUrl: "#",
      codeUrl: "#",
      featured: false
    }
  ],

  /* ---------- 6. EDUCATION ---------- */
  education: [
    {
      degree: "Bachelor of Engineering — Computer Science",
      school: "Your University Name",
      duration: "2017 — 2021",
      grade: "CGPA: 8.7 / 10",
      description: "Specialized in software engineering, data structures, and machine learning. Active member of the coding club."
    },
    {
      degree: "Pre-University (PCMC)",
      school: "Your College Name",
      duration: "2015 — 2017",
      grade: "Score: 92%",
      description: "Focused on Mathematics, Physics, Chemistry, and Computer Science."
    }
  ],

  /* ---------- 7. CERTIFICATIONS ---------- */
  certifications: [
    { name: "AWS Certified Solutions Architect",  issuer: "Amazon Web Services", year: "2024" },
    { name: "Google Cloud Professional Developer", issuer: "Google Cloud",        year: "2023" },
    { name: "Meta Front-End Developer",            issuer: "Meta / Coursera",     year: "2023" },
    { name: "MongoDB Certified Developer",         issuer: "MongoDB University",  year: "2022" }
  ],

  /* ---------- 8. ACHIEVEMENTS ---------- */
  achievements: [
    "Winner — National-level Hackathon 2023 (out of 500+ teams)",
    "Speaker at TechConf 2024 — “Scaling Microservices to 1M+ users”",
    "Open-source contributor — 200+ commits across popular repositories",
    "Published technical articles read by 50K+ developers"
  ],

  /* ---------- 9. TESTIMONIALS ---------- */
  testimonials: [
    {
      name: "Jane Doe",
      role: "Engineering Manager, Amdocs",
      message: "One of the most reliable engineers I've worked with. Delivers high-quality code consistently and elevates the entire team.",
      avatar: "" // optional: path to avatar image
    },
    {
      name: "John Smith",
      role: "Product Lead, StartupX",
      message: "Brought our vision to life with stunning UI and rock-solid backend. Truly a full-stack wizard.",
      avatar: ""
    },
    {
      name: "Aisha Khan",
      role: "Senior Developer, Tech Co.",
      message: "Brilliant problem solver. The kind of teammate every project needs.",
      avatar: ""
    }
  ],

  /* ---------- 10. SITE SETTINGS ---------- */
  settings: {
    enableCustomCursor: true,
    enableParticles: true,
    enableLoadingScreen: true,
    primaryColor: "#00f0ff",   // neon cyan
    secondaryColor: "#a855f7", // electric purple
    accentColor: "#ff00ea"     // hot magenta
  }
};

// Make config globally available
window.CONFIG = CONFIG;
