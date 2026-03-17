import { BotCharacter } from "@/app/components/site-assistant/BotCharacter";
import { CreditsRoll } from "@/app/components/site-assistant/CreditsRoll";
import { SpeechBubble } from "@/app/components/site-assistant/SpeechBubble";
import type { AssistantEmotion } from "@/app/types/site-assistant";

type SiteAssistantStageProps = {
  showCredits: boolean;
  bubbleText: string;
  bubbleVisible: boolean;
  emotion: AssistantEmotion;
  botVisible: boolean;
};

export function SiteAssistantStage({
  showCredits,
  bubbleText,
  bubbleVisible,
  emotion,
  botVisible,
}: SiteAssistantStageProps) {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {showCredits && <CreditsRoll />}

      {!showCredits && (
        <>
          <div
            style={{
              minHeight: 100,
              display: "flex",
              alignItems: "flex-end",
              marginBottom: 8,
            }}
          >
            <SpeechBubble
              key={bubbleText}
              text={bubbleText}
              visible={bubbleVisible}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              minHeight: 260,
            }}
          >
            <BotCharacter emotion={emotion} visible={botVisible} />
          </div>

          {botVisible && (
            <div
              style={{
                width: 160,
                height: 20,
                background:
                  "radial-gradient(ellipse, rgba(56, 189, 248, 0.3), transparent)",
                borderRadius: "50%",
                marginTop: -10,
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
