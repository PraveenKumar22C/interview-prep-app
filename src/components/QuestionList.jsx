import { Layers } from "lucide-react";
import QuestionCard from "./QuestionCard.jsx";

export default function QuestionList({
  entries,
  isSearching,
  activeTab,
  expanded,
  onToggle,
  query,
  theme,
}) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 text-slate-500">
        <Layers className="w-8 h-8 mb-3 opacity-40" />
        {isSearching ? (
          <p className="text-sm">No questions match that search.</p>
        ) : (
          <>
            <p className="text-sm mb-1">No questions here yet.</p>
            <p className="text-xs text-slate-600 max-w-xs">
              Add entries to the{" "}
              <code className="font-mono-code">{activeTab}</code> array in{" "}
              <code className="font-mono-code">questions-data.js</code>.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {entries.map((entry) => {
        const key = entry.category + entry.id;
        return (
          <QuestionCard
            key={key}
            entry={entry}
            isOpen={!!expanded[key]}
            onToggle={() => onToggle(key)}
            showBadge={isSearching || activeTab === "all"}
            highlightTerm={isSearching ? query : ""}
            theme={theme}
          />
        );
      })}
    </ul>
  );
}