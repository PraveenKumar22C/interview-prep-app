export const CATEGORIES = [
  { key: "js", label: "JavaScript", short: "JS", color: "#EAB308" },
  { key: "typescript", label: "TypeScript", short: "TS", color: "#2563EB" },
  { key: "react", label: "React", short: "RCT", color: "#0891B2" },
{ key: "next", label: "Next.js", short: "NXT", color: "#0D9488" },
  { key: "node", label: "Node / Express", short: "NODE", color: "#16A34A" },
  { key: "mongodb", label: "MongoDB", short: "MDB", color: "#22C55E" },
  {
    key: "auth",
    label: "Authentication & Security",
    short: "AUTH",
    color: "#DC2626",
  },
  {
    key: "selfIntroduction",
    label: "Self Introduction",
    short: "INTRO",
    color: "#DB2777",
  },
  {
    key: "projects",
    label: "Projects & Features",
    short: "PROJ",
    color: "#EA580C",
  },
  {
    key: "others",
    label: "Other Topics",
    short: "OTH",
    color: "#9333EA",
  },
];

export const uid = (cat, i) => `${cat}-${i}`;

export const catInfo = (key) =>
  CATEGORIES.find((c) => c.key === key) || { label: key, color: "#888" };