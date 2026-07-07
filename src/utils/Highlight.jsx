import React from "react";

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function Highlight({ text, term, theme }) {
  if (!term) return text;

  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, "ig"));
  const markClass =
    theme === "dark"
      ? "bg-amber-400/30 text-amber-200 rounded px-0.5"
      : "bg-amber-300/60 text-amber-900 rounded px-0.5";

  return parts.map((part, i) =>
    part.toLowerCase() === term.toLowerCase() ? (
      <mark key={i} className={markClass}>
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}