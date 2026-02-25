import { motion, AnimatePresence } from "framer-motion";
import { conceptSummary } from "@/data/steps";
import { X, BookMarked } from "lucide-react";

interface GlossaryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentStep: number;
  onGoToStep: (step: number) => void;
}

const GlossaryPanel = ({ isOpen, onClose, currentStep, onGoToStep }: GlossaryPanelProps) => {
  const unlockedConcepts = conceptSummary.filter((c) => c.step <= currentStep);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-card border-r border-border z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">Glossary</h3>
              </div>
              <button onClick={onClose} className="p-1 rounded-md hover:bg-secondary transition-colors">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
              {unlockedConcepts.map((c) => (
                <button
                  key={c.step}
                  onClick={() => { onGoToStep(c.step); onClose(); }}
                  className={`glossary-item w-full text-left px-3 py-3 rounded-lg transition-colors ${
                    c.step === currentStep ? "bg-primary/10 border-primary/20" : ""
                  }`}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-muted-foreground">#{c.step}</span>
                    <span className="text-sm font-semibold text-foreground">{c.concept}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{c.oneLiner}</p>
                </button>
              ))}

              {currentStep < conceptSummary.length && (
                <div className="px-3 py-3 mt-2">
                  <p className="text-xs text-muted-foreground/50 italic">
                    {conceptSummary.length - currentStep} more concepts to unlock...
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GlossaryPanel;
