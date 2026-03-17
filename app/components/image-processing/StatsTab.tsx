import type { ImageStats } from "@/app/types/image-processing";

type StatsCardProps = {
  title: string;
  stats: ImageStats;
};

type StatsTabProps = {
  processedUrl: string | null;
  originalStats: ImageStats | null;
  processedStats: ImageStats | null;
};

function StatsCard({ title, stats }: StatsCardProps) {
  const rows: Array<[string, string]> = [
    ["Розмір", `${stats.width} × ${stats.height}`],
    ["Середнє R", stats.meanR],
    ["Середнє G", stats.meanG],
    ["Середнє B", stats.meanB],
    ["Середня яскравість", stats.meanLum],
    ["Стандартне відхилення", stats.stdDev],
    ["Ентропія", stats.entropy],
  ];

  return (
    <div
      style={{
        flex: "1 1 260px",
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: 8,
        padding: 16,
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>{title}</div>
      <table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse" }}>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} style={{ borderBottom: "1px solid #1e293b" }}>
              <td style={{ padding: "6px 0", color: "#64748b" }}>{label}</td>
              <td
                style={{
                  padding: "6px 0",
                  textAlign: "right",
                  fontWeight: 600,
                  color: "#818cf8",
                }}
              >
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatsTab({
  processedUrl,
  originalStats,
  processedStats,
}: StatsTabProps) {
  if (!processedUrl) {
    return (
      <div style={{ color: "#475569", fontSize: 12, padding: 24, textAlign: "center" }}>
        Спочатку застосуйте метод обробки на вкладці &quot;Обробка&quot;
      </div>
    );
  }

  return (
    <div>
      <div style={{ fontSize: 12, marginBottom: 12, color: "#94a3b8" }}>
        Статистичні характеристики зображення
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {originalStats && <StatsCard title="Оригінал" stats={originalStats} />}
        {processedStats && <StatsCard title="Результат" stats={processedStats} />}
      </div>
    </div>
  );
}
