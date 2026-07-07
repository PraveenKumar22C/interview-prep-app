import TabButton from "./TabButton.jsx";
import { CATEGORIES } from "../constants/categories.js";

export default function TabBar({ activeTab, onChange, counts, theme }) {
  return (
    <div className="flex gap-1.5 mt-4 overflow-x-auto pb-1 -mb-1">
      <TabButton
        theme={theme}
        active={activeTab === "all"}
        onClick={() => onChange("all")}
        label="All"
        count={counts.all}
        color="#818cf8"
      />
      {CATEGORIES.map((c) => (
        <TabButton
          key={c.key}
          theme={theme}
          active={activeTab === c.key}
          onClick={() => onChange(c.key)}
          label={c.label}
          count={counts[c.key]}
          color={c.color}
        />
      ))}
    </div>
  );
}