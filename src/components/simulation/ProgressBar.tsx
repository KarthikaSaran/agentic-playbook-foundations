import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  conceptName: string;
  onStepClick: (step: number) => void;
}

const ProgressBar = ({ currentStep, totalSteps, stepTitle, conceptName, onStepClick }: ProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="flex items-center gap-4 px-6 py-3 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-mono text-muted-foreground">STEP</span>
        <span className="text-sm font-bold text-primary font-mono">{currentStep}</span>
        <span className="text-xs text-muted-foreground font-mono">/ {totalSteps}</span>
      </div>

      <div className="flex-1 relative h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: "var(--gradient-primary)" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {/* Step dots */}
        <div className="absolute inset-0 flex items-center justify-between px-0">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <button
              key={i}
              onClick={() => onStepClick(i + 1)}
              className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-150 ${
                i + 1 === currentStep
                  ? "step-dot-active"
                  : i + 1 < currentStep
                  ? "step-dot-complete"
                  : "step-dot-pending"
              }`}
              title={`Step ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="shrink-0 text-right hidden sm:block">
        <p className="text-xs text-muted-foreground">{stepTitle}</p>
        <p className="text-xs font-semibold text-primary">{conceptName}</p>
      </div>
    </div>
  );
};

export default ProgressBar;
