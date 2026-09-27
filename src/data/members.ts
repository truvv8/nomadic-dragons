export type Division = "inspire" | "tech" | "mentor";

export interface Member {
  name: string;
  role: string;
  division: Division;
  bio: string;
  photo?: string;
  photoPosition?: string;
}

export const members: Member[] = [
  // ── MENTORS ──
  {
    name: "Kuanysh",
    role: "Lead Mentor",
    division: "mentor",
    bio: "Keeps the team calm, focused, and always moves two steps ahead.",
    photo: "/kuanysh.jpeg",
  },
  {
    name: "Azamat",
    role: "Projects Mentor",
    division: "mentor",
    bio: "Turns rough ideas into real robot systems the team can trust.",
    photo: "/azamat.jpeg",
  },
  {
    name: "Bekzat",
    role: "Technical Mentor",
    division: "mentor",
    bio: "Finds the real problem fast and helps the team fix it cleanly.",
    photo: "/bekzat.jpeg",
  },

  // ── INSPIRE DIVISION ──
  {
    name: "Sati",
    role: "Inspire Captain",
    division: "inspire",
    bio: "Runs outreach with speed, sharp stories, and perfect timing.",
    photo: "/sati.jpeg",
  },
  {
    name: "Binazir",
    role: "Connect Manager",
    division: "inspire",
    bio: "Builds partnerships and brings the team new chances.",
    photo: "/binazir.jpeg",
  },
  {
    name: "Aray",
    role: "Event Manager",
    division: "inspire",
    bio: "Plans events with engineering detail and a bold look.",
    photo: "/aray.jpeg",
  },
  {
    name: "Malika",
    role: "Fundraising Manager",
    division: "inspire",
    bio: "Finds the money and support we need to keep building.",
    photo: "/malika.jpeg",
  },
  {
    name: "Taniris",
    role: "Portfolio Writer",
    division: "inspire",
    bio: "Makes our tech feel human and our story easy to follow.",
    photo: "/taniris.jpeg",
  },
  {
    name: "Tair",
    role: "Projects Developer",
    division: "inspire",
    bio: "Drives new ideas into real FTC projects.",
    photo: "/Tair.jpeg",
  },
  {
    name: "Nuri",
    role: "Portfolio Writer",
    division: "inspire",
    bio: "Writes our season so judges and fans understand the build.",
    photo: "/nuri.jpg",
  },
  {
    name: "Alua",
    role: "SMM Manager",
    division: "inspire",
    bio: "Runs our social media and tells the team's story online.",
    photo: "/Alua.jpeg",
    photoPosition: "center 20%",
  },

  // ── TECH DIVISION ──
  {
    name: "Madiyar",
    role: "Tech Lead / Captain",
    division: "tech",
    bio: "Leads the build, the code, and the match plan.",
    photo: "/madiyar.jpeg",
  },
  {
    name: "Ilyas",
    role: "Lead Coder",
    division: "tech",
    bio: "Leads the software team, architects the codebase, owns match-day autonomy, and ships code that wins.",
    photo: "/iliyas.jpeg",
  },
  {
    name: "Khan",
    role: "Engineer",
    division: "tech",
    bio: "Builds strong mechanisms that keep the robot running.",
    photo: "/khan.jpeg",
  },
  {
    name: "Arlan",
    role: "Human Player",
    division: "tech",
    bio: "Runs the printer and makes fast, reliable prototypes.",
    photo: "/arlan.jpeg",
  },
  {
    name: "Adiyat",
    role: "CAD Designer",
    division: "tech",
    bio: "Creates CAD models that move smoothly and fit perfectly.",
    photo: "/adiyat.jpeg",
  },
  {
    name: "Nurdaulet",
    role: "Driver",
    division: "tech",
    bio: "Keeps the robot calm under pressure and scores in matches.",
    photo: "/nurdaulet.jpeg",
  },
  {
    name: "Yeva",
    role: "Driver Coach",
    division: "tech",
    bio: "Reads the field, calls plays, and keeps the driver sharp.",
    photo: "/eva.jpeg",
  },
  {
    name: "Tair",
    role: "Builder",
    division: "tech",
    bio: "Assembles hardware fast and keeps the robot competition-ready.",
    photo: "/Tair2.jpeg",
  },
  {
    name: "Iliyas",
    role: "Coder",
    division: "tech",
    bio: "Writes the robot code that makes our system respond on match day.",
    photo: "/iliyas2.jpeg",
  },
  {
    name: "Nazarali",
    role: "Builder",
    division: "tech",
    bio: "Builds tough robot parts and keeps every connection solid.",
    photo: "/nazarali.jpeg",
  },
];

export const divisionLabels: Record<Division, string> = {
  mentor: "Mentors",
  inspire: "Inspire Division",
  tech: "Tech Division",
};

export const divisionDescriptions: Record<Division, string> = {
  mentor: "Experienced guides shaping the next generation of engineers and leaders.",
  inspire: "Driving outreach, community impact, documentation, and team culture.",
  tech: "Engineering the robot from CAD and code to competition-ready hardware.",
};
