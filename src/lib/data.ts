// Central content + online-asset registry.
// All logos load from devicon's CDN (jsdelivr) or simpleicons/vectorlogo.zone.
// All photography loads from Unsplash's source CDN.

export const DEVICON = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-${variant}.svg`;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Database", href: "#database" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Years learning & building", value: 4, suffix: "+" },
  { label: "Projects shipped", value: 30, suffix: "+" },
  { label: "Database schemas designed", value: 45, suffix: "+" },
  { label: "Happy collaborators", value: 18, suffix: "+" },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", level: 95, icon: DEVICON("html5") },
      { name: "CSS3", level: 92, icon: DEVICON("css3") },
      { name: "JavaScript", level: 93, icon: DEVICON("javascript") },
      { name: "TypeScript", level: 88, icon: DEVICON("typescript") },
      { name: "React", level: 92, icon: DEVICON("react") },
      { name: "Next.js", level: 87, icon: DEVICON("nextjs") },
      { name: "Tailwind CSS", level: 94, icon: DEVICON("tailwindcss") },
      { name: "Bootstrap", level: 85, icon: DEVICON("bootstrap") },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "PHP", level: 88, icon: DEVICON("php") },
      { name: "Laravel", level: 86, icon: DEVICON("laravel") },
      { name: "Node.js", level: 84, icon: DEVICON("nodejs") },
      { name: "Express", level: 82, icon: DEVICON("express") },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", level: 90, icon: DEVICON("mysql") },
      { name: "PostgreSQL", level: 91, icon: DEVICON("postgresql") },
      { name: "pgAdmin", level: 87, icon: DEVICON("postgresql", "plain") },
    ],
  },
  {
    title: "Other",
    skills: [
      { name: "Git", level: 90, icon: DEVICON("git") },
      { name: "GitHub", level: 90, icon: DEVICON("github", "original") },
      { name: "REST API", level: 89, icon: DEVICON("nodejs") },
      { name: "JSON", level: 93, icon: DEVICON("json", "plain") },
      { name: "Authentication", level: 85, icon: DEVICON("nodejs") },
      { name: "Responsive Design", level: 94, icon: DEVICON("css3") },
    ],
  },
];

export const services = [
  {
    title: "Website Development",
    desc: "Marketing sites and web apps built for speed, clarity, and conversion — from first wireframe to production deploy.",
    icon: "Globe",
  },
  {
    title: "Business Systems",
    desc: "Custom internal tools that replace spreadsheets and manual workflows with something your team actually enjoys using.",
    icon: "Building2",
  },
  {
    title: "Database Design",
    desc: "Normalized schemas, ER diagrams, and query optimization across MySQL and PostgreSQL, administered through pgAdmin.",
    icon: "Database",
  },
  {
    title: "API Development",
    desc: "REST APIs with clean contracts, auth, and documentation — built to be consumed by web, mobile, or third parties.",
    icon: "Plug",
  },
  {
    title: "Responsive Websites",
    desc: "Interfaces that hold their layout and their nerve on anything from a watch to an ultrawide monitor.",
    icon: "Smartphone",
  },
  {
    title: "Admin Dashboards",
    desc: "Data-dense back-office panels with real-time charts, role-based access, and CRUD flows that don't fight the user.",
    icon: "LayoutDashboard",
  },
  {
    title: "Bug Fixing",
    desc: "Methodical triage and root-cause fixes for the issues that only show up in production, at the worst possible time.",
    icon: "Bug",
  },
  {
    title: "Performance Optimization",
    desc: "Query tuning, bundle trimming, and caching strategy to get Lighthouse scores — and real users — moving faster.",
    icon: "Gauge",
  },
];

export const projects = [
  {
    title: "Hospital Management System",
    description:
      "A full-stack platform for patient records, appointment scheduling, and staff coordination across departments, with role-based dashboards for admins, doctors, and receptionists.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80&auto=format&fit=crop",
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "Student Management System",
    description:
      "Enrollment, grading, and attendance tracking for schools, with a normalized PostgreSQL schema and CSV-based bulk imports for registrars.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&auto=format&fit=crop",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "School ERP",
    description:
      "An end-to-end resource planning suite covering admissions, timetabling, fee collection, and reporting for multi-branch schools.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80&auto=format&fit=crop",
    tags: ["React", "Express", "MySQL", "REST API"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "Inventory Management System",
    description:
      "Real-time stock tracking with low-stock alerts, supplier records, and audit-ready movement logs for a mid-size retailer.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80&auto=format&fit=crop",
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "Hotel Booking Website",
    description:
      "Guest-facing booking flow with live availability, seasonal pricing rules, and an admin panel for managing rooms and reservations.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80&auto=format&fit=crop",
    tags: ["React", "Laravel", "MySQL", "Framer Motion"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
  {
    title: "E-Commerce Platform",
    description:
      "A storefront and admin suite with cart, checkout, order management, and a product catalog backed by a fully normalized schema.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80&auto=format&fit=crop",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    github: "https://github.com/",
    demo: "https://vercel.com/",
  },
];

export const technologies = [
  { name: "HTML5", icon: DEVICON("html5") },
  { name: "CSS3", icon: DEVICON("css3") },
  { name: "JavaScript", icon: DEVICON("javascript") },
  { name: "TypeScript", icon: DEVICON("typescript") },
  { name: "React", icon: DEVICON("react") },
  { name: "Next.js", icon: DEVICON("nextjs") },
  { name: "Tailwind CSS", icon: DEVICON("tailwindcss") },
  { name: "Bootstrap", icon: DEVICON("bootstrap") },
  { name: "Node.js", icon: DEVICON("nodejs") },
  { name: "Laravel", icon: DEVICON("laravel") },
  { name: "PHP", icon: DEVICON("php") },
  { name: "MySQL", icon: DEVICON("mysql") },
  { name: "PostgreSQL", icon: DEVICON("postgresql") },
  { name: "Git", icon: DEVICON("git") },
  { name: "GitHub", icon: DEVICON("github") },
  { name: "VS Code", icon: DEVICON("vscode") },
  { name: "Docker", icon: DEVICON("docker") },
  { name: "Linux", icon: DEVICON("linux") },
];

export const experience = [
  {
    role: "Full Stack Web Developer",
    org: "Freelance / Contract Projects",
    period: "2023 — Present",
    description:
      "Designing and shipping business systems and websites for small and mid-size clients, owning everything from database schema to deployment.",
  },
  {
    role: "System & Database Developer",
    org: "Independent Projects",
    period: "2022 — 2023",
    description:
      "Focused on backend architecture and PostgreSQL/MySQL schema design for internal business tools, including ER modeling and query optimization.",
  },
  {
    role: "Junior Web Developer",
    org: "Early Career",
    period: "2021 — 2022",
    description:
      "Built and maintained responsive websites, learning the fundamentals of clean architecture and full-stack development.",
  },
];

export const education = [
  {
    title: "Full Stack Web Development",
    org: "Self-Directed & Bootcamp Study",
    period: "2021 — 2022",
    description:
      "Intensive study of HTML, CSS, JavaScript, React, and backend fundamentals, capped by a portfolio of shipped projects.",
  },
  {
    title: "Database Systems Specialization",
    org: "Independent Study",
    period: "2022",
    description:
      "Deep dive into relational database design, normalization, ER modeling, and administration with MySQL and PostgreSQL/pgAdmin.",
  },
  {
    title: "Advanced Frameworks & Architecture",
    org: "Continued Learning",
    period: "2023 — Present",
    description:
      "Ongoing focus on Next.js, TypeScript, and clean-architecture patterns for scalable production applications.",
  },
];

export const testimonials = [
  {
    name: "Amina Yusuf",
    role: "Product Manager, Retail Client",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80&auto=format&fit=crop&facepad=2",
    quote:
      "Dayah rebuilt our inventory system from a spreadsheet mess into a real database-backed app. Stock counts finally match reality.",
  },
  {
    name: "James Whitfield",
    role: "Founder, Hospitality Startup",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&q=80&auto=format&fit=crop&facepad=2",
    quote:
      "Communication was clear at every step, and the booking platform Dayah delivered handled our launch traffic without a single hiccup.",
  },
  {
    name: "Priya Nair",
    role: "Operations Lead, School Network",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop&facepad=2",
    quote:
      "The ERP system replaced three disconnected tools. The database design alone saved our registrars hours every week.",
  },
  {
    name: "Carlos Mendes",
    role: "CTO, E-Commerce Client",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&q=80&auto=format&fit=crop&facepad=2",
    quote:
      "Solid database instincts and clean code. Dayah caught schema issues in our original plan that would have caused real problems.",
  },
];

export const socials = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  facebook: "https://www.facebook.com/",
  email: "mailto:hello@dayah.dev",
};
