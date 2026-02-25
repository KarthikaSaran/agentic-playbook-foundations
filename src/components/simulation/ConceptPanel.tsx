import { motion, AnimatePresence } from "framer-motion";
import type { StepData } from "@/data/steps";
import { stepActivities } from "@/data/activities";
import { BookOpen, Lightbulb, Sparkles, AlertCircle } from "lucide-react";
import StepActivityCard from "./StepActivityCard";
import SummaryPanel from "./SummaryPanel";

interface ConceptPanelProps {
  step: StepData;
  subStep: number;
  direction: number;
}

const ConceptPanel = ({ step, subStep, direction }: ConceptPanelProps) => {
  // Step 20 is the summary — render dedicated panel on subStep 1
  if (step.id === 20 && subStep === 1) {
    return <SummaryPanel />;
  }

  return (
    <div className="h-full overflow-y-auto px-6 md:px-8 py-6 md:py-8 space-y-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${step.id}-${subStep}`}
          initial={{ opacity: 0, y: direction > 0 ? 30 : -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: direction > 0 ? -30 : 30 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-6 max-w-2xl mx-auto"
        >
          {/* Header */}
          <div>
            <p className="text-xs font-mono text-muted-foreground mb-1">CONCEPT #{step.id}</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {step.conceptName}
            </h2>
          </div>

          {/* Sub-step 0: Comic scene placeholder */}
          {subStep === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-5">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-7xl"
              >
                {step.sceneEmoji}
              </motion.div>
              <div className="space-y-2">
                <p className="text-xl font-semibold gradient-text-primary">{step.title}</p>
                <p className="text-sm text-muted-foreground max-w-xs">Follow the conversation to discover this concept...</p>
              </div>
            </div>
          )}

          {/* Sub-step 1: Definition + Analogy */}
          {subStep === 1 && (
            <>
              <div className="bg-secondary/50 rounded-2xl p-5 border border-border/50 space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Definition</span>
                </div>
                <p className="text-[15px] text-foreground/90 leading-relaxed">{step.definition}</p>
              </div>
              <div className="bg-secondary/50 rounded-2xl p-5 border border-border/50 space-y-3">
                <div className="flex items-center gap-2 text-accent">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Analogy</span>
                </div>
                <p className="text-[15px] text-foreground/80 leading-relaxed italic">"{step.analogy}"</p>
              </div>
            </>
          )}

          {/* Sub-step 2: Key Insight + Why It Matters */}
          {subStep === 2 && (
            <>
              <div className="bg-primary/5 rounded-2xl p-5 border border-primary/20 space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Lightbulb className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Key Insight</span>
                </div>
                <p className="text-[15px] text-foreground/90 leading-relaxed font-medium">{step.keyInsight}</p>
              </div>
              <div className="bg-secondary/30 rounded-2xl p-5 border border-border/30 space-y-3">
                <div className="flex items-center gap-2 text-teal">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Why This Matters</span>
                </div>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{step.whyItMatters}</p>
              </div>
            </>
          )}

          {/* Sub-step 3: Activity - full screen */}
          {subStep === 3 && stepActivities[step.id - 1] && (
            <div className="py-4">
              <StepActivityCard
                activity={stepActivities[step.id - 1]}
                stepId={step.id}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ConceptPanel;
