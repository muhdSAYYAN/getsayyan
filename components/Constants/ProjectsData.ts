export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  slug: string;
  tools: string[];
  img: string;
  alt: string;
  projectlink: string;
}

export const allProjects: ProjectItem[] = [
  {
    id: "01",
    title: "TWO-PHASE HEAT TRANSFER LAB | NIT CALICUT",
    category: "NIT Calicut Research Portal",
    slug: "two-phase-heat-transfer-lab",
    tools: ["NEXT.JS", "TYPESCRIPT", "TAILWIND"],
    projectlink: "https://sujithkumarcs.com/",
    img: "/images/sujithkumarcs.jpg",
    alt: "Two-Phase Heat Transfer Research Laboratory web platform for Dr. Sujith Kumar C.S. at NIT Calicut built with Next.js",
  },
  {
    id: "02",
    title: "VAZHAYIL NATURAL | ECO-TECH PORTAL",
    category: "Eco-Tech Storefront",
    slug: "vazhayil-natural",
    tools: ["NEXT.JS", "TYPESCRIPT", "TAILWIND"],
    projectlink: "https://vazhayilnatural.netlify.app/",
    img: "/images/vazhayilnatural.webp",
    alt: "Vazhayil Natural eco-tech web platform built with Next.js and Tailwind CSS",
  },
  {
    id: "03",
    title: "QINT GROUP | MEP & HANDOVER PORTAL",
    category: "GCC Engineering Portal",
    slug: "qint-group",
    tools: ["NEXT.JS", "TYPESCRIPT", "TAILWIND"],
    projectlink: "https://qintgroup.com/",
    img: "/images/quint.jpeg",
    alt: "QINT Group GCC engineering and MEP handover management portal built with Next.js",
  },
  {
    id: "04",
    title: "CHOCOLATE POS | RETAIL SYSTEM",
    category: "Retail POS Dashboard",
    slug: "chocolate-pos-dashboard",
    tools: ["REACT", "NODE.JS", "TAILWIND"],
    projectlink: "",
    img: "/images/chocolate.jpeg",
    alt: "Chocolate POS retail billing and inventory dashboard built with React and Node.js",
  },
  {
    id: "05",
    title: "ABATE AS | CLINICAL EMR",
    category: "Healthcare EMR System",
    slug: "abate-emr-platform",
    tools: ["REACT", "POSTGRESQL", "EXPRESS"],
    projectlink: "",
    img: "/images/abate.jpeg",
    alt: "Abate AS clinical Electronic Medical Records web platform built with React and PostgreSQL",
  },
  {
    id: "06",
    title: "SWA DIAMONDS | E-COMMERCE",
    category: "Luxury Jewelry Commerce",
    slug: "swa-diamonds",
    tools: ["NEXT.JS", "REACT", "AWS"],
    projectlink: "",
    img: "/images/swa.png",
    alt: "SWA Diamonds luxury jewelry e-commerce storefront built with Next.js and React",
  },
  {
    id: "07",
    title: "VELOTA | ANALYTICS PORTAL",
    category: "Analytics Web Platform",
    slug: "velota",
    tools: ["NEXT.JS", "TYPESCRIPT", "GSAP"],
    projectlink: "",
    img: "/images/velota.jpeg",
    alt: "Velota high-speed analytical dashboard built with Next.js and TypeScript",
  },
];
