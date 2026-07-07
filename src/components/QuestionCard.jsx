import { ChevronDown } from "lucide-react";
import Highlight from "../utils/Highlight.jsx";
import { catInfo } from "../constants/categories.js";

export default function QuestionCard({
  entry,
  isOpen,
  onToggle,
  showBadge,
  highlightTerm,
  theme,
}) {
  const cat = catInfo(entry.category);

  return (
    <li
      className={`card-enter rounded-xl border overflow-hidden hover:border transition-colors ${
        theme === "dark"
          ? "bg-[#101625] border-[#1e2740] hover:border-[#2c3a5c]"
          : "bg-white border-slate-300 hover:border-slate-400"
      }`}
      style={{ borderLeftColor: cat.color, borderLeftWidth: 3 }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-3 px-4 py-3 text-left cursor-pointer"
      >
        <ChevronDown
          className={`w-4 h-4 mt-0.5 shrink-0 text-slate-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
        <div className="flex-1 min-w-0">
          {showBadge && (
            <span
              className="inline-block mb-1 text-[10px] font-mono-code font-semibold px-1.5 py-0.5 rounded"
              style={{
                color: cat.color,
                backgroundColor: cat.color + "1a",
              }}
            >
              {cat.short}
            </span>
          )}
          <p
            className={`text-sm font-medium wrap-break-word ${
              theme === "dark" ? "text-slate-100" : "text-slate-900"
            }`}
          >
            <Highlight text={entry.question} term={highlightTerm} theme={theme} />
          </p>
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pl-8 sm:pl-11">
          <div
            className={`text-sm leading-relaxed whitespace-pre-wrap wrap-break-word font-mono-code rounded-lg p-3 border ${
              theme === "dark"
                ? "bg-[#0c101b] border-[#1c2438] text-slate-300"
                : "bg-slate-100 border-slate-300 text-slate-800"
            }`}
          >
            <Highlight text={entry.answer} term={highlightTerm} theme={theme} />
          </div>
        </div>
      )}
    </li>
  );
}