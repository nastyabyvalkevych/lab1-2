import type { ChangeEventHandler } from "react";

type ImageProcessingHeaderProps = {
  onUpload: ChangeEventHandler<HTMLInputElement>;
};

export function ImageProcessingHeader({
  onUpload,
}: ImageProcessingHeaderProps) {
  return (
    <header
      style={{
        padding: "16px 24px",
        borderBottom: "1px solid #1e293b",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "linear-gradient(135deg, #818cf8, #c084fc)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          IP
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            Image Processing Lab
          </div>
          <div style={{ fontSize: 10, color: "#64748b" }}>
            Лабораторні роботи №1,2 · Комп&apos;ютерна графіка
          </div>
        </div>
      </div>
      <label
        style={{
          padding: "8px 16px",
          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 600,
          transition: "all 0.2s",
        }}
      >
        + Завантажити зображення
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={onUpload}
          style={{ display: "none" }}
        />
      </label>
    </header>
  );
}
