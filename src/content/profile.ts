// Single source for the site's positioning copy, proof points and career facts.
// Keep these in sync with the resume and LinkedIn.

export const contact = {
  email: "workwith@rickhennessey.com",
  linkedin: "https://www.linkedin.com/in/richardhennessey3",
  github: "https://github.com/rhennessey3",
};

// Resume is tailored per company, so the site asks people to request it.
export const resumeRequestHref = `mailto:${contact.email}?subject=${encodeURIComponent("Resume request")}`;

export const hero = {
  headline: "Product leader for logistics, fleet and AI-powered B2B platforms.",
  tagline: "I take messy operational workflows from 0 to 1.",
  subline:
    "Founder and Head of Product of Paragon Heavy, a heavy-haul logistics platform, and most recently Product Manager for Penske Truck Leasing's Fleet Insight Mobile.",
};

export const proofPoints = [
  {
    value: "8 hrs → 5 min",
    label: "Permit and route research per oversized load at Paragon Heavy",
  },
  {
    value: "30%+",
    label: "Fewer steps in fleet and roadside-assistance flows at Penske",
  },
  {
    value: "12-person",
    label: "Cross-functional team led across iOS, Android, backend and QA",
  },
  {
    value: "$5M+",
    label: "Air Force Research Laboratory modernization program",
  },
];

export const workedWith = [
  "Penske Truck Leasing",
  "Air Force Research Laboratory",
  "Asset Panda",
  "Wood-Mode",
];

export const expertise = [
  {
    title: "0-to-1 products",
    subtitle: "From a blank page to a live MVP",
    body:
      "Founded Paragon Heavy and took a multi-tenant B2B platform from discovery to launch: MVP scope, roadmap, payments and go-to-market.",
  },
  {
    title: "Logistics, fleet and compliance",
    subtitle: "Software for physical, regulated work",
    body:
      "Heavy-haul routing, permits, dispatch and GPS visibility at Paragon Heavy. Vehicle visibility, roadside assistance and maintenance at Penske.",
  },
  {
    title: "AI-enabled workflows",
    subtitle: "AI where it removes real work",
    body:
      "Product-led an AI-assisted compliance engine covering all 50 states and shaped an AI-moderated document MVP. I use AI tools every day for research, specs and prototypes.",
  },
  {
    title: "APIs and data",
    subtitle: "Technical fluency, first-hand",
    body:
      "Full-stack engineering training in JavaScript, Node.js and SQL. I build products directly on telematics and service APIs and measure them with GA4 and Firebase.",
  },
];

export interface FeaturedStudy {
  title: string;
  summary: string;
  href: string;
  tag: string;
}

export const featuredWork: FeaturedStudy[] = [
  {
    title: "Paragon Heavy: 8 hours to 5 minutes",
    summary:
      "Founding a 0-to-1 operating platform for heavy-haul freight, with a compliance engine covering all 50 states.",
    href: "/case-studies/paragon-heavy",
    tag: "0 to 1 · Logistics · AI",
  },
  {
    title: "Air Force Research Laboratory",
    summary: "Product lead on a $5M+ modernization program for the Air Force Research Laboratory.",
    href: "/case-studies/air-force-research-laboratory",
    tag: "Government · Roadmap",
  },
  {
    title: "Redesigning Asset Panda",
    summary: "Rebuilding a horizontal B2B SaaS platform used by 4,000 accounts and 1.5M users.",
    href: "/case-studies/redesigning-asset-panda",
    tag: "B2B SaaS · MVP rebuild",
  },
];

export interface Role {
  dates: string;
  company: string;
  title: string;
  result: string;
}

export const experience: Role[] = [
  {
    dates: "Feb 2026 – Jun 2026",
    company: "Penske Truck Leasing",
    title: "Product Manager, Fleet Insight Mobile",
    result:
      "Led a 12-person team across iOS, Android, backend, QA, design and analytics, and cut steps in key fleet and roadside-assistance flows by more than 30%.",
  },
  {
    dates: "Feb 2023 – Feb 2026",
    company: "Paragon Heavy",
    title: "Founder and Head of Product",
    result:
      "Built a 0-to-1 multi-tenant platform for heavy-haul freight with a 10-person team, and cut permit and route research from about 8 hours to 5 minutes per oversized load.",
  },
  {
    dates: "Sep 2021 – Jun 2023",
    company: "WANDR",
    title: "Product Manager, product consultancy",
    result:
      "Led discovery-to-MVP work for Asset Panda, the Air Force Research Laboratory, a car-share marketplace and an AI-moderated construction-document system.",
  },
  {
    dates: "Jan 2020 – Nov 2021",
    company: "Hennessey Digital Consulting",
    title: "Product Manager",
    result:
      "Defined an automated quoting MVP for a major door and window manufacturer that cut proposal time by 30%, plus a 3D kitchen design and quoting tool.",
  },
  {
    dates: "Jan 2014 – Jan 2019",
    company: "Wood-Mode",
    title: "Senior Digital Project Manager, then Product Manager",
    result:
      "Rebuilt the corporate website and rolled out digital sales tools across a network of 500+ dealers.",
  },
  {
    dates: "2010 – 2014",
    company: "Stoner Bunting and Inovat",
    title: "Digital Experience Strategist; Digital Marketing Manager",
    result:
      "Designed and shipped a fundraising platform that connected fundraisers with local retailers through gift cards.",
  },
];

export const toolkit = [
  {
    group: "Product",
    items: "Roadmaps, discovery, Jobs-to-Be-Done, specs and acceptance criteria, agile delivery",
  },
  { group: "Analytics", items: "GA4, Firebase, SQL" },
  {
    group: "Engineering",
    items: "JavaScript, HTML and CSS, Node.js, REST APIs and JSON, Git and GitHub",
  },
  { group: "Design", items: "Figma, wireframing, prototyping, journey mapping" },
];

export const education = [
  { school: "Stanford Graduate School of Business", detail: "Innovation and Entrepreneurship" },
  { school: "Thinkful", detail: "Full-Stack Engineering Program" },
];

export const aiInWork = {
  intro:
    "AI is part of how I work every day and part of what I build. I use it where it removes real work, and I check what it produces against users and data.",
  daily: [
    "Discovery: synthesizing interview notes and research into patterns to test.",
    "Specs: first drafts of user stories, acceptance criteria and edge cases, which I then tighten with engineering.",
    "Prototypes: quick working versions to test a flow before the team builds it.",
  ],
  products: [
    {
      name: "Paragon Heavy compliance intelligence",
      body:
        "An AI-assisted engine that brings state permit, weight-limit, escort and routing rules for all 50 states into one workflow, cutting research from about 8 hours to 5 minutes per load.",
      href: "/case-studies/paragon-heavy",
    },
    {
      name: "AI-moderated contract documents",
      body:
        "At WANDR, I defined the MVP approach for an AI-moderated document system for U.S. construction contract documents.",
      href: "",
    },
  ],
};
