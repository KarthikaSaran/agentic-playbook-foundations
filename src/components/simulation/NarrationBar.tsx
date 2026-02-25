import { motion, AnimatePresence } from "framer-motion";

interface NarrationBarProps {
  text: string;
  stepId: number;
}

const NarrationBar = ({ text, stepId }: NarrationBarProps) => {
  return (
    <div className="narration-bar border-t border-border/50 px-6 py-3">
      <AnimatePresence mode="wait">
        <motion.p
          key={stepId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-sm text-muted-foreground leading-relaxed italic"
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default NarrationBar;
