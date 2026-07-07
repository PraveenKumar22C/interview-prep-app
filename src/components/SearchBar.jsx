import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange, theme }) {
  return (
    <div className="relative">
      <Search
        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
          theme === "dark" ? "text-slate-500" : "text-slate-400"
        }`}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search across every stack…"
        className={`w-full rounded-xl pl-10 pr-9 py-2.5 text-sm outline-none transition-colors ${
          theme === "dark"
            ? "bg-[#101625] border border-[#243049] text-white placeholder:text-slate-500"
            : "bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400"
        }`}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer ${
            theme === "dark"
              ? "text-slate-500 hover:text-white"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}