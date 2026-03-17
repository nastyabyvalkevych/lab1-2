"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Particles } from "@/app/components/site-assistant/Particles";
import { ScenarioPanel } from "@/app/components/site-assistant/ScenarioPanel";
import { SCENARIO } from "@/app/components/site-assistant/data";
import { SiteAssistantControls } from "@/app/components/site-assistant/SiteAssistantControls";
import { SiteAssistantHeader } from "@/app/components/site-assistant/SiteAssistantHeader";
import { SiteAssistantStage } from "@/app/components/site-assistant/SiteAssistantStage";
import type {
  AssistantEmotion,
  AssistantPhase,
} from "@/app/types/site-assistant";

export default function SiteAssistantPage() {
  const [phase, setPhase] = useState<AssistantPhase>("idle");
  const [stepIdx, setStepIdx] = useState(-1);
  const [botVisible, setBotVisible] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const timeoutIdsRef = useRef<number[]>([]);
  const currentStep =
    stepIdx >= 0 && stepIdx < SCENARIO.length ? SCENARIO[stepIdx] : null;
  const emotion: AssistantEmotion = currentStep?.emotion ?? "smile";
  const bubbleText = currentStep?.text ?? "";

  const clearScenarioTimeouts = useCallback(() => {
    timeoutIdsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    timeoutIdsRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((callback: () => void, delay: number) => {
    const timeoutId = window.setTimeout(() => {
      timeoutIdsRef.current = timeoutIdsRef.current.filter(
        (currentId) => currentId !== timeoutId,
      );
      callback();
    }, delay);

    timeoutIdsRef.current.push(timeoutId);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!audioEnabled || !window.speechSynthesis) {
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "uk-UA";
      utterance.rate = 0.95;
      utterance.pitch = 1.1;

      const ukrainianVoice = window.speechSynthesis
        .getVoices()
        .find((voice) => voice.lang.startsWith("uk"));

      if (ukrainianVoice) {
        utterance.voice = ukrainianVoice;
      }

      window.speechSynthesis.speak(utterance);
    },
    [audioEnabled],
  );

  const playScenario = useCallback(() => {
    if (phase === "playing") {
      return;
    }

    clearScenarioTimeouts();
    window.speechSynthesis?.cancel();
    setPhase("playing");
    setStepIdx(0);
    setBotVisible(true);
    setBubbleVisible(true);
    setShowCredits(false);
  }, [clearScenarioTimeouts, phase]);

  const reset = useCallback(() => {
    window.speechSynthesis?.cancel();
    clearScenarioTimeouts();
    setPhase("idle");
    setStepIdx(-1);
    setBotVisible(false);
    setBubbleVisible(false);
    setShowCredits(false);
  }, [clearScenarioTimeouts]);

  useEffect(() => {
    if (phase !== "playing" || stepIdx < 0 || stepIdx >= SCENARIO.length) {
      return;
    }

    const step = SCENARIO[stepIdx];
    speak(step.audio);

    scheduleTimeout(() => {
      setBubbleVisible(false);

      scheduleTimeout(() => {
        if (stepIdx < SCENARIO.length - 1) {
          setBubbleVisible(true);
          setStepIdx((currentStepIdx) => currentStepIdx + 1);
          return;
        }

        setBotVisible(false);
        scheduleTimeout(() => {
          setShowCredits(true);
          setPhase("credits");
        }, 800);
      }, 400);
    }, step.duration);

    return clearScenarioTimeouts;
  }, [clearScenarioTimeouts, phase, scheduleTimeout, speak, stepIdx]);

  useEffect(() => {
    window.speechSynthesis?.getVoices();

    const handleVoicesChanged = () => {
      window.speechSynthesis?.getVoices();
    };

    window.speechSynthesis?.addEventListener?.(
      "voiceschanged",
      handleVoicesChanged,
    );

    return () =>
      window.speechSynthesis?.removeEventListener?.(
        "voiceschanged",
        handleVoicesChanged,
      );
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Nunito', sans-serif",
        background:
          "radial-gradient(ellipse at 30% 20%, #0a1930 0%, #020617 50%, #0a0a1a 100%)",
        color: "#e0f2fe",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Orbitron:wght@500;700;900&display=swap');
      `}</style>

      <Particles />

      <SiteAssistantHeader
        audioEnabled={audioEnabled}
        onToggleAudio={() => setAudioEnabled((enabled) => !enabled)}
      />

      <SiteAssistantStage
        showCredits={showCredits}
        bubbleText={bubbleText}
        bubbleVisible={bubbleVisible}
        emotion={emotion}
        botVisible={botVisible}
      />

      <SiteAssistantControls
        phase={phase}
        stepIdx={stepIdx}
        totalSteps={SCENARIO.length}
        currentStepId={SCENARIO[stepIdx]?.id}
        onPlay={playScenario}
        onReset={reset}
      />

      <ScenarioPanel />
    </div>
  );
}
