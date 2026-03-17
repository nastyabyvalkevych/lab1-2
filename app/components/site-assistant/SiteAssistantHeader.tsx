type SiteAssistantHeaderProps = {
  audioEnabled: boolean;
  onToggleAudio: () => void;
};

export function SiteAssistantHeader({
  audioEnabled,
  onToggleAudio,
}: SiteAssistantHeaderProps) {
  return (
    <header
      style={{
        padding: "14px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(56, 189, 248, 0.15)",
        position: "relative",
        zIndex: 10,
        backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            fontFamily: "'Orbitron', monospace",
            fontWeight: 900,
            fontSize: 18,
            background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          HELPER.2D
        </div>
        <div
          style={{
            fontSize: 10,
            color: "#64748b",
            padding: "3px 8px",
            border: "1px solid #1e3a5f",
            borderRadius: 4,
            fontFamily: "monospace",
          }}
        >
          Лаб 3,4
        </div>
      </div>

      <button
        onClick={onToggleAudio}
        style={{
          background: "none",
          border: "1px solid #1e3a5f",
          borderRadius: 6,
          color: audioEnabled ? "#38bdf8" : "#475569",
          padding: "6px 12px",
          cursor: "pointer",
          fontSize: 12,
          fontFamily: "inherit",
        }}
      >
        {audioEnabled ? "🔊 Звук" : "🔇 Тихо"}
      </button>
    </header>
  );
}
