import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { DialogueFrame, StepDialogue } from "@/data/dialogues";

interface ComicSceneProps {
  dialogue: StepDialogue;
  stepId: number;
}

const moodColors: Record<string, { bg: string; border: string; tail: string }> = {
  neutral: { bg: "bg-card", border: "border-border/60", tail: "bg-card" },
  excited: { bg: "bg-primary/10", border: "border-primary/30", tail: "bg-primary/10" },
  thinking: { bg: "bg-accent/10", border: "border-accent/30", tail: "bg-accent/10" },
  warning: { bg: "bg-destructive/10", border: "border-destructive/30", tail: "bg-destructive/10" },
  confused: { bg: "bg-purple/10", border: "border-purple/30", tail: "bg-purple/10" },
};

const ComicScene = ({ dialogue, stepId }: ComicSceneProps) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [revealedText, setRevealedText] = useState<Record<number, string>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset when step changes
  const [prevStepId, setPrevStepId] = useState(stepId);
  if (stepId !== prevStepId) {
    setPrevStepId(stepId);
    setVisibleCount(0);
    setRevealedText({});
  }

  // Typewriter effect for the current frame
  useEffect(() => {
    if (visibleCount === 0) {
      // Show first frame after short delay
      const t = setTimeout(() => setVisibleCount(1), 600);
      return () => clearTimeout(t);
    }

    const currentFrameIdx = visibleCount - 1;
    const currentFrame = dialogue.frames[currentFrameIdx];
    if (!currentFrame) return;

    const fullText = currentFrame.speech;
    const revealed = revealedText[currentFrameIdx] || "";

    if (revealed.length < fullText.length) {
      // Typewriter: reveal characters one by one
      const speed = 22; // ms per character
      const timer = setTimeout(() => {
        setRevealedText((prev) => ({
          ...prev,
          [currentFrameIdx]: fullText.slice(0, (prev[currentFrameIdx] || "").length + 1),
        }));
      }, speed);
      return () => clearTimeout(timer);
    } else {
      // Current frame fully revealed, show next after a pause
      if (visibleCount < dialogue.frames.length) {
        const pauseTimer = setTimeout(() => {
          setVisibleCount((c) => c + 1);
        }, 800);
        return () => clearTimeout(pauseTimer);
      }
    }
  }, [visibleCount, revealedText, dialogue.frames, stepId]);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [visibleCount, revealedText]);

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col justify-end px-4 md:px-10 py-6 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full space-y-5">
        <AnimatePresence mode="popLayout">
          {dialogue.frames.slice(0, visibleCount).map((frame, index) => (
            <ComicPanel
              key={`${stepId}-${index}`}
              frame={frame}
              index={index}
              text={revealedText[index] || ""}
              isFullyRevealed={(revealedText[index] || "").length >= frame.speech.length}
            />
          ))}
        </AnimatePresence>

        {/* Thinking indicator before next frame */}
        {visibleCount > 0 && visibleCount < dialogue.frames.length && (revealedText[visibleCount - 1] || "").length >= dialogue.frames[visibleCount - 1].speech.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`flex items-center gap-2 ${
              dialogue.frames[visibleCount].side === "right" ? "justify-end mr-4" : "justify-start ml-4"
            }`}
          >
            <div className="text-2xl">
              {dialogue.frames[visibleCount].character}
            </div>
            <div className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary/60 border border-border/30">
              <motion.span animate={{ scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-primary/50" />
              <motion.span animate={{ scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-primary/50" />
              <motion.span animate={{ scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-primary/50" />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const ComicPanel = ({ frame, index, text, isFullyRevealed }: { frame: DialogueFrame; index: number; text: string; isFullyRevealed: boolean }) => {
  const isRight = frame.side === "right";
  const colors = moodColors[frame.mood || "neutral"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={`flex items-start gap-3 ${isRight ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Character */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 15 }}
        className="shrink-0 flex flex-col items-center gap-1"
      >
        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl ${colors.bg} border-2 ${colors.border} flex items-center justify-center text-4xl md:text-5xl shadow-lg comic-avatar`}>
          {frame.character}
        </div>
        <span className="text-[10px] font-bold text-muted-foreground tracking-wide uppercase mt-1">{frame.name}</span>
      </motion.div>

      {/* Comic dialogue box */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className={`relative flex-1 max-w-[85%] ${isRight ? "mr-1" : "ml-1"}`}
      >
        {/* Main bubble */}
        <div className={`relative px-5 py-4 rounded-2xl ${colors.bg} border-2 ${colors.border} comic-bubble`}>
          {/* Comic tail / pointer */}
          <div
            className={`absolute top-5 w-4 h-4 ${colors.bg} border-2 ${colors.border} rotate-45 ${
              isRight ? "-right-[9px] border-l-0 border-t-0" : "-left-[9px] border-r-0 border-b-0"
            }`}
          />
          {/* Cover tail inner edge */}
          <div
            className={`absolute top-4 w-4 h-6 ${colors.bg} ${
              isRight ? "right-0" : "left-0"
            }`}
          />

          <p className="text-[15px] leading-relaxed text-foreground relative z-10">
            {text}
            {!isFullyRevealed && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-0.5 h-4 bg-primary ml-0.5 align-middle"
              />
            )}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ComicScene;
