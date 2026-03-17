import type { AssistantEmotion } from "@/app/types/site-assistant";

type BotCharacterProps = {
  emotion: AssistantEmotion;
  visible: boolean;
};

export function BotCharacter({ emotion, visible }: BotCharacterProps) {
  const eyeAnim = emotion === "talk" || emotion === "excited";
  const waving = emotion === "wave";
  const pointing = emotion === "point";

  return (
    <svg
      viewBox="0 0 200 260"
      width="200"
      height="260"
      style={{
        transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: visible
          ? "scale(1) translateY(0px)"
          : "scale(0.3) translateY(80px)",
        opacity: visible ? 1 : 0,
        filter: visible
          ? "drop-shadow(0 8px 24px rgba(56, 189, 248, 0.3))"
          : "none",
      }}
    >
      <style>{`
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes blink { 0%,42%,44%,100% { ry: 8; } 43% { ry: 1; } }
        @keyframes wave-hand { 0%,100% { transform: rotate(0deg); } 25% { transform: rotate(-20deg); } 50% { transform: rotate(15deg); } 75% { transform: rotate(-10deg); } }
        @keyframes mouth-talk { 0%,100% { ry: 4; } 50% { ry: 8; } }
        @keyframes glow-pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 0.8; } }
        @keyframes point-arm { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-30deg); } }
      `}</style>

      <g style={{ animation: "float 3s ease-in-out infinite" }}>
        <rect
          x="60"
          y="110"
          width="80"
          height="90"
          rx="20"
          fill="#1e3a5f"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        <rect
          x="70"
          y="120"
          width="60"
          height="30"
          rx="8"
          fill="#0c4a6e"
          opacity="0.6"
        />

        <circle
          cx="100"
          cy="155"
          r="6"
          fill="#38bdf8"
          style={{ animation: "glow-pulse 2s ease-in-out infinite" }}
        />

        <rect
          x="55"
          y="30"
          width="90"
          height="75"
          rx="22"
          fill="#1e3a5f"
          stroke="#38bdf8"
          strokeWidth="2"
        />

        <line
          x1="100"
          y1="30"
          x2="100"
          y2="12"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="10"
          r="5"
          fill="#f472b6"
          style={{ animation: "glow-pulse 1.5s ease-in-out infinite" }}
        />

        <ellipse
          cx="80"
          cy="60"
          rx="10"
          ry="8"
          fill="#38bdf8"
          style={{
            animation: eyeAnim ? "blink 3s infinite" : "blink 4s infinite",
          }}
        />
        <ellipse
          cx="120"
          cy="60"
          rx="10"
          ry="8"
          fill="#38bdf8"
          style={{
            animation: eyeAnim ? "blink 3s infinite" : "blink 4s infinite",
          }}
        />

        <circle cx="82" cy="60" r="4" fill="#0f172a" />
        <circle cx="122" cy="60" r="4" fill="#0f172a" />
        <circle cx="83" cy="58" r="1.5" fill="#fff" />
        <circle cx="123" cy="58" r="1.5" fill="#fff" />

        {emotion === "talk" ? (
          <ellipse
            cx="100"
            cy="85"
            rx="12"
            ry="6"
            fill="#0c4a6e"
            style={{ animation: "mouth-talk 0.4s infinite" }}
          />
        ) : emotion === "excited" ? (
          <path
            d="M82 80 Q100 100 118 80"
            stroke="#38bdf8"
            strokeWidth="2.5"
            fill="none"
          />
        ) : (
          <path
            d="M85 82 Q100 92 115 82"
            stroke="#38bdf8"
            strokeWidth="2"
            fill="none"
          />
        )}

        <g
          style={{
            transformOrigin: "60px 130px",
            animation: waving ? "wave-hand 0.8s ease-in-out infinite" : "none",
          }}
        >
          <rect
            x="30"
            y="120"
            width="30"
            height="14"
            rx="7"
            fill="#1e3a5f"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          {waving && (
            <circle
              cx="28"
              cy="127"
              r="8"
              fill="#1e3a5f"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
          )}
        </g>

        <g
          style={{
            transformOrigin: "140px 130px",
            animation: pointing
              ? "point-arm 1.5s ease-in-out infinite"
              : "none",
          }}
        >
          <rect
            x="140"
            y="120"
            width="30"
            height="14"
            rx="7"
            fill="#1e3a5f"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          {pointing && (
            <>
              <circle cx="175" cy="127" r="3" fill="#f472b6" />
              <line
                x1="175"
                y1="127"
                x2="190"
                y2="115"
                stroke="#f472b6"
                strokeWidth="2"
              />
            </>
          )}
        </g>

        <rect
          x="72"
          y="200"
          width="18"
          height="25"
          rx="6"
          fill="#1e3a5f"
          stroke="#38bdf8"
          strokeWidth="1.5"
        />
        <rect
          x="110"
          y="200"
          width="18"
          height="25"
          rx="6"
          fill="#1e3a5f"
          stroke="#38bdf8"
          strokeWidth="1.5"
        />

        <rect
          x="66"
          y="222"
          width="28"
          height="10"
          rx="5"
          fill="#0c4a6e"
          stroke="#38bdf8"
          strokeWidth="1"
        />
        <rect
          x="106"
          y="222"
          width="28"
          height="10"
          rx="5"
          fill="#0c4a6e"
          stroke="#38bdf8"
          strokeWidth="1"
        />

        {emotion === "excited" && (
          <>
            <circle
              cx="55"
              cy="50"
              r="3"
              fill="#fbbf24"
              style={{ animation: "glow-pulse 0.5s infinite" }}
            />
            <circle
              cx="145"
              cy="45"
              r="2.5"
              fill="#f472b6"
              style={{ animation: "glow-pulse 0.7s infinite" }}
            />
            <circle
              cx="150"
              cy="65"
              r="2"
              fill="#34d399"
              style={{ animation: "glow-pulse 0.6s infinite" }}
            />
          </>
        )}
      </g>
    </svg>
  );
}
