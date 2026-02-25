import { motion } from "framer-motion";

const stickyColors = [
  "bg-yellow-100/90 border-yellow-300/60",
  "bg-blue-100/90 border-blue-300/60",
  "bg-green-100/90 border-green-300/60",
  "bg-pink-100/90 border-pink-300/60",
  "bg-purple-100/90 border-purple-300/60",
  "bg-orange-100/90 border-orange-300/60",
  "bg-teal-100/90 border-teal-300/60",
  "bg-rose-100/90 border-rose-300/60",
  "bg-indigo-100/90 border-indigo-300/60",
  "bg-amber-100/90 border-amber-300/60",
  "bg-cyan-100/90 border-cyan-300/60",
  "bg-lime-100/90 border-lime-300/60",
  "bg-fuchsia-100/90 border-fuchsia-300/60",
  "bg-emerald-100/90 border-emerald-300/60",
  "bg-sky-100/90 border-sky-300/60",
  "bg-violet-100/90 border-violet-300/60",
  "bg-red-100/90 border-red-300/60",
  "bg-yellow-100/90 border-yellow-300/60",
  "bg-blue-100/90 border-blue-300/60",
];

const rotations = [
  "-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0",
  "-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0",
  "-rotate-1", "rotate-2", "-rotate-2", "rotate-1", "rotate-0",
  "-rotate-2", "rotate-1", "-rotate-1", "rotate-2",
];

const concepts = [
  { title: "LLM", desc: "A language model that reads, reasons, and generates text" },
  { title: "Prompt", desc: "The instruction given to shape the model's output" },
  { title: "System Prompt", desc: "Pre-set rules and persona applied before any user input" },
  { title: "AI Agent", desc: "An LLM that can autonomously plan, decide, and act" },
  { title: "Planning", desc: "Decomposing a goal into a sequence of actionable steps" },
  { title: "Tools", desc: "External capabilities an agent invokes to interact with the real world" },
  { title: "API", desc: "A standardized interface for systems to communicate with each other" },
  { title: "Memory", desc: "Working memory and persistent memory for context retention" },
  { title: "RAG", desc: "Retrieving relevant documents before generating a response" },
  { title: "Embeddings", desc: "Numeric representations that capture meaning for semantic search" },
  { title: "ReAct Loop", desc: "A cycle of reasoning, acting, observing, and refining" },
  { title: "Context Window", desc: "The fixed capacity of text an LLM can process at once" },
  { title: "Guardrails", desc: "Constraints that keep agent behavior safe and predictable" },
  { title: "Multi Agent Orchestration", desc: "Multiple specialized agents coordinating on a task" },
  { title: "Human in the Loop", desc: "Human review and approval at critical decision points" },
  { title: "Token", desc: "The smallest unit of text processed, roughly three quarters of a word" },
  { title: "Function Calling", desc: "Structured output that maps intent to executable tool actions" },
  { title: "Hallucination", desc: "When an LLM generates confident but factually incorrect output" },
  { title: "Agentic Workflow", desc: "All concepts integrated into a cohesive, autonomous system" },
];

const SummaryPanel = () => {
  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-4 md:py-6">
      <div className="max-w-4xl mx-auto space-y-4">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {concepts.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.4,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
              className={`${stickyColors[i]} ${rotations[i]} border-2 rounded-lg p-4 md:p-5 shadow-md hover:shadow-xl transition-shadow cursor-default`}
            >
              <div className="space-y-2">
                <span className="text-xs font-mono text-black/40">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-base md:text-lg font-bold text-gray-800 leading-tight">{c.title}</h3>
                <p className="text-xs md:text-sm text-gray-600 leading-snug">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="text-center text-sm text-muted-foreground pt-4"
        >
          You now learned the foundational concepts behind every AI agent product and platform today.
        </motion.p>
      </div>
    </div>
  );
};

export default SummaryPanel;
