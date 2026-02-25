import { motion, AnimatePresence } from "framer-motion";
import type { StepData } from "@/data/steps";

interface StepSceneProps {
  step: StepData;
  direction: number;
}

const positionMap: Record<string, string> = {
  left: "left-[10%] top-[40%]",
  center: "left-[40%] top-[40%]",
  right: "left-[70%] top-[40%]",
  top: "left-[40%] top-[10%]",
  bottom: "left-[40%] top-[70%]",
};

const animationVariants = {
  float: {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  },
  pulse: {
    animate: {
      scale: [1, 1.08, 1],
      opacity: [0.85, 1, 0.85],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  },
  "slide-in": {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
  },
  spin: {
    animate: {
      rotate: [0, 360],
      transition: { duration: 8, repeat: Infinity, ease: "linear" },
    },
  },
};

const StepScene = ({ step, direction }: StepSceneProps) => {
  return (
    <div className="scene-container relative w-full h-full rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 md:p-8">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
      </div>

      {/* Content: emoji → title → badge, stacked vertically */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, scale: 0.8, x: direction > 0 ? 60 : -60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: direction > 0 ? -60 : 60 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center gap-5"
        >
          <motion.div
            className="text-7xl sm:text-8xl md:text-9xl select-none"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {step.sceneEmoji}
          </motion.div>

          <h2 className="text-2xl md:text-3xl font-bold gradient-text-primary">
            {step.title}
          </h2>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StepScene;
