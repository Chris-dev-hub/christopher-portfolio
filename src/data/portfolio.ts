export type ProjectCategory = "All" | "Web Dev" | "Design" | "Security";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  summary: string;
  impact: string;
  tags: string[];
  gradient: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "work" | "education";
  highlights: string[];
}

export interface PillarItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: "code" | "palette" | "shield";
  accent: string;
  capabilities: string[];
}

export interface SkillGroup {
  category: string;
  icon: "code" | "palette" | "shield";
  skills: string[];
}

export const portfolioData = {
  profile: {
    name: "Christopher Kartey",
    monogram: "CK",
    location: "Ghana",
    availability: "Available for Freelance & Full-Time Roles",
    email: "christopherkartey09@gmail.com",
    linkedin:
      "https://www.linkedin.com/in/christopher-kartey-0942b6311?originalSubdomain=gh",
    github: "https://github.com/Chris-dev-hub",
    resumePath: "/resume.pdf",
    roles: [
      "Web Developer",
      "UX/UI & Graphic Designer",
      "Cybersecurity & IT Auditor",
    ],
    heroSubtitle:
      "I engineer fast, modern web applications, craft memorable brand identities, and harden digital systems—combining clean code, sharp visual design, and security-first thinking.",
    aboutBio:
      "I'm Christopher Kartey, a multi-disciplinary digital creative and technology professional based in Ghana. I bridge the gap between design, software engineering, and cybersecurity—helping startups, businesses, and teams ship websites and digital brands that look extraordinary and stay resilient under real-world threats.",
    stats: [
      { value: "3+", label: "Core Disciplines" },
      { value: "100%", label: "Responsive & Secure" },
      { value: "End-to-End", label: "Design to Deploy" },
    ],
  },

  pillars: [
    {
      id: "web-dev",
      title: "Web Development & UX/UI",
      tagline: "Clean code meets fluid interfaces",
      description:
        "Custom-tailored responsive websites, interactive web applications, and e-commerce platforms built with modern frameworks, crisp micro-interactions, and high performance.",
      icon: "code",
      accent: "rgba(6, 182, 212, 0.2)",
      capabilities: [
        "Next.js, React & TypeScript",
        "Responsive E-Commerce & Landing Pages",
        "UX Wireframing & Interactive Prototyping",
        "Performance & SEO Optimization",
      ],
    },
    {
      id: "graphic-design",
      title: "Graphic Design & Brand Identity",
      tagline: "Visual systems that stand out",
      description:
        "Cohesive brand identities—from distinctive logos and color systems to brand guidelines and high-impact marketing collateral engineered for digital and print.",
      icon: "palette",
      accent: "rgba(99, 102, 241, 0.22)",
      capabilities: [
        "Logo Design & Brand Guidelines",
        "Adobe Photoshop, Illustrator & InDesign",
        "Social Media & Marketing Collateral",
        "Color Systems & Visual Direction",
      ],
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity & IT Auditing",
      tagline: "Resilience built into every layer",
      description:
        "Foundational digital protection through website hardening, vulnerability assessments, IT system evaluations, and practical security governance to keep data safe.",
      icon: "shield",
      accent: "rgba(16, 185, 129, 0.2)",
      capabilities: [
        "Website Hardening & Security Headers",
        "Vulnerability Prevention & Audits",
        "IT Controls & Systems Evaluation",
        "Data Protection Best Practices",
      ],
    },
  ] satisfies PillarItem[],

  projects: [
    {
      id: "commerce-storefront",
      title: "Accra Modern Commerce Platform",
      category: "Web Dev",
      year: "2026",
      summary:
        "Full-featured responsive e-commerce storefront with instant product filtering, streamlined checkout flow, and mobile-first UX built for fast conversion.",
      impact: "98 Lighthouse Performance • Sub-second page transitions",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
      gradient: "from-cyan-500/30 via-sky-500/20 to-indigo-600/30",
      liveUrl: "https://github.com/Chris-dev-hub",
      githubUrl: "https://github.com/Chris-dev-hub",
      featured: true,
    },
    {
      id: "brand-identity-suite",
      title: "Kova Digital — Brand Identity System",
      category: "Design",
      year: "2026",
      summary:
        "Complete brand transformation including geometric logo mark, typography hierarchy, dark/light color system, pitch deck templates, and print collateral.",
      impact: "30-page brand book • Consistent cross-channel identity",
      tags: ["Adobe Illustrator", "Photoshop", "InDesign", "Brand Strategy"],
      gradient: "from-indigo-500/30 via-purple-500/20 to-fuchsia-500/25",
      liveUrl: "https://www.linkedin.com/in/christopher-kartey-0942b6311?originalSubdomain=gh",
      featured: true,
    },
    {
      id: "web-security-audit",
      title: "SME Web Hardening & IT Audit Kit",
      category: "Security",
      year: "2025",
      summary:
        "Comprehensive website hardening and IT audit framework evaluating TLS posture, CSP/HTTP security headers, access controls, and OWASP Top 10 risks.",
      impact: "Resolved 14 critical/high misconfigurations across client sites",
      tags: ["Security Audit", "OWASP", "CSP / Headers", "IT Governance"],
      gradient: "from-emerald-500/30 via-teal-500/20 to-cyan-500/25",
      githubUrl: "https://github.com/Chris-dev-hub",
      featured: true,
    },
    {
      id: "agency-portfolio-ui",
      title: "Interactive SaaS Dashboard & Design System",
      category: "Web Dev",
      year: "2025",
      summary:
        "Modular dark-mode analytics dashboard featuring reusable UI primitives, fluid Framer Motion state transitions, and real-time KPI views.",
      impact: "Reusable 25+ component library • Fully accessible",
      tags: ["React", "Framer Motion", "Tailwind CSS", "Design Systems"],
      gradient: "from-sky-500/30 via-blue-600/20 to-indigo-500/30",
      liveUrl: "https://github.com/Chris-dev-hub",
      githubUrl: "https://github.com/Chris-dev-hub",
    },
    {
      id: "campaign-visuals",
      title: "Event & Product Launch Visual Suite",
      category: "Design",
      year: "2025",
      summary:
        "High-contrast digital campaign assets, motion-ready social kits, posters, and packaging layouts crafted for maximum visual clarity.",
      impact: "Elevated engagement across digital & print touchpoints",
      tags: ["Photoshop", "Illustrator", "Art Direction", "Print & Digital"],
      gradient: "from-violet-500/30 via-indigo-500/20 to-cyan-500/20",
      liveUrl: "https://www.linkedin.com/in/christopher-kartey-0942b6311?originalSubdomain=gh",
    },
    {
      id: "it-risk-assessment",
      title: "IT Infrastructure & Risk Compliance Review",
      category: "Security",
      year: "2025",
      summary:
        "End-to-end IT audit and risk assessment covering endpoint hygiene, backup resilience, identity & access management, and remediation roadmaps.",
      impact: "Actionable compliance roadmap for leadership & IT teams",
      tags: ["IT Audit", "Risk Assessment", "IAM", "Data Protection"],
      gradient: "from-teal-500/30 via-emerald-500/20 to-sky-500/25",
      liveUrl: "https://www.linkedin.com/in/christopher-kartey-0942b6311?originalSubdomain=gh",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "exp-freelance",
      role: "Web Developer, Graphic Designer & Security Consultant",
      organization: "Independent / Freelance Practice",
      period: "2024 — Present",
      location: "Ghana (Remote & On-site)",
      type: "work",
      highlights: [
        "Designed and built custom responsive websites and e-commerce platforms tailored to client conversion and brand goals.",
        "Delivered complete visual brand identities, logos, and marketing collateral using Adobe Photoshop, Illustrator, and InDesign.",
        "Performed website hardening, basic security audits, and vulnerability remediation to strengthen client digital posture.",
      ],
    },
    {
      id: "exp-it-audit",
      role: "Cybersecurity & IT Audit Practitioner",
      organization: "Digital Systems & Assurance Projects",
      period: "2023 — 2024",
      location: "Ghana",
      type: "work",
      highlights: [
        "Evaluated IT systems, access controls, and web configurations to identify operational risks and data protection gaps.",
        "Documented structured audit findings and practical remediation checklists for non-technical stakeholders.",
      ],
    },
    {
      id: "edu-foundation",
      role: "Information Technology, Web & Security Studies",
      organization: "Academic & Professional Certifications",
      period: "2021 — 2024",
      location: "Ghana",
      type: "education",
      highlights: [
        "Built a strong interdisciplinary foundation across software development, visual communication design, and information security.",
        "Update this entry in src/data/portfolio.ts with your exact institution, degree, and certifications.",
      ],
    },
  ] satisfies ExperienceItem[],

  skillGroups: [
    {
      category: "Web Development & UX/UI",
      icon: "code",
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "HTML5 & CSS3",
        "Framer Motion",
        "Responsive Design",
        "E-Commerce",
        "Git & GitHub",
      ],
    },
    {
      category: "Graphic Design & Brand",
      icon: "palette",
      skills: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe InDesign",
        "UI/UX Prototyping",
        "Logo & Brand Identity",
        "Brand Guidelines",
        "Typography",
        "Marketing Collateral",
      ],
    },
    {
      category: "Cybersecurity & IT Audit",
      icon: "shield",
      skills: [
        "Website Hardening",
        "Security Auditing",
        "IT Systems Evaluation",
        "Vulnerability Prevention",
        "OWASP Fundamentals",
        "Access Control Review",
        "Data Protection",
        "Risk Assessment",
      ],
    },
  ] satisfies SkillGroup[],
};
