type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          style={{
            width: index <= current ? 28 : 16,
            height: 4,
            borderRadius: 2,
            background: index <= current ? "#38bdf8" : "#1e3a5f",
            transition: "all 0.4s ease",
          }}
        />
      ))}
    </div>
  );
}
