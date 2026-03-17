import { ProgressBar } from "@/app/components/site-assistant/ProgressBar";
import type { AssistantPhase } from "@/app/types/site-assistant";

type SiteAssistantControlsProps = {
  phase: AssistantPhase;
  stepIdx: number;
  totalSteps: number;
  currentStepId?: string;
  onPlay: () => void;
  onReset: () => void;
};

export function SiteAssistantControls({
  phase,
  stepIdx,
  totalSteps,
  currentStepId,
  onPlay,
  onReset,
}: SiteAssistantControlsProps) {
  return (
    <div
      style={{
        padding: "16px 24px",
        borderTop: "1px solid rgba(56, 189, 248, 0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        position: "relative",
        zIndex: 10,
        backdropFilter: "blur(10px)",
      }}
    >
      {phase === "idle" && (
        <button
          onClick={onPlay}
          style={{
            background: "linear-gradient(135deg, #0e7490, #0284c7)",
            border: "none",
            borderRadius: 12,
            color: "#fff",
            padding: "12px 32px",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Nunito', sans-serif",
            boxShadow: "0 4px 20px rgba(56, 189, 248, 0.3)",
            transition: "all 0.2s",
          }}
        >
          ▶ Запустити анімацію
        </button>
      )}

      {phase === "playing" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <ProgressBar current={stepIdx} total={totalSteps} />
          <div style={{ fontSize: 11, color: "#64748b" }}>
            Крок {stepIdx + 1} з {totalSteps} · {currentStepId}
          </div>
        </div>
      )}

      {(phase === "credits" || phase === "done") && (
        <button
          onClick={onReset}
          style={{
            background: "linear-gradient(135deg, #6d28d9, #7c3aed)",
            border: "none",
            borderRadius: 12,
            color: "#fff",
            padding: "12px 32px",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Nunito', sans-serif",
            boxShadow: "0 4px 20px rgba(139, 92, 246, 0.3)",
          }}
        >
          🔄 Переглянути знову
        </button>
      )}
    </div>
  );
}
