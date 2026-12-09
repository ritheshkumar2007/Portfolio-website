export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Motion"],
  },
  {
    title: "Backend & data",
    skills: ["Node.js", "PostgreSQL", "REST APIs", "Prisma"],
  },
  {
    title: "Design & workflow",
    skills: ["Figma", "Design systems", "Git", "CI/CD"],
  },
];

export const projects = [
  {
    number: "01",
    title: "[Project Title]",
    category: "Product design · SaaS",
    description:
      "A clear command center for teams who need to turn complex product data into confident decisions.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    visual: "project-visual--orbit",
    href: "https://example.com",
    repository: "https://github.com/your-name/project",
  },
  {
    number: "02",
    title: "[Project Title]",
    category: "Engineering · Marketplace",
    description:
      "A thoughtful discovery experience that helps independent makers find the right customers.",
    tags: ["React", "Node.js", "Stripe"],
    visual: "project-visual--studio",
    href: "https://example.com",
    repository: "https://github.com/your-name/project",
  },
  {
    number: "03",
    title: "[Project Title]",
    category: "Design system · Open source",
    description:
      "A flexible component library that gives a growing product team consistency without slowing them down.",
    tags: ["React", "Tailwind CSS", "Storybook"],
    visual: "project-visual--forms",
    href: "https://example.com",
    repository: "https://github.com/your-name/project",
  },
];

export const experience = [
  {
    role: "Senior Product Engineer",
    company: "[Company Name]",
    period: "2023 — Present",
    location: "Remote",
    details: [
      "Led delivery of customer-facing workflows from early prototypes through production.",
      "Improved core page performance and created reusable patterns adopted across the product.",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "[Company Name]",
    period: "2021 — 2023",
    location: "Chennai, India",
    details: [
      "Built accessible interfaces in close partnership with design and product teams.",
      "Introduced a shared component system that reduced duplicated UI work.",
    ],
  },
  {
    role: "Independent Designer & Developer",
    company: "Selected client work",
    period: "2019 — 2021",
    location: "Chennai, India",
    details: [
      "Helped early-stage teams take ideas from wireframes to responsive, shipped websites.",
    ],
  },
];

export const emailAddress = "hello@example.com";
