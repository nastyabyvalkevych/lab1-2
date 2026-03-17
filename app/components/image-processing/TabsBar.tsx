import type { TabKey } from "@/app/types/image-processing";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "process", label: "Обробка" },
  { key: "compare", label: "Порівняння" },
  { key: "stats", label: "Статистика" },
];

type TabsBarProps = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
};

export function TabsBar({ activeTab, onTabChange }: TabsBarProps) {
  return (
    <div style={{ display: "flex", borderBottom: "1px solid #1e293b", padding: "0 16px" }}>
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onTabChange(tab.key)}
          style={{
            padding: "10px 16px",
            fontSize: 12,
            cursor: "pointer",
            borderBottom:
              activeTab === tab.key
                ? "2px solid #818cf8"
                : "2px solid transparent",
            color: activeTab === tab.key ? "#e2e8f0" : "#64748b",
            fontWeight: activeTab === tab.key ? 600 : 400,
            transition: "all 0.15s",
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
