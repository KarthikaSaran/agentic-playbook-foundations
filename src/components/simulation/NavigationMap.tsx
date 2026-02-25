import { motion } from "framer-motion";
import { steps } from "@/data/steps";
import { X } from "lucide-react";

const subStepLabels = ["Story", "Learn", "Insight", "Activity"];
const step20SubStepLabels = ["Story", "Revise"];

interface NavigationMapProps {
  isOpen: boolean;
  onClose: () => void;
  currentStep: number;
  currentSubStep: number;
  onNavigate: (step: number, subStep: number) => void;
}

const NavigationMap = ({ isOpen, onClose, currentStep, currentSubStep, onNavigate }: NavigationMapProps) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-card border border-border rounded-2xl shadow-2xl w-[95vw] max-w-3xl max-h-[80vh] overflow-y-auto p-5 md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">All Steps</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-2">
          {steps.map((s, i) => {
            const stepNum = i + 1;
            const isCurrentStep = stepNum === currentStep;

            return (
              <div key={s.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground w-5 text-right">{stepNum}</span>
                  <span className={`text-sm font-semibold ${isCurrentStep ? "text-primary" : stepNum < currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                    {s.conceptName}
                  </span>
                </div>
                <div className="flex items-center gap-1 ml-7">
                  {(stepNum === steps.length ? step20SubStepLabels : subStepLabels).map((label, si) => {
                    const isActive = isCurrentStep && si === currentSubStep;
                    const isPast = stepNum < currentStep || (isCurrentStep && si < currentSubStep);

                    return (
                      <button
                        key={si}
                        onClick={() => { onNavigate(stepNum, si); onClose(); }}
                        className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all hover:scale-105 ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : isPast
                            ? "bg-primary/10 text-primary/60 hover:bg-primary/20"
                            : "bg-muted/50 text-muted-foreground/50 hover:bg-muted hover:text-muted-foreground"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default NavigationMap;
