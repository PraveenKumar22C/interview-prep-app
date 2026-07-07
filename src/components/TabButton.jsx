export default function TabButton({ active, onClick, label, count, color, theme }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 whitespace-nowrap text-xs font-medium px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
        active
          ? ""
          : theme === "dark"
          ? "text-slate-400 border-[#1e2740] hover:border-[#2c3a5c] hover:text-slate-200"
          : "text-slate-600 border-slate-300 hover:border-slate-500 hover:text-slate-900"
      }`}
      style={
        active
          ? { backgroundColor: color + "26", borderColor: color + "80", color }
          : {}
      }
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
      <span className="text-[10px] opacity-70 font-mono-code">
        {count ?? 0}
      </span>
    </button>
  );
}