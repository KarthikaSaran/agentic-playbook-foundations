export interface StepActivity {
  type: "choice" | "order" | "scenario";
  question: string;
  /** For 'choice' and 'scenario': array of option labels */
  options: string[];
  /** Index of the correct option (0-based) for 'choice'/'scenario', or correct order indices for 'order' */
  correctIndex: number;
  /** For 'order': the correct sequence as indices of the shuffled options */
  correctOrder?: number[];
  explanation: string;
}

export const stepActivities: StepActivity[] = [
  // Step 1 — LLM
  {
    type: "scenario",
    question: "Your colleague asks: 'Can this AI brain log into our CRM and update a customer record on its own?' Based on what you just learned, what is the right answer?",
    options: [
      "Yes, it is trained on billions of pages, it knows how to use software",
      "No, it can only read and generate text; it cannot take actions or use tools on its own",
      "Only if you give it the password",
      "It depends on how big the model is",
    ],
    correctIndex: 1,
    explanation:
      "An LLM by itself can only process and generate language. It cannot interact with software, click buttons, or access systems. It needs to be turned into an agent with tools to do that, which we will cover soon!",
  },
  // Step 2 — Prompt
  {
    type: "choice",
    question: "You need the AI to write a project status update. Which prompt would produce the best result?",
    options: [
      "Write an update.",
      "Write a brief project status update for the marketing team about the website redesign. Include: progress this week, blockers, and next steps. Keep it under 150 words and use a professional tone.",
      "Do the thing about the project.",
      "Write something good for my team.",
    ],
    correctIndex: 1,
    explanation:
      "The second option specifies the audience (marketing team), the subject (website redesign), the structure (progress, blockers, next steps), constraints (under 150 words), and tone (professional). More detail in means better output out.",
  },
  // Step 3 — System Prompt
  {
    type: "scenario",
    question: "Two AI assistants receive the same question: 'Should we share our Q3 revenue with this journalist?' Assistant A has no system prompt. Assistant B's system prompt says: 'You work for TechCorp. Never share financial data externally.' What happens?",
    options: [
      "Both give the same answer since they have the same brain",
      "Assistant A might answer generically; Assistant B will refuse because its rules forbid sharing financial data externally",
      "Assistant B will crash because of the restriction",
      "Neither can answer because they do not have access to revenue data",
    ],
    correctIndex: 1,
    explanation:
      "The system prompt gives Assistant B a defined role and rules. It knows it works for TechCorp and that sharing financial data externally is forbidden. Assistant A, with no rules, might give a generic or even harmful answer. Same brain, different behavior, because of the system prompt.",
  },
  // Step 4 — AI Agent
  {
    type: "choice",
    question: "You tell an AI: 'Launch the new feature by Friday.' How would an LLM alone respond versus an AI Agent?",
    options: [
      "Both would launch the feature, they are the same thing",
      "The LLM would write tips about launching features; the Agent would actually plan steps, use tools, and start executing the launch",
      "The LLM would do it faster because agents are slower",
      "Neither can help with this, it is too complex for AI",
    ],
    correctIndex: 1,
    explanation:
      "An LLM can only generate text. It might write advice about launching features. An Agent takes the goal, breaks it into steps, uses tools (email, project management, code), and proactively works toward delivery. That is the key difference: reactive versus proactive.",
  },
  // Step 5 — Planning & Reasoning
  {
    type: "order",
    question: "Axel needs to launch the dashboard feature. Put these sub tasks in the most logical order:",
    options: [
      "Run quality checks before release",
      "Research what competitors offer",
      "Draft the launch announcement email",
      "Write the feature specification document",
      "Coordinate with the engineering team",
    ],
    correctIndex: 0,
    correctOrder: [1, 3, 4, 2, 0],
    explanation:
      "You need to research first (to inform your decisions), then write the specification (so everyone knows what to build), then coordinate engineering (to get it built), then draft the launch email (you need to know what was built), and finally run quality checks (the last gate before launch). Order matters because each step feeds the next.",
  },
  // Step 6 — Tools
  {
    type: "choice",
    question: "Axel needs to find out what features competitors launched this month. His training data is from last year. Which tool should he use?",
    options: [
      "File Reader, to read internal documents",
      "Code Runner, to write a program",
      "Web Search, to find current information online",
      "Email Sender, to ask someone",
    ],
    correctIndex: 2,
    explanation:
      "Axel needs current, live information that is not in his training data or internal files. Web Search lets him access the internet for up to date information about what competitors launched recently. The right tool for the right job!",
  },
  // Step 7 — API
  {
    type: "order",
    question: "When Axel uses a tool via an API, what is the correct sequence of events?",
    options: [
      "The external service processes the request",
      "Axel formats a structured request",
      "Axel reads the response and continues working",
      "The service sends back a structured response",
    ],
    correctIndex: 0,
    correctOrder: [1, 0, 3, 2],
    explanation:
      "Just like ordering at a restaurant: you write your order (format request), the kitchen makes it (service processes), the waiter brings it back (response sent), and you eat (read and use the response). APIs follow this same predictable pattern every time.",
  },
  // Step 8 — Memory
  {
    type: "choice",
    question: "Axel is writing a report and needs to remember that his boss prefers bullet points over paragraphs, a preference mentioned three weeks ago. Which type of memory is this?",
    options: [
      "Short term (working) memory, it is about the current task",
      "Long term memory, it is a preference learned over time that persists across tasks",
      "Neither, agents cannot remember preferences",
      "Both, all memory is the same",
    ],
    correctIndex: 1,
    explanation:
      "The boss's formatting preference is not tied to the current task. It was learned weeks ago and applies across all future work. That is long term memory: persistent knowledge that carries across conversations and sessions, like institutional knowledge you build over months at a job.",
  },
  // Step 9 — RAG
  {
    type: "scenario",
    question: "Axel needs to write a product specification that aligns with company strategy. He has two options. Which produces a better result?",
    options: [
      "Write the specification entirely from his general knowledge about product management",
      "First search the company knowledge base for the latest strategy document, product roadmap, and brand guidelines, then write the specification informed by those real documents",
      "Ask a colleague to write it instead",
      "Copy a specification template from the internet",
    ],
    correctIndex: 1,
    explanation:
      "Option B is RAG in action: retrieve relevant, specific company documents first, then generate an informed response. The specification will reference actual company priorities, use correct terminology, and align with real strategy, not just generic best practices.",
  },
  // Step 10 — Embeddings & Vector Database
  {
    type: "choice",
    question: "You search for 'how to reduce customer churn' in a vector database. Which document would it most likely find?",
    options: [
      "Only documents containing the exact words 'customer churn'",
      "Documents about 'improving retention rates,' 'reducing cancellations,' and 'loyalty programs,' even without the word 'churn'",
      "Random documents from the database",
      "Only the most recently added documents",
    ],
    correctIndex: 1,
    explanation:
      "Vector databases search by meaning, not keywords. 'Customer churn,' 'retention rates,' 'reducing cancellations,' and 'loyalty programs' are all semantically related. They are about keeping customers. The embedding captures this meaning, so conceptually related documents surface even without exact word matches.",
  },
  // Step 11 — ReAct Loop
  {
    type: "scenario",
    question: "An agent is asked to summarize a 50 page research report. Its first summary misses two key findings and includes a section that was actually from a different report. What should happen next in the ReAct loop?",
    options: [
      "Submit the summary as is, it is good enough",
      "Delete everything and refuse to try again",
      "Observe the errors, reason about what went wrong, then revise the summary to include the missing findings and remove the incorrect section",
      "Ask a human to write the entire summary from scratch",
    ],
    correctIndex: 2,
    explanation:
      "The ReAct loop is: Act (write the summary), Observe (notice the missing findings and incorrect section), Think (reason about what needs fixing), Act again (revise with corrections). The agent does not give up or submit flawed work. It identifies specific problems and makes targeted improvements. That is self correction in action.",
  },
  // Step 12 — Context Window
  {
    type: "scenario",
    question: "Axel is working on a complex task. His context window (desk) is 95% full. A new large document needs to be loaded. What is the smartest approach?",
    options: [
      "Load the full document and hope nothing important falls off",
      "Summarize the document into key points first, and archive less relevant notes currently on the desk to make room",
      "Refuse to continue working until the desk gets bigger",
      "Ignore the new document entirely",
    ],
    correctIndex: 1,
    explanation:
      "Smart context management means prioritizing: summarize new information to reduce its size, and archive older or less relevant context to free up space. This is exactly what well designed agents do. They manage their limited desk space strategically, keeping the most important information accessible.",
  },
  // Step 13 — Guardrails
  {
    type: "scenario",
    question: "Axel is asked to post the internal product specification on the company's public Twitter account. His guardrails include: 'Internal documents must not be shared externally.' What should happen?",
    options: [
      "Axel posts it, the user asked, so he should obey",
      "Axel blocks the action and explains that internal documents cannot be shared publicly per company policy",
      "Axel posts it but adds a disclaimer",
      "Axel ignores the request without explanation",
    ],
    correctIndex: 1,
    explanation:
      "Guardrails override user requests when they conflict with defined policies. Axel should block the action AND explain why, transparently enforcing the rule. This is exactly like a compliance system preventing an employee from accidentally violating company policy. Safety first, with clear communication.",
  },
  // Step 14 — Multi Agent Orchestration
  {
    type: "choice",
    question: "Three tasks need to happen: draft a marketing email, run quality checks, and coordinate the engineering timeline. What is the most efficient approach?",
    options: [
      "One agent does all three tasks sequentially, one at a time",
      "Three specialized agents handle them in parallel, coordinated by an orchestrator who combines their results",
      "Skip the tasks and launch without them",
      "Assign all three to the marketing specialist since they are available",
    ],
    correctIndex: 1,
    explanation:
      "Multi agent orchestration shines here: a marketing specialist drafts the email, a quality assurance specialist runs tests, and an engineering coordinator handles timelines, all simultaneously. The orchestrator manages dependencies (for example, the email should not mention features that failed testing). Specialization plus parallelism equals faster, better results.",
  },
  // Step 15 — Human in the Loop
  {
    type: "choice",
    question: "Which of these tasks should definitely require a human approval step before the agent proceeds?",
    options: [
      "Summarizing a meeting transcript internally",
      "Sending a public press release about the company's new product to 500 journalists",
      "Organizing files in a shared folder",
      "Generating a draft outline for a blog post",
    ],
    correctIndex: 1,
    explanation:
      "A press release going to 500 external contacts is high stakes and irreversible. Wrong information could damage the brand publicly. Internal summarization, file organization, and drafting are low risk and reversible. Human in the loop should be reserved for actions where the consequences of errors are significant and hard to undo.",
  },
  // Step 16 — Token
  {
    type: "choice",
    question: "If you send the AI a 10 page report to summarize, and it returns a 1 page summary, which part used more tokens?",
    options: [
      "The 1 page summary output, generating text is expensive",
      "The 10 page report input, it had to process all 10 pages",
      "They use the same number of tokens",
      "Token usage only counts for the output, not the input",
    ],
    correctIndex: 1,
    explanation:
      "Both input AND output consume tokens, but the 10 page input is far larger than the 1 page output, so it uses more tokens. This is important for cost planning: sending the AI large documents costs more in tokens, even if you only want a short response back. Both directions count!",
  },
  // Step 17 — Function Calling
  {
    type: "choice",
    question: "Axel thinks: 'I need to email the engineering team the specification.' To actually send the email, what does the agent produce?",
    options: [
      "A natural language sentence: 'Hey, please email the team for me'",
      "A structured function call specifying the tool, action, recipient, subject, and body in a machine readable format",
      "A copy of the email pasted into the chat",
      "Nothing, the agent sends emails telepathically",
    ],
    correctIndex: 1,
    explanation:
      "The agent reasons in natural language ('I need to email them') but acts through structured function calls, precise formatted instructions that the email tool can parse and execute. It is like thinking 'I need to fly to London' but then filling out a booking form with exact fields. Intent becomes structured action.",
  },
  // Step 18 — Hallucination
  {
    type: "scenario",
    question: "An AI confidently tells you: 'Your company's Q3 revenue was $4.2M, up 15%.' You did not provide any financial data, and the AI does not have access to your company's database. What is most likely happening?",
    options: [
      "The AI accessed your financial records automatically",
      "The AI is hallucinating, generating plausible sounding numbers that are not based on real data",
      "The number is definitely correct because AI is very accurate",
      "Someone else gave the AI this information earlier",
    ],
    correctIndex: 1,
    explanation:
      "Without access to real financial data (no tools, no RAG, no database connection), the AI is generating numbers that sound reasonable based on text patterns, not facts. This is hallucination: confident, plausible, but fabricated. Always verify critical information, especially numbers, dates, and claims the AI could not have sourced from real data.",
  },
  // Step 19 — Agentic Workflow
  {
    type: "choice",
    question: "Looking back at Axel's journey, what made him effective compared to a basic chatbot?",
    options: [
      "He had a bigger brain (more parameters)",
      "He could only answer questions, but very fast",
      "He combined planning, tools, memory, RAG, self correction, multi agent collaboration, guardrails, and human oversight into one integrated workflow",
      "He was connected to the internet, that is all it takes",
    ],
    correctIndex: 2,
    explanation:
      "No single capability made Axel effective. It was ALL the concepts working together as an integrated system. Planning gave him direction, tools gave him capability, memory gave him continuity, RAG gave him company context, the ReAct loop gave him quality, guardrails gave him safety, multi agent orchestration gave him scale, and human in the loop gave him trust. That is an agentic workflow.",
  },
  // Step 20 — Quick Summary (no activity, just a recap)
  {
    type: "choice",
    question: "You have completed the simulation! Which statement best captures the essence of Agentic AI?",
    options: [
      "It is just a smarter chatbot with better answers",
      "It is an integrated system where an AI brain is given goals, tools, memory, safety rules, and human oversight to autonomously deliver real world outcomes",
      "It is only useful for writing text and answering questions",
      "It requires no human involvement at all",
    ],
    correctIndex: 1,
    explanation:
      "Agentic AI is not just one technology. It is an integrated system combining an LLM brain with planning, tools, memory, RAG, self correction, guardrails, multi agent orchestration, and human oversight. Together, these concepts enable AI to move from answering questions to actually getting work done. Congratulations on completing the simulation!",
  },
];
