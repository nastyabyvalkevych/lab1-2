import { useState } from "react";

type Particle = {
  left: string;
  size: number;
  background: string;
  duration: number;
  delay: number;
};

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, index) => ({
    left: `${Math.random() * 100}%`,
    size: 3 + Math.random() * 4,
    background:
      index % 3 === 0 ? "#38bdf8" : index % 3 === 1 ? "#f472b6" : "#a78bfa",
    duration: 8 + Math.random() * 12,
    delay: Math.random() * 10,
  }));
}

export function Particles() {
  const [particles] = useState<Particle[]>(() => createParticles(15));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <style>{`
        @keyframes particle-float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-20px) rotate(360deg); opacity: 0; }
        }
      `}</style>
      {particles.map((particle, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: particle.left,
            width: particle.size,
            height: particle.size,
            background: particle.background,
            borderRadius: "50%",
            opacity: 0,
            animation: `particle-float ${particle.duration}s linear infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
