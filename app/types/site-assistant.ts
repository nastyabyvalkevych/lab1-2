export type AssistantEmotion =
  | "smile"
  | "wave"
  | "talk"
  | "point"
  | "excited";

export type AssistantPhase = "idle" | "playing" | "credits" | "done";

export type ScenarioStep = {
  id: string;
  text: string;
  duration: number;
  emotion: AssistantEmotion;
  audio: string;
};
