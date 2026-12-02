/**
 * Central profile configuration.
 * Every value here is editable. Replace placeholder URLs, email, and portrait.
 * Synced with the "Portfolio 2026" deck (slides 02, 03, 34, 35).
 */
export const profile = {
  name: "Salman Alfarizi",
  displayName: ["SALMAN", "ALFARIZI"],
  title: "UI/UX Designer & Creative Designer",
  availability: "Open to work · 2026",
  availabilityShort: "Available",
  location: "Tasikmalaya, Indonesia · remote or on-site",
  experienceYears: "2+",
  description:
    "UI/UX designer with 2+ years turning complex workflows into interfaces people can use without thinking. Product design, design systems, and visual identity — from the first wireframe to the screen that ships.",
  about:
    "I'm Salman Alfarizi, a UI/UX and creative designer working across product design, design systems, and visual identity. I ask why before what, then build the structure and refine the details until the experience feels effortless.",

  email: "lssalman32@gmail.com",
  whatsapp: "+62 895 3281 78276",
  whatsappHref: "https://wa.me/62895328178276",

  // Downloadable CV. Replace the file at /public/cv/Salman-Alfarizi-CV.pdf
  // whenever the CV is updated.
  cv: "/cv/Salman-Alfarizi-CV.pdf",

  // Optimized WebP export of the hero portrait (1254×1254, ~100 KB).
  // To update it, export a transparent 1:1 WebP to /public/images/portrait.webp
  // and keep the path below. If the image fails to load, Portrait.jsx falls
  // back to /images/profile-placeholder.svg.
  portrait: "/images/portrait.webp",
  portraitAlt: "Portrait of Salman Alfarizi",

  socials: [
    { label: "Dribbble", icon: "dribbble", href: "https://dribbble.com/Salfarizi" },
    {
      label: "Instagram",
      icon: "instagram",
      href: "https://www.instagram.com/salfarizii",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/salfarizi/",
    },
    {
      label: "Behance",
      icon: "behance",
      href: "https://www.behance.net/salmanalfarizi1",
    },
  ],

  skills: [
    "UI/UX Design",
    "Design System",
    "Wireframing",
    "Prototyping",
    "User Flow",
    "Brand Identity",
    "Social Content",
  ],

  tools: {
    design: [
      "Figma",
      "Illustrator",
      "Photoshop",
      "After Effects",
      "Canva",
      "Affinity",
      "CapCut",
    ],
    web: ["React", "Laravel", "HTML & CSS", "JavaScript", "Git"],
    management: ["Notion", "Trello", "Jira"],
  },

  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Professional working" },
  ],

  education: {
    degree: "Bachelor of Informatics Engineering",
    school: "Universitas Perjuangan Tasikmalaya",
    period: "2019 — 2024",
    gpa: "3.83 / 4.00",
    note: "Focus on branding, digital media and visual communication. Head of Videography, Liga Film Mahasiswa, 2019–2023.",
  },
};
