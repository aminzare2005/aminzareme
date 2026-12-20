export const GALLERY_ITEMS = [
  {
    url: "",
    title: "",
  },
];
export const DESIGNS_ITEMS = [
  {
    title: "",
    url: "",
    brand: "",
  },
];

export const WORK_ITEMS = [
  {
    company: "HQ4",
    position: "Co-Founder",
    description: "digital creative web design & development studio",
    image: "/images/hq4.png",
  },
  {
    company: "Finger Coder",
    position: "Graphic Designer",
    description: "creative tech community & digital design",
    image: "/images/finger-coder.webp",
  },
];

export type ProjectItem = {
  slug: string;
  title: string;
  description: string;
  link: string;
  image: string;
  accent?: string;
  stack: string[];
  featured?: boolean;
};

export const PROJECTS_ITEMS: ProjectItem[] = [
  {
    slug: "vlonefarsi",
    title: "vlonefarsi.ir",
    description: "e-commerce website",
    link: "/projects/vlonefarsi",
    image: "/images/vlonefarsi.webp",
    accent: "#27272a",
    stack: ["nextjs", "e-commerce"],
  },
  {
    slug: "safaryaar",
    title: "SafarYaar",
    description: "smart persian tour finder",
    link: "/projects/safaryaar",
    image: "/images/safaryaar.webp",
    accent: "#c2410c",
    stack: ["nextjs", "ai"],
  },
  {
    slug: "learnpov",
    title: "LearnPOV",
    description: "persian learning community",
    link: "/projects/learnpov",
    image: "/images/learnpov.webp",
    accent: "#0ea5e9",
    stack: ["nextjs", "community"],
  },
];

export const COMMUNITY_ITEMS = [
  {
    name: "Finger Coder",
    role: "Graphic Designer",
    logo: "/images/finger-coder.webp",
    color: "02c39a",
    link: {
      title: "instagram",
      href: "https://instagram.com/fingercoder",
    },
  },
  {
    name: "Asr Didani (Shiraz)",
    role: "Video Editor",
    logo: "/images/asrdidani.png",
    color: "a12eac",
    link: {
      title: "instagram",
      href: "https://instagram.com/asrdidani",
    },
  },
];

export const soft_skills = ["Git", "Swagger", "Figma", "v0", "bolt.new"];

export const hard_skills = [
  "NextJS",
  "Tailwindcss",
  "React-Query",
  "Expo",
  "React Bits",
  "ShadcnUI",
];
