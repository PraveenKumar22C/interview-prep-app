import { Moon, Sun } from "lucide-react";
import SearchBar from "./SearchBar.jsx";
import TabBar from "./TabBar.jsx";

export default function Header({
  theme,
  onToggleTheme,
  totalCount,
  query,
  onQueryChange,
  isSearching,
  activeTab,
  onTabChange,
  counts,
}) {
  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur border-b transition-colors ${
        theme === "dark"
          ? "bg-[#0a0e17]/90 border-[#1b2335]"
          : "bg-white/90 border-slate-200"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h1
              className={`text-xl sm:text-2xl font-bold truncate ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              Interview Prep
            </h1>
            <p
              className={`text-xs sm:text-sm ${
                theme === "dark" ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Frontend & Full Stack Interview Questions
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap ${
                theme === "dark"
                  ? "bg-slate-800 text-white"
                  : "bg-slate-200 text-slate-800"
              }`}
            >
              {totalCount} Questions
            </div>

            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-lg transition cursor-pointer ${
                theme === "dark"
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-slate-200 hover:bg-slate-300"
              }`}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        <SearchBar value={query} onChange={onQueryChange} theme={theme} />

        {!isSearching && (
          <TabBar
            activeTab={activeTab}
            onChange={onTabChange}
            counts={counts}
            theme={theme}
          />
        )}
      </div>
    </header>
  );
}