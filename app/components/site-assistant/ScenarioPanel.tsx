import { useState } from "react";

import { SCENARIO } from "@/app/components/site-assistant/data";

export function ScenarioPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        position: "absolute",
        right: 16,
        top: 56,
        zIndex: 15,
      }}
    >
      <button
        onClick={() => setOpen((currentOpen) => !currentOpen)}
        style={{
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid #1e3a5f",
          borderRadius: 8,
          color: "#94a3b8",
          padding: "6px 12px",
          cursor: "pointer",
          fontSize: 11,
          fontFamily: "'Nunito', sans-serif",
        }}
      >
        {open ? "✕ Закрити" : "📋 Сценарій"}
      </button>

      {open && (
        <div
          style={{
            marginTop: 8,
            background: "rgba(15, 23, 42, 0.95)",
            border: "1px solid #1e3a5f",
            borderRadius: 12,
            padding: 16,
            width: 300,
            backdropFilter: "blur(10px)",
            maxHeight: 400,
            overflow: "auto",
          }}
        >
          <div
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 12,
              color: "#38bdf8",
              marginBottom: 12,
              fontWeight: 700,
            }}
          >
            СЦЕНАРІЙ АНІМАЦІЇ
          </div>
          {SCENARIO.map((step, index) => (
            <div
              key={step.id}
              style={{
                padding: "8px 0",
                borderBottom:
                  index < SCENARIO.length - 1 ? "1px solid #1e293b" : "none",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#f472b6",
                  fontWeight: 700,
                  marginBottom: 2,
                }}
              >
                КРОК {index + 1} · {step.emotion.toUpperCase()}
              </div>
              <div style={{ fontSize: 12, color: "#cbd5e1" }}>{step.text}</div>
              <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>
                🔊 «{step.audio}» · {step.duration / 1000}с
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
