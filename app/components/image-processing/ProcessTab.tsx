/* eslint-disable @next/next/no-img-element */

import type {
  ImageMethod,
  MethodParams,
} from "@/app/types/image-processing";

type ProcessTabProps = {
  imageSrc: string;
  method: ImageMethod;
  params: MethodParams;
  processing: boolean;
  processedUrl: string | null;
  onParamChange: (key: string, value: number) => void;
  onProcess: () => void;
  onSave: () => void;
};

export function ProcessTab({
  imageSrc,
  method,
  params,
  processing,
  processedUrl,
  onParamChange,
  onProcess,
  onSave,
}: ProcessTabProps) {
  return (
    <div>
      {method.params.length > 0 && (
        <div
          style={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: 8,
            padding: 12,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: "#64748b",
              marginBottom: 8,
              textTransform: "uppercase",
            }}
          >
            Параметри
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {method.params.map((param) => (
              <div key={param.key} style={{ minWidth: 180 }}>
                <div
                  style={{
                    fontSize: 11,
                    marginBottom: 4,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{param.label}</span>
                  <span style={{ color: "#818cf8", fontWeight: 600 }}>
                    {params[param.key] ?? param.defaultValue}
                  </span>
                </div>
                <input
                  type="range"
                  min={param.min}
                  max={param.max}
                  step={param.step}
                  value={params[param.key] ?? param.defaultValue}
                  onChange={(event) =>
                    onParamChange(param.key, Number.parseFloat(event.target.value))
                  }
                  style={{ width: "100%" }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 8,
          padding: 12,
          marginBottom: 12,
          fontSize: 11,
          color: "#94a3b8",
        }}
      >
        <strong style={{ color: "#818cf8" }}>{method.name}</strong> — {method.desc}
      </div>

      <button
        type="button"
        onClick={onProcess}
        disabled={processing}
        style={{
          padding: "10px 24px",
          background: processing
            ? "#334155"
            : "linear-gradient(135deg, #4f46e5, #7c3aed)",
          border: "none",
          borderRadius: 8,
          color: "#fff",
          fontSize: 12,
          fontWeight: 600,
          cursor: processing ? "wait" : "pointer",
          marginBottom: 16,
          fontFamily: "inherit",
        }}
      >
        {processing ? "⏳ Обробка..." : "▶ Застосувати метод"}
      </button>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}>
          <div
            style={{
              fontSize: 10,
              color: "#64748b",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Оригінал
          </div>
          <img
            src={imageSrc}
            alt="original"
            style={{ width: "100%", borderRadius: 8, border: "1px solid #1e293b" }}
          />
        </div>
        {processedUrl && (
          <div style={{ flex: "1 1 280px" }}>
            <div
              style={{
                fontSize: 10,
                color: "#64748b",
                marginBottom: 6,
                textTransform: "uppercase",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Результат ({method.name})</span>
              <button
                type="button"
                onClick={onSave}
                style={{
                  color: "#818cf8",
                  cursor: "pointer",
                  fontSize: 10,
                }}
              >
                💾 Зберегти
              </button>
            </div>
            <img
              src={processedUrl}
              alt="processed"
              style={{ width: "100%", borderRadius: 8, border: "1px solid #1e293b" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
