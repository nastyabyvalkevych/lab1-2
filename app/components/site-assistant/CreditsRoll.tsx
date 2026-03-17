import { useEffect, useState } from "react";

import { CREDITS } from "@/app/components/site-assistant/data";

type Star = {
  left: string;
  top: string;
  opacity: number;
  duration: number;
};

function createStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    opacity: Math.random() * 0.6 + 0.2,
    duration: 2 + Math.random() * 3,
  }));
}

export function CreditsRoll() {
  const [offset, setOffset] = useState(0);
  const [stars] = useState<Star[]>(() => createStars(30));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setOffset((prev) => prev + 0.8);
    }, 30);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse at center, #0a1628 0%, #020617 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        zIndex: 20,
      }}
    >
      {stars.map((star, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            width: 2,
            height: 2,
            borderRadius: "50%",
            background: "#fff",
            opacity: star.opacity,
            left: star.left,
            top: star.top,
            animation: `glow-pulse ${star.duration}s infinite`,
          }}
        />
      ))}

      <div
        style={{
          transform: `translateY(${500 - offset}px)`,
          textAlign: "center",
          fontFamily: "'Nunito', sans-serif",
          transition: "none",
        }}
      >
        {CREDITS.map((line, index) => (
          <div
            key={index}
            style={{
              fontSize: line.includes("═")
                ? 14
                : line.startsWith("—")
                  ? 13
                  : 16,
              color: line.includes("═")
                ? "#38bdf8"
                : line.startsWith("—")
                  ? "#f472b6"
                  : "#e0f2fe",
              fontWeight:
                line.startsWith("—") || line === "ПОМІЧНИК САЙТУ" ? 700 : 400,
              letterSpacing:
                line === "ПОМІЧНИК САЙТУ" ? 4 : line.startsWith("—") ? 2 : 0,
              marginBottom: line === "" ? 20 : 8,
            textTransform: line.startsWith("—") ? "uppercase" : "none",
              fontFamily:
                line === "ПОМІЧНИК САЙТУ"
                  ? "'Orbitron', monospace"
                  : "'Nunito', sans-serif",
            }}
          >
            {line}
          </div>
        ))}
      </div>

      <style>{`@keyframes glow-pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }`}</style>
    </div>
  );
}
