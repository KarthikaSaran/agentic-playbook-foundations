import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { steps } from "@/data/steps";
import { stepDialogues } from "@/data/dialogues";
import StepScene from "@/components/simulation/StepScene";
import ComicScene from "@/components/simulation/ComicScene";
import ConceptPanel from "@/components/simulation/ConceptPanel";
import GlossaryPanel from "@/components/simulation/GlossaryPanel";
import NavigationMap from "@/components/simulation/NavigationMap";
import { ChevronLeft, ChevronRight, BookMarked, Map } from "lucide-react";
import { playSubStepTransition, playAccomplishmentSound, playPrevSound } from "@/lib/sounds";

const SUB_STEPS_PER_STEP = 4; // 0=comic, 1=definition, 2=insight, 3=activity
const STEP_20_SUB_STEPS = 2; // 0=comic(story), 1=summary(revise)

const Index = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [navMapOpen, setNavMapOpen] = useState(false);

  const step = currentStep > 0 ? steps[currentStep - 1] : null;
  const dialogue = currentStep > 0 ? stepDialogues[currentStep - 1] : null;

  const goToStep = useCallback((target: number, targetSubStep = 0) => {
    setDirection(target > currentStep ? 1 : -1);
    setCurrentStep(target);
    setSubStep(targetSubStep);
  }, [currentStep]);

  const next = useCallback(() => {
    if (currentStep === 0) {
      setDirection(1);
      setCurrentStep(1);
      setSubStep(0);
      playSubStepTransition();
      return;
    }
    const maxSub = currentStep === steps.length ? STEP_20_SUB_STEPS : SUB_STEPS_PER_STEP;
    if (subStep < maxSub - 1) {
      setDirection(1);
      setSubStep((s) => s + 1);
      playSubStepTransition();
    } else if (currentStep < steps.length) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
      setSubStep(0);
      playAccomplishmentSound();
    }
  }, [currentStep, subStep]);

  const prev = useCallback(() => {
    if (currentStep === 0) return;
    playPrevSound();
    if (subStep > 0) {
      setDirection(-1);
      setSubStep((s) => s - 1);
    } else if (currentStep > 1) {
      const prevStep = currentStep - 1;
      const prevMaxSub = prevStep === steps.length ? STEP_20_SUB_STEPS : SUB_STEPS_PER_STEP;
      setDirection(-1);
      setCurrentStep((s) => s - 1);
      setSubStep(prevMaxSub - 1);
    } else {
      setDirection(-1);
      setCurrentStep(0);
      setSubStep(0);
    }
  }, [currentStep, subStep]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const isLastStep = currentStep === steps.length;
  const maxSubStep = isLastStep ? STEP_20_SUB_STEPS : SUB_STEPS_PER_STEP;
  const isLastSubOfLastStep = isLastStep && subStep === maxSubStep - 1;

  const getNextLabel = () => {
    const max = isLastStep ? STEP_20_SUB_STEPS : SUB_STEPS_PER_STEP;
    if (subStep < max - 1) return "Continue";
    if (isLastStep) return "Continue";
    return "Next Step";
  };

  const subStepLabels = isLastStep ? ["Story", "Revise"] : ["Story", "Learn", "Insight", "Activity"];

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      {/* Minimal top bar with step info */}
      {step && (
        <div className="flex items-center justify-between px-4 md:px-6 py-2 bg-card/60 backdrop-blur-md border-b border-border/50">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground">
              STEP <span className="text-primary font-bold">{currentStep}</span>
              <span className="text-muted-foreground/60"> / {steps.length}</span>
            </span>
            <span className="text-xs text-muted-foreground hidden sm:inline">·</span>
            <span className="text-xs font-semibold text-primary hidden sm:inline">{step.conceptName}</span>
          </div>

      {/* Sub-step indicators */}
          <div className="flex items-center gap-1">
            {subStepLabels.map((label, i) => (
              <div
                key={i}
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  i === subStep
                    ? "bg-primary/20 text-primary"
                    : i < subStep
                    ? "bg-primary/5 text-primary/40"
                    : "bg-muted/50 text-muted-foreground/40"
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setNavMapOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary/60 hover:bg-secondary text-secondary-foreground text-[10px] font-semibold transition-colors"
            >
              <Map className="w-3 h-3" />
              <span className="hidden sm:inline">All Steps</span>
            </button>
            <button
              onClick={() => setGlossaryOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary/60 hover:bg-secondary text-secondary-foreground text-[10px] font-semibold transition-colors"
            >
              <BookMarked className="w-3 h-3" />
              <span className="hidden sm:inline">Glossary</span>
            </button>
          </div>
        </div>
      )}

      {/* Main content - full screen usage */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {currentStep === 0 ? (
          <IntroScreen onStart={next} />
        ) : step && dialogue ? (
          <AnimatePresence mode="wait">
            {subStep === 0 ? (
              <motion.div
                key={`comic-${currentStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <ComicScene dialogue={dialogue} stepId={currentStep} />
              </motion.div>
            ) : subStep === 1 || subStep === 2 ? (
              <motion.div
                key={`concept-${currentStep}-${subStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col lg:flex-row"
              >
                {/* Left: scene visual - 50% (skip for step 20 revise) */}
                {!(step.id === 20 && subStep === 1) && (
                  <div className="h-[35vh] shrink-0 lg:h-auto lg:w-[50%] overflow-hidden">
                    <div className="h-full p-4 md:p-6">
                      <StepScene step={step} direction={direction} />
                    </div>
                  </div>
                )}
                {/* Right: concept content */}
                <div className={`${step.id === 20 && subStep === 1 ? "w-full h-full" : "lg:w-[50%] flex-1 min-h-0"} border-t lg:border-t-0 lg:border-l border-border/30 overflow-y-auto`}>
                  <ConceptPanel step={step} subStep={subStep} direction={direction} />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`activity-${currentStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full overflow-y-auto"
              >
                <ConceptPanel step={step} subStep={subStep} direction={direction} />
              </motion.div>
            )}
          </AnimatePresence>
        ) : null}
      </div>

      {/* Bottom navigation */}
      {step && (
        <div className="border-t border-border/50 bg-card/40 backdrop-blur-md">
          <div className="flex items-center justify-between px-4 md:px-6 py-2.5">
            {/* Progress dots */}
            <div className="flex items-center gap-1">
              {Array.from({ length: steps.length }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToStep(i + 1)}
                  className={`rounded-full transition-all duration-300 hover:scale-150 ${
                    i + 1 === currentStep
                      ? "w-3 h-2 step-dot-active"
                      : i + 1 < currentStep
                      ? "w-1.5 h-1.5 step-dot-complete"
                      : "w-1.5 h-1.5 step-dot-pending"
                  }`}
                  title={`Step ${i + 1}: ${steps[i].conceptName}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                disabled={currentStep <= 0}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary/60 hover:bg-secondary text-secondary-foreground text-xs font-medium transition-colors disabled:opacity-20 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>

              {isLastSubOfLastStep ? (
                <button
                  onClick={() => goToStep(0)}
                  className="flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
                  style={{ background: "var(--gradient-accent)", color: "hsl(var(--accent-foreground))" }}
                >
                  Start Over
                </button>
              ) : (
                <button
                  onClick={next}
                  className="flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-bold transition-all glow-primary"
                  style={{ background: "var(--gradient-primary)", color: "hsl(var(--primary-foreground))" }}
                >
                  <span>{getNextLabel()}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <GlossaryPanel
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        currentStep={currentStep}
        onGoToStep={goToStep}
      />

      <AnimatePresence>
        <NavigationMap
          isOpen={navMapOpen}
          onClose={() => setNavMapOpen(false)}
          currentStep={currentStep}
          currentSubStep={subStep}
          onNavigate={(s, ss) => goToStep(s, ss)}
        />
      </AnimatePresence>
    </div>
  );
};

const IntroScreen = ({ onStart }: { onStart: () => void }) => (
  <div className="flex-1 h-full flex items-center justify-center p-8">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-2xl text-center space-y-8"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="text-8xl"
      >
        🤖
      </motion.div>

      <div className="space-y-3">
        <h1 className="text-5xl md:text-6xl font-black tracking-tight">
          <span className="gradient-text-primary">Foundations of Agentic AI</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
          A step by step interactive simulation that teaches you every foundational concept of Agentic AI.
        </p>
      </div>

      <button
        onClick={onStart}
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold transition-all hover:scale-105 glow-primary"
        style={{ background: "var(--gradient-primary)", color: "hsl(var(--primary-foreground))" }}
      >
        Begin the Simulation
        <ChevronRight className="w-5 h-5" />
      </button>

      <p className="text-xs text-muted-foreground/50">Use arrow keys or spacebar to navigate</p>
    </motion.div>
  </div>
);

export default Index;
