import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { StepActivity } from "@/data/activities";
import { CheckCircle2, XCircle, Zap, GripVertical, ArrowRight } from "lucide-react";
import { playCorrectSound, playIncorrectSound } from "@/lib/sounds";

interface StepActivityCardProps {
  activity: StepActivity;
  stepId: number;
}

const StepActivityCard = ({ activity, stepId }: StepActivityCardProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  // For ordering activity
  const [orderedItems, setOrderedItems] = useState<number[]>(() =>
    activity.type === "order" ? activity.options.map((_, i) => i) : []
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isCorrect =
    activity.type === "order"
      ? submitted && JSON.stringify(orderedItems) === JSON.stringify(activity.correctOrder)
      : submitted && selectedIndex === activity.correctIndex;

  const handleChoiceClick = (index: number) => {
    if (submitted) return;
    setSelectedIndex(index);
    setSubmitted(true);
    if (index === activity.correctIndex) playCorrectSound();
    else playIncorrectSound();
  };

  const handleOrderSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const orderCorrect = JSON.stringify(orderedItems) === JSON.stringify(activity.correctOrder);
    if (orderCorrect) playCorrectSound();
    else playIncorrectSound();
  };

  const moveItem = useCallback(
    (fromIdx: number, toIdx: number) => {
      if (submitted) return;
      setOrderedItems((prev) => {
        const next = [...prev];
        const [removed] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, removed);
        return next;
      });
    },
    [submitted]
  );

  // Reset when step changes
  const [prevStepId, setPrevStepId] = useState(stepId);
  if (stepId !== prevStepId) {
    setPrevStepId(stepId);
    setSelectedIndex(null);
    setSubmitted(false);
    setOrderedItems(activity.type === "order" ? activity.options.map((_, i) => i) : []);
    setDragIndex(null);
  }

  return (
    <div className="rounded-xl border border-border/50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-secondary/30 border-b border-border/30">
        <Zap className="w-4 h-4 text-accent" />
        <span className="text-xs font-semibold uppercase tracking-wider text-accent">
          Quick Activity
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* Question */}
        <p className="text-sm font-medium text-foreground leading-relaxed">{activity.question}</p>

        {/* Options */}
        {activity.type === "order" ? (
          <div className="space-y-2">
            {orderedItems.map((optionIdx, displayIdx) => {
              const isCorrectPosition =
                submitted && activity.correctOrder?.[displayIdx] === optionIdx;
              return (
                <motion.div
                  key={optionIdx}
                  layout
                  draggable={!submitted}
                  onDragStart={() => setDragIndex(displayIdx)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null && dragIndex !== displayIdx) {
                      moveItem(dragIndex, displayIdx);
                      setDragIndex(displayIdx);
                    }
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border text-sm transition-colors ${
                    submitted
                      ? isCorrectPosition
                        ? "border-teal/40 bg-teal/10"
                        : "border-destructive/30 bg-destructive/5"
                      : "border-border/50 bg-secondary/30 cursor-grab active:cursor-grabbing hover:bg-secondary/60"
                  }`}
                >
                  <GripVertical className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-xs font-mono text-muted-foreground w-5">{displayIdx + 1}.</span>
                  <span className="text-foreground/90">{activity.options[optionIdx]}</span>
                  {submitted && (
                    <span className="ml-auto shrink-0">
                      {isCorrectPosition ? (
                        <CheckCircle2 className="w-4 h-4 text-teal" />
                      ) : (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                    </span>
                  )}
                </motion.div>
              );
            })}
            {!submitted && (
              <button
                onClick={handleOrderSubmit}
                className="flex items-center gap-2 mt-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: "var(--gradient-primary)",
                  color: "hsl(var(--primary-foreground))",
                }}
              >
                Check My Order
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {submitted && !isCorrect && activity.correctOrder && (
              <div className="mt-2 px-3 py-2 rounded-lg bg-secondary/30 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1 font-semibold">Correct order:</p>
                {activity.correctOrder.map((optIdx, i) => (
                  <p key={i} className="text-xs text-foreground/70">
                    {i + 1}. {activity.options[optIdx]}
                  </p>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {activity.options.map((option, index) => {
              let optionStyle = "border-border/50 bg-secondary/30 hover:bg-secondary/60 cursor-pointer";
              if (submitted) {
                if (index === activity.correctIndex) {
                  optionStyle = "border-teal/40 bg-teal/10";
                } else if (index === selectedIndex) {
                  optionStyle = "border-destructive/30 bg-destructive/5";
                } else {
                  optionStyle = "border-border/30 bg-secondary/20 opacity-50";
                }
              }

              return (
                <motion.button
                  key={index}
                  onClick={() => handleChoiceClick(index)}
                  disabled={submitted}
                  whileHover={!submitted ? { scale: 1.01 } : undefined}
                  whileTap={!submitted ? { scale: 0.99 } : undefined}
                  className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-lg border text-sm text-left transition-colors ${optionStyle}`}
                >
                  <span className="text-xs font-mono text-muted-foreground mt-0.5 w-5 shrink-0">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="text-foreground/90 flex-1">{option}</span>
                  {submitted && index === activity.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                  )}
                  {submitted && index === selectedIndex && index !== activity.correctIndex && (
                    <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  )}
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Feedback */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`rounded-lg p-3.5 border ${
                isCorrect
                  ? "bg-teal/5 border-teal/20"
                  : "bg-accent/5 border-accent/20"
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-teal" />
                    <span className="text-xs font-bold text-teal uppercase tracking-wider">
                      Correct!
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-accent" />
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      Not quite — here's why
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{activity.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StepActivityCard;
