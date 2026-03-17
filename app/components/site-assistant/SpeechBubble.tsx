import { useEffect, useState } from "react";

type SpeechBubbleProps = {
  text: string;
  visible: boolean;
};

export function SpeechBubble({ text, visible }: SpeechBubbleProps) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!visible || !text) {
      return;
    }

    let index = 0;
    const intervalId = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(intervalId);
      }
    }, 35);

    return () => window.clearInterval(intervalId);
  }, [text, visible]);

  if (!visible) {
    return null;
  }

  const typing = displayed.length < text.length;

  return (
    <div
      style={{
        position: "relative",
        background: "linear-gradient(135deg, #0f2942, #1a3a5c)",
        border: "1.5px solid #38bdf8",
        borderRadius: 16,
        padding: "16px 20px",
        maxWidth: 340,
        fontSize: 15,
        lineHeight: 1.5,
        color: "#e0f2fe",
        fontFamily: "'Nunito', sans-serif",
        boxShadow: "0 4px 24px rgba(56, 189, 248, 0.15)",
        animation: "fadeIn 0.4s ease-out",
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes cursorBlink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
      {displayed}
      {typing && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 16,
            background: "#38bdf8",
            marginLeft: 2,
            verticalAlign: "text-bottom",
            animation: "cursorBlink 0.6s infinite",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          bottom: -10,
          left: 40,
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderTop: "10px solid #1a3a5c",
        }}
      />
    </div>
  );
}
