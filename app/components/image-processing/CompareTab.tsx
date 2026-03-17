import { HistogramCanvas } from "@/app/components/image-processing/HistogramCanvas";
import type { HistogramData } from "@/app/types/image-processing";

type CompareTabProps = {
  processedUrl: string | null;
  methodName: string;
  originalHistogram: HistogramData | null;
  processedHistogram: HistogramData | null;
};

export function CompareTab({
  processedUrl,
  methodName,
  originalHistogram,
  processedHistogram,
}: CompareTabProps) {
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
        Порівняння гістограм до та після обробки методом{" "}
        <strong style={{ color: "#818cf8" }}>{methodName}</strong>
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div
          style={{
            flex: "1 1 280px",
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: 8,
            padding: 12,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 8 }}>
            Оригінал
          </div>
          {originalHistogram && (
            <>
              <HistogramCanvas
                histogram={originalHistogram.lumHist}
                label="Яскравість"
              />
              <HistogramCanvas
                histogram={originalHistogram.rHist}
                label="Червоний (R)"
                color="#ef4444"
              />
              <HistogramCanvas
                histogram={originalHistogram.gHist}
                label="Зелений (G)"
                color="#22c55e"
              />
              <HistogramCanvas
                histogram={originalHistogram.bHist}
                label="Синій (B)"
                color="#3b82f6"
              />
            </>
          )}
        </div>
        <div
          style={{
            flex: "1 1 280px",
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: 8,
            padding: 12,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 8 }}>
            Результат
          </div>
          {processedHistogram && (
            <>
              <HistogramCanvas
                histogram={processedHistogram.lumHist}
                label="Яскравість"
              />
              <HistogramCanvas
                histogram={processedHistogram.rHist}
                label="Червоний (R)"
                color="#ef4444"
              />
              <HistogramCanvas
                histogram={processedHistogram.gHist}
                label="Зелений (G)"
                color="#22c55e"
              />
              <HistogramCanvas
                histogram={processedHistogram.bHist}
                label="Синій (B)"
                color="#3b82f6"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
