import  { useState } from "react";
import { questionsData } from "./questions-data.js";
import { useQuestionsData } from "./hooks/useQuestionsData.js";
import { useQuestionList } from "./hooks/useQuestionList.js";
import Header from "./components/Header.jsx";
import QuestionList from "./components/QuestionList.jsx";

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState({});
  const [theme, setTheme] = useState("dark");

  const { data, counts } = useQuestionsData(questionsData);
  const { isSearching, searchResults, listToRender } = useQuestionList({
    data,
    query,
    activeTab,
  });

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const toggleExpand = (key) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0a0e17] text-slate-200"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .font-mono-code { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        ::-webkit-scrollbar { height: 8px; width: 8px; }
        ::-webkit-scrollbar-thumb { background: #253049; border-radius: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        .card-enter { animation: cardIn .2s ease both; }
        @keyframes cardIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        totalCount={counts.all}
        query={query}
        onQueryChange={setQuery}
        isSearching={isSearching}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={counts}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {isSearching && (
          <p className="text-xs text-slate-500 mb-3 font-mono-code wrap-break-word">
            {searchResults.length} result{searchResults.length !== 1 ? "s" : ""}{" "}
            for "{query}"
          </p>
        )}

        <QuestionList
          entries={listToRender}
          isSearching={isSearching}
          activeTab={activeTab}
          expanded={expanded}
          onToggle={toggleExpand}
          query={query}
          theme={theme}
        />
      </main>
    </div>
  );
}