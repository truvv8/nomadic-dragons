export interface Project {
  name: string;
  description: string;
  longDescription: string;
  icon: string;
  url?: string;
  image?: string | string[];
  imagePosition?: string;
  tags: string[];
  featured: boolean;
  hard?: boolean;
  wide?: boolean;
}

export const projects: Project[] = [
  // ── HARD PROJECTS (featured) ──
  {
    name: "FTC Auto Judge",
    description: "The first CV-based automatic scoring system in FTC",
    longDescription:
      "The first-ever computer vision auto judge in FIRST Tech Challenge. No team or organization has built one before. It analyzes match footage in real time using color detection and object tracking to automatically count scored game elements on the field. This replaces manual referee input with instant, accurate, camera-based scoring.",
    icon: "👁️",
    image: "/autojudge.jpeg",
    imagePosition: "center 30%",
    tags: ["Computer Vision", "Python", "AI/ML", "OpenCV"],
    featured: true,
    hard: true,
  },
  {
    name: "Filament Station",
    description: "First plastic-to-filament station in Central Asian FTC",
    longDescription:
      "The first plastic-to-filament recycling station built by an FTC team in Central Asia. It converts PET plastic bottles directly into usable 3D printer filament. We built it entirely by high school students, from mechanical design to electronics. This diverts plastic waste from landfills while producing material for prototyping robot parts and community maker projects.",
    icon: "♻️",
    image: "/recycle.jpeg",
    imagePosition: "center 70%",
    tags: ["Hardware", "Sustainability", "3D Printing", "Engineering"],
    featured: true,
    hard: true,
  },

  // ── SOFTWARE PROJECTS ──
  {
    name: "FTC Decode Game",
    description: "2-in-1 FTC match simulator and AI-powered rule quiz",
    longDescription:
      "A two-player match simulator with full game physics and foul logic based on the official game manual. Plus, an AI-powered quiz that generates unique scenarios from the rulebook to test knowledge of fouls, penalties, and game situations. This helps teams prepare before competition.",
    icon: "🕹️",
    url: "https://ftc-decode-game.vercel.app",
    image: ["/game1.png", "/game2.png"],
    tags: ["Web App", "Next.js", "AI", "Education"],
    featured: true,
    hard: false,
  },
  {
    name: "FTC Inspire",
    description: "The open-source knowledge base FTC never had",
    longDescription:
      "An open-source platform that gives every FTC team in the world free access to 410+ curated guides, CAD files, code examples, and outreach playbooks. It's organized by Robot, Code, and Inspire categories. Features a community-driven event calendar for scrimmages and workshops, a team leaderboard, and multilingual support. We built it so no team has to start from zero.",
    icon: "🌱",
    url: "https://www.ftcinspire.org",
    image: ["/inspire1.png", "/inspire2.png"],
    tags: ["Platform", "Next.js", "Community", "Open Source"],
    featured: true,
  },
  {
    name: "FLL Scout",
    description: "Global scouting platform tracking 800+ FLL teams",
    longDescription:
      "A global ranking and scouting platform for FIRST LEGO League with 800+ registered teams across Kazakhstan, Japan, Kyrgyzstan, and beyond. You can filter by country, event type, date range, or region. Every team gets a profile with score history, event results, and social links. This turns scattered competition data into one searchable leaderboard.",
    icon: "🔭",
    url: "https://fllscout.org",
    image: "/fllscout1.png",
    tags: ["Web App", "Analytics", "Scouting"],
    featured: true,
    wide: true,
  },
];
