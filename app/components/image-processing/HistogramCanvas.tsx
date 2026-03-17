import { useEffect, useRef } from "react";

type HistogramCanvasProps = {
  histogram: number[];
  label: string;
  color?: string;
};

export function HistogramCanvas({
  histogram,
  label,
  color = "#94a3b8",
}: HistogramCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || histogram.length === 0) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const { width, height } = canvas;

    context.clearRect(0, 0, width, height);

    const maxValue = Math.max(...histogram);

    if (maxValue === 0) {
      return;
    }

    context.fillStyle = color;

    for (let index = 0; index < 256; index += 1) {
      const barHeight = (histogram[index] / maxValue) * height;

      context.fillRect(
        index * (width / 256),
        height - barHeight,
        Math.ceil(width / 256),
        barHeight
      );
    }
  }, [color, histogram]);

  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>{label}</div>
      <canvas
        ref={canvasRef}
        width={256}
        height={60}
        style={{
          width: "100%",
          height: 48,
          borderRadius: 4,
          background: "#0f172a",
        }}
      />
    </div>
  );
}
