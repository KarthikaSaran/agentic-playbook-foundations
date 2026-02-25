export interface StepData {
  id: number;
  title: string;
  conceptName: string;
  sceneEmoji: string;
  sceneElements: SceneElement[];
  definition: string;
  analogy: string;
  keyInsight: string;
  narration: string;
  whyItMatters: string;
}

export interface SceneElement {
  emoji: string;
  label: string;
  position: "left" | "center" | "right" | "top" | "bottom";
  animate?: "float" | "pulse" | "slide-in" | "spin";
  delay?: number;
}

export const steps: StepData[] = [
  {
    id: 1,
    title: "The Brain",
    conceptName: "Large Language Model (LLM)",
    sceneEmoji: "🧠",
    sceneElements: [
      { emoji: "📚", label: "Books", position: "left", animate: "slide-in", delay: 0.2 },
      { emoji: "🌐", label: "Websites", position: "left", animate: "slide-in", delay: 0.4 },
      { emoji: "🧠", label: "The Brain", position: "center", animate: "pulse" },
      { emoji: "💬", label: "Conversations", position: "left", animate: "slide-in", delay: 0.6 },
      { emoji: "👨‍🔬", label: "Scientist", position: "right", animate: "float" },
    ],
    definition:
      "A type of AI trained on enormous amounts of text, enabling it to understand and generate human language. It can answer questions, write content, summarize information, and reason through problems. Think of it as the foundational brain behind most modern AI systems.",
    analogy:
      "Imagine hiring someone who has read every book ever written and can write beautifully about anything. But they have never set foot in your office, cannot use any of your software, and forget every conversation the moment it ends. Brilliant, but limited.",
    keyInsight:
      "The brain sits still. It can only respond when asked. It cannot take action on its own, use any software, or remember what you said yesterday. It just talks.",
    narration:
      "Before we meet our agent Axel, let's understand the foundation. Inside this lab sits a glowing brain, trained on billions of pages of text. It learned patterns in language: how to write, reason, summarize, and respond. But this brain has limits...",
    whyItMatters:
      "Every AI agent is built on top of an LLM. Understanding what it can and cannot do is the foundation for understanding everything else.",
  },
  {
    id: 2,
    title: "The Instruction",
    conceptName: "Prompt",
    sceneEmoji: "📝",
    sceneElements: [
      { emoji: "👤", label: "Human", position: "left", animate: "float" },
      { emoji: "📝", label: "Instruction Card", position: "center", animate: "slide-in" },
      { emoji: "🧠", label: "The Brain", position: "right", animate: "pulse" },
      { emoji: "✨", label: "Output", position: "bottom", animate: "slide-in", delay: 0.8 },
    ],
    definition:
      "The text instruction you give to an AI to tell it what you want. The more specific, structured, and detailed your prompt is, the better the output. You can include the task, the format you want, the role the AI should play, and any constraints.",
    analogy:
      "It is like ordering food at a restaurant. Saying 'bring me something nice' will get you a random dish. But saying 'I would like a grilled salmon with steamed vegetables, no sauce, on a warm plate' gets you exactly what you want. Specificity is everything.",
    keyInsight:
      "Same brain, dramatically different outputs depending on how you ask. A vague instruction gets a vague result. A detailed, structured instruction gets a precise, useful result.",
    narration:
      "A human walks up to the brain and holds up an instruction card. The quality of this instruction determines everything. Vague instructions produce confused outputs. Detailed, structured instructions unlock the brain's full potential...",
    whyItMatters:
      "Prompting is the most accessible AI skill. Everyone who uses AI is already prompting. Learning to do it well is an immediate force multiplier.",
  },
  {
    id: 3,
    title: "The Personality & Rules",
    conceptName: "System Prompt",
    sceneEmoji: "⚙️",
    sceneElements: [
      { emoji: "⚙️", label: "Settings Panel", position: "left", animate: "slide-in" },
      { emoji: "🧠", label: "The Brain", position: "center", animate: "pulse" },
      { emoji: "🏷️", label: "\"Axel\"", position: "top", animate: "slide-in", delay: 0.5 },
      { emoji: "🔒", label: "Rules Locked", position: "right", animate: "float", delay: 0.8 },
    ],
    definition:
      "A hidden set of instructions given to an AI before any user interaction begins. It defines the AI's role, personality, behavioral rules, permissions, and boundaries, shaping how it responds to everything that follows.",
    analogy:
      "Think of it like programming a new employee's entire orientation before their first day: their job title, their team's values, what they are allowed to say, what they should never do, and how they should speak to clients. All of that, baked in before a single conversation happens.",
    keyInsight:
      "The system prompt is what turns a generic AI brain into a specific, reliable assistant with a defined role. Without it, the brain is generic. With it, the brain becomes a professional, company aware assistant with clear rules and boundaries.",
    narration:
      "Before any task is sent, a Settings Panel opens. Someone configures the brain's identity: 'You are Axel, an AI project manager. You are professional, concise, and always confirm before taking irreversible actions.' The panel locks in and now the brain has a personality and rules...",
    whyItMatters:
      "System prompts are how companies customize AI to be consistent, safe, and reliable. It is the difference between a random chatbot and a trusted business tool.",
  },
  {
    id: 4,
    title: "The Brain Gets a Body",
    conceptName: "AI Agent",
    sceneEmoji: "🤖",
    sceneElements: [
      { emoji: "🧠", label: "Brain", position: "top", animate: "float" },
      { emoji: "🤖", label: "Axel is Born!", position: "center", animate: "pulse" },
      { emoji: "📋", label: "Goal Card", position: "right", animate: "slide-in", delay: 0.4 },
      { emoji: "🏘️", label: "Agent Town", position: "bottom", animate: "slide-in", delay: 0.8 },
    ],
    definition:
      "An AI system built on top of an LLM that can autonomously pursue goals. Unlike a basic AI that only responds when asked, an agent can perceive its environment, make decisions, take actions, use tools, and adapt its approach, working independently toward a defined outcome over multiple steps.",
    analogy:
      "An LLM alone is like texting a brilliant friend for advice. They give you great suggestions, but you still have to do everything yourself. An AI Agent is like that friend showing up at your house, rolling up their sleeves, and actually helping you get the work done.",
    keyInsight:
      "LLM is reactive: ask then answer. Agent is proactive: goal then plan then act then deliver. This is the fundamental distinction.",
    narration:
      "The glowing brain is now placed inside a robot body and Axel is born! He stands up, looks around, and a task card floats down: 'Launch the new customer dashboard feature by Friday.' Unlike the bare brain, Axel starts moving. He is taking initiative...",
    whyItMatters:
      "The shift from LLMs to agents is the biggest evolution in AI right now. Understanding this distinction helps you evaluate what AI can actually do for your organization.",
  },
  {
    id: 5,
    title: "Making a Plan",
    conceptName: "Planning & Reasoning",
    sceneEmoji: "🗺️",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "📋", label: "Goal", position: "top", animate: "pulse" },
      { emoji: "1️⃣", label: "Research", position: "center", animate: "slide-in", delay: 0.2 },
      { emoji: "2️⃣", label: "Write Document", position: "center", animate: "slide-in", delay: 0.4 },
      { emoji: "3️⃣", label: "Coordinate", position: "center", animate: "slide-in", delay: 0.6 },
      { emoji: "4️⃣", label: "Draft Email", position: "center", animate: "slide-in", delay: 0.8 },
      { emoji: "5️⃣", label: "QA Checks", position: "bottom", animate: "slide-in", delay: 1.0 },
    ],
    definition:
      "The agent's ability to take a complex goal and break it down into a logical sequence of smaller, actionable steps. It figures out what needs to happen, in what order, and what depends on what.",
    analogy:
      "It is like planning a road trip. You would not just start driving randomly. You decide where you are going, map out the stops, figure out which highways connect, check for gas stations along the way, and estimate how long each leg will take. That is what the agent does with any goal.",
    keyInsight:
      "Without planning, the agent would just try random actions. Planning gives it structure and direction, the same way you would not start a big project without a clear plan.",
    narration:
      "Axel walks into a glass walled strategy room. The big goal, Launch dashboard by Friday, appears at the top. Axel starts breaking it down into an ordered sequence of sub tasks, drawing connections and dependencies...",
    whyItMatters:
      "Planning is what separates a toy demo from a production agent. Real business tasks require careful sequencing, and this is where agents prove their value.",
  },
  {
    id: 6,
    title: "Superpowers",
    conceptName: "Tools",
    sceneEmoji: "🛠️",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "🔍", label: "Web Search", position: "center", animate: "slide-in", delay: 0.2 },
      { emoji: "📊", label: "Data Connector", position: "center", animate: "slide-in", delay: 0.4 },
      { emoji: "📧", label: "Email Sender", position: "right", animate: "slide-in", delay: 0.6 },
      { emoji: "💻", label: "Code Runner", position: "right", animate: "slide-in", delay: 0.8 },
      { emoji: "📅", label: "Calendar", position: "bottom", animate: "slide-in", delay: 1.0 },
      { emoji: "📁", label: "File Reader", position: "bottom", animate: "slide-in", delay: 1.2 },
    ],
    definition:
      "External capabilities that an agent can use to perform actions beyond just generating text. These include searching the web, querying databases, sending emails, running code, reading files, and interacting with software. The agent decides which tool to use, when, and with what inputs.",
    analogy:
      "Think of a chef who is incredibly talented but has no kitchen. Give them knives, pans, an oven, and fresh ingredients, and suddenly they can create amazing dishes. Tools do not replace the agent's thinking. They give it the ability to actually do things in the real world.",
    keyInsight:
      "Tools are what make agents practical and powerful. Without them, the agent is just a chatbot. With them, it can actually get work done in the real world.",
    narration:
      "Axel walks to the Tool Hub. Inside, tools are displayed like gadgets in a spy movie: Web Search, Data Connector, Email Sender, Code Runner, Calendar, File Reader. He picks up the Web Search tool for his first task...",
    whyItMatters:
      "When evaluating AI agents for your work, the tools they can access determine what they can actually accomplish. More and better tools means a more capable agent.",
  },
  {
    id: 7,
    title: "How Tools Connect",
    conceptName: "API (Application Programming Interface)",
    sceneEmoji: "🔌",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "📋", label: "Request Card", position: "center", animate: "slide-in", delay: 0.3 },
      { emoji: "🔌", label: "API Slot", position: "center", animate: "pulse" },
      { emoji: "🏢", label: "External Service", position: "right", animate: "slide-in", delay: 0.6 },
      { emoji: "📨", label: "Response", position: "bottom", animate: "slide-in", delay: 1.0 },
    ],
    definition:
      "A structured way for two software systems to communicate with each other. One system sends a request in a specific format, and the other processes it and sends back a response. APIs are how an AI agent actually connects to and uses external tools and services.",
    analogy:
      "Think of it like a universal translator between two people who speak different languages. One person writes what they need on a form in their own language, the translator converts it into the format the other person understands, and the reply comes back the same way. The API is that translator, making sure both sides understand each other perfectly.",
    keyInsight:
      "APIs are not magic. They are structured communication. The agent formats a request, sends it to an external service, and gets a response back. This is how every digital tool works under the hood.",
    narration:
      "Zoom into Axel using the Web Search tool. Behind the scenes: Axel writes a structured request card, slides it into the API slot, it travels to the external service, gets processed, and a response card comes back with results...",
    whyItMatters:
      "Understanding APIs demystifies how AI connects to the real world. When someone says an agent integrates with Salesforce, they mean it communicates via Salesforce's API.",
  },
  {
    id: 8,
    title: "Checking Notes",
    conceptName: "Memory (Short Term & Long Term)",
    sceneEmoji: "🗄️",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "📝", label: "Working Memory", position: "center", animate: "pulse" },
      { emoji: "🗄️", label: "Long Term Memory", position: "right", animate: "slide-in", delay: 0.4 },
      { emoji: "📌", label: "Sticky Notes", position: "top", animate: "float", delay: 0.3 },
    ],
    definition:
      "The way an AI agent stores and retrieves information. Short term memory (also called working memory) holds details relevant to the current task, like context and recent instructions. Long term memory stores knowledge that persists across conversations, like preferences, past decisions, and historical interactions.",
    analogy:
      "Short term memory (working memory) is like the whiteboard in your meeting room, covered with notes for today's discussion. Long term memory is like your personal notebook that you have been filling for years, full of lessons, contacts, and insights you can pull from anytime.",
    keyInsight:
      "Without memory, an agent is like someone with amnesia. Brilliant in the moment but starting from scratch every single time. Memory is what makes agents feel continuous and aware of context.",
    narration:
      "Axel heads to the Memory Vault, a room split into two sections. On the left, Working Memory (also called short term memory): glowing sticky notes from the current task. On the right, Long Term Memory: filing cabinets with company guidelines and past retrospectives...",
    whyItMatters:
      "Memory determines whether an agent feels like a disposable tool or a persistent, improving assistant. It is the difference between starting over every conversation and building on past interactions.",
  },
  {
    id: 9,
    title: "Company Documents",
    conceptName: "RAG (Retrieval Augmented Generation)",
    sceneEmoji: "📚",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "🔎", label: "Search Terminal", position: "center", animate: "pulse" },
      { emoji: "📄", label: "Relevant Doc", position: "right", animate: "slide-in", delay: 0.4 },
      { emoji: "📄", label: "Relevant Doc", position: "right", animate: "slide-in", delay: 0.6 },
      { emoji: "📚", label: "Knowledge Library", position: "top", animate: "float" },
    ],
    definition:
      "A technique where the AI agent first searches through external knowledge sources like company documents, databases, wikis, or files to find relevant information, and then uses what it found to generate a more accurate and specific response. Instead of relying only on its training, the agent accesses real, current, and private data on the fly.",
    analogy:
      "Imagine writing an exam where you are allowed to bring your notes. You could try answering everything from memory, but having your notes means your answers are more accurate, more detailed, and backed by real information. RAG gives the agent that same advantage.",
    keyInsight:
      "RAG is what makes agents useful for YOUR specific organization, not just generic tasks. It bridges the gap between the AI's general knowledge and your company's private, specific information.",
    narration:
      "Axel needs to write a feature specification that aligns with company strategy. He walks to the Knowledge Library and searches for product roadmap Q1 priorities. The most relevant documents glow and float to his desk, and now he can write with real company context...",
    whyItMatters:
      "RAG solves the number one limitation of AI for business: generic knowledge. It is how agents become genuinely useful for your specific company, team, and context.",
  },
  {
    id: 10,
    title: "How the Library Works",
    conceptName: "Embeddings & Vector Database",
    sceneEmoji: "🎯",
    sceneElements: [
      { emoji: "💬", label: "Search Query", position: "left", animate: "slide-in" },
      { emoji: "🔮", label: "Meaning Dots", position: "center", animate: "pulse" },
      { emoji: "🎯", label: "Semantic Match", position: "right", animate: "float", delay: 0.5 },
      { emoji: "📊", label: "Vector Space", position: "bottom", animate: "slide-in", delay: 0.7 },
    ],
    definition:
      "Embeddings are numerical representations of text that capture meaning. Similar meanings produce similar patterns. A vector database holds these embeddings and enables fast searches based on semantic similarity, finding information by meaning rather than just matching keywords.",
    analogy:
      "Traditional search is like looking for a book by scanning every title on the shelf for an exact match. Embedding search is like describing what you are looking for to a librarian who deeply understands every book in the collection and hands you the three most relevant ones, even if your words do not appear in any of the titles.",
    keyInsight:
      "This is the technology powering RAG under the hood. It is why an AI agent can find the right company documents even when you describe what you need in your own words.",
    narration:
      "Zoom into the Library's behind the scenes. When Axel searched, his query was transformed into a cluster of glowing dots, a mathematical representation of meaning. The system compared this pattern against every document's pattern, finding semantically similar results...",
    whyItMatters:
      "Understanding embeddings helps you understand why AI search works so much better than keyword search, and why RAG is so effective at finding relevant information.",
  },
  {
    id: 11,
    title: "Self Correction",
    conceptName: "ReAct Loop (Reasoning + Acting)",
    sceneEmoji: "🔄",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "📝", label: "Draft", position: "center", animate: "slide-in" },
      { emoji: "🔍", label: "Review", position: "right", animate: "slide-in", delay: 0.4 },
      { emoji: "❌", label: "Issue Found", position: "right", animate: "pulse", delay: 0.7 },
      { emoji: "✅", label: "Fixed!", position: "bottom", animate: "slide-in", delay: 1.0 },
      { emoji: "🔄", label: "Loop", position: "top", animate: "spin" },
    ],
    definition:
      "An iterative pattern where the agent takes an action, observes the result, reasons about what worked and what did not, and takes a corrected action. This cycle repeats until the outcome meets the required standard. It gives agents the ability to improve their own work without human intervention.",
    analogy:
      "It is like cooking a dish and tasting it as you go. You add some salt, taste it, realize it needs more acid, squeeze in some lemon, taste again, and adjust until the flavor is just right. You do not just dump in all the ingredients and hope for the best.",
    keyInsight:
      "Agents are not one shot. They iterate. This loop is what makes them reliable enough for real work. Without it, you would get a raw first draft every time.",
    narration:
      "Axel finishes a draft of the feature specification. Instead of submitting it, he reviews his own work. He spots an issue, adjusts, reviews again. Act, Observe, Think, Act again...",
    whyItMatters:
      "The ReAct loop is what transforms agents from occasionally useful to reliably capable. It is the quality control mechanism that makes real world deployment feasible.",
  },
  {
    id: 12,
    title: "The Desk Size",
    conceptName: "Context Window",
    sceneEmoji: "🖥️",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "🖥️", label: "Desk", position: "center", animate: "pulse" },
      { emoji: "📄", label: "Documents", position: "center", animate: "slide-in", delay: 0.3 },
      { emoji: "📊", label: "72% Full", position: "top", animate: "float" },
      { emoji: "⚠️", label: "Overflow Risk", position: "right", animate: "pulse", delay: 0.8 },
    ],
    definition:
      "The maximum amount of information that an AI model can hold and consider at one time. Everything the agent is thinking about must fit within this window. If the total information exceeds it, the oldest or least relevant content gets dropped.",
    analogy:
      "It is like your phone screen. You can only see so many apps or messages at once. If you open too many things, the ones at the bottom get pushed off the screen and you cannot see them anymore. The context window is how much the agent can see at any given moment.",
    keyInsight:
      "This is why agents sometimes forget earlier parts of a conversation. They ran out of room. It is also why memory and RAG matter: they let the agent strategically bring in only the most relevant information.",
    narration:
      "As Axel works, his desk fills with documents, notes, and tool results. A capacity meter shows 72% full. As he pulls in more, the meter climbs. At 90%, a warning glows and Axel starts prioritizing, archiving less relevant notes to free space...",
    whyItMatters:
      "Context windows have practical implications for cost and performance. Understanding them helps you design better AI workflows and avoid frustrating situations where the AI forgets what you said.",
  },
  {
    id: 13,
    title: "Security Check",
    conceptName: "Guardrails",
    sceneEmoji: "🛡️",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "🛡️", label: "Safety Gate", position: "center", animate: "pulse" },
      { emoji: "👮", label: "Gwen", position: "center", animate: "float", delay: 0.3 },
      { emoji: "✅", label: "Approved", position: "right", animate: "slide-in", delay: 0.8 },
      { emoji: "📋", label: "Policy Checklist", position: "top", animate: "slide-in", delay: 0.5 },
    ],
    definition:
      "Predefined rules, constraints, and automated checks that govern what an AI agent is allowed and not allowed to do. Guardrails ensure the agent operates safely, ethically, and within organizational boundaries, preventing harmful or unauthorized actions.",
    analogy:
      "Think of guardrails on a mountain road. The road is wide and you can drive freely, but if you veer too close to the edge, the guardrails keep you from going over the cliff. They do not slow you down. They keep you safe while you move fast.",
    keyInsight:
      "Guardrails are not limitations that make agents less useful. They are what make agents trustworthy enough to deploy in real business environments. Without them, an autonomous agent would be too risky to use.",
    narration:
      "Axel is ready to send his specification to the engineering team. But before the email goes out, he reaches a checkpoint gate. Gwen, the safety guard, runs through her checklist: no confidential data, authorized scope, policy compliance...",
    whyItMatters:
      "If you are evaluating AI agents for your company, guardrails should be one of the first things you assess. They are the difference between a useful tool and a liability.",
  },
  {
    id: 14,
    title: "Calling the Team",
    conceptName: "Multi Agent Orchestration",
    sceneEmoji: "👥",
    sceneElements: [
      { emoji: "🤖", label: "Axel (Orchestrator)", position: "center", animate: "pulse" },
      { emoji: "🔧", label: "Engi", position: "left", animate: "slide-in", delay: 0.3 },
      { emoji: "📣", label: "Mara", position: "right", animate: "slide-in", delay: 0.5 },
      { emoji: "🧪", label: "Quinn", position: "bottom", animate: "slide-in", delay: 0.7 },
      { emoji: "🏗️", label: "Control Tower", position: "top", animate: "float" },
    ],
    definition:
      "An architecture where multiple specialized AI agents work together on different parts of a complex task, coordinated by a central orchestrator agent that breaks down work, assigns tasks, manages dependencies, and combines everything into a cohesive result.",
    analogy:
      "It is like conducting an orchestra. Each musician is a specialist: the violinist, the drummer, the pianist. The conductor does not play every instrument. Instead, they make sure everyone plays the right notes at the right time, and together they create something none of them could alone.",
    keyInsight:
      "Complex real world tasks often cannot be done well by a single agent. Orchestration enables specialization, parallel work, and better results, just like real teams.",
    narration:
      "Axel steps into the Control Tower and deploys three specialists: Engi heads to Engineering, Mara to Marketing, Quinn to QA. They work simultaneously. Axel monitors, catches conflicts between their outputs, and synthesizes the final result...",
    whyItMatters:
      "Multi agent systems are how AI handles large scale complexity. Understanding orchestration helps you envision how AI could manage real cross functional workflows in your organization.",
  },
  {
    id: 15,
    title: "Human Review",
    conceptName: "Human in the Loop (HITL)",
    sceneEmoji: "🧑‍💼",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "📦", label: "Launch Package", position: "center", animate: "slide-in" },
      { emoji: "🧑‍💼", label: "You", position: "right", animate: "pulse" },
      { emoji: "✏️", label: "Feedback", position: "right", animate: "slide-in", delay: 0.6 },
      { emoji: "🟢", label: "Approve & Launch", position: "bottom", animate: "slide-in", delay: 1.0 },
    ],
    definition:
      "A design pattern where human oversight is built into an AI agent's workflow at critical decision points. The agent handles the heavy lifting but pauses at important moments to present its work for human review, feedback, and final approval.",
    analogy:
      "It is like autopilot on an airplane. The system handles the routine flying beautifully, but during takeoff, landing, and turbulence, the human pilot takes over. The autopilot does the bulk of the work, but the pilot makes the calls that truly matter.",
    keyInsight:
      "Human in the loop is what makes Agentic AI practical and trustworthy for business use today. The AI handles 90% of the work; the human provides judgment on the 10% that matters most.",
    narration:
      "All pieces are ready. Axel assembles the complete launch package and brings it to your desk. You review each component, approve with minor edits, and hit the big green Approve and Launch button. The human stays in control where it matters...",
    whyItMatters:
      "HITL is why businesses can start using AI agents today rather than waiting for perfect AI. It provides a safety net while still capturing massive efficiency gains.",
  },
  {
    id: 16,
    title: "The Currency",
    conceptName: "Token",
    sceneEmoji: "🔤",
    sceneElements: [
      { emoji: "🧠", label: "Brain Processing", position: "center", animate: "pulse" },
      { emoji: "🔤", label: "[Launch]", position: "left", animate: "slide-in", delay: 0.1 },
      { emoji: "🔤", label: "[the]", position: "left", animate: "slide-in", delay: 0.2 },
      { emoji: "🔤", label: "[dash]", position: "center", animate: "slide-in", delay: 0.3 },
      { emoji: "🔤", label: "[board]", position: "center", animate: "slide-in", delay: 0.4 },
      { emoji: "💰", label: "Cost Ticker", position: "right", animate: "float" },
    ],
    definition:
      "The basic unit of text that an AI model processes. A token is roughly four characters or about three quarters of a word on average, though this varies. Common short words like 'the' or 'is' are one token, while longer words may be split into multiple tokens. Everything the agent reads, thinks about, and generates is measured in tokens. Tokens determine context window size, output length, and how much it costs to run.",
    analogy:
      "Think of tokens like building blocks. Every sentence the AI reads or writes is made of these blocks. A small sentence might be 8 blocks, a full page might be 300. The agent has a limited table to work on, and each block takes up space and costs a tiny amount of money.",
    keyInsight:
      "Tokens are the currency of AI. Understanding them helps you make informed decisions about how to use agents efficiently and what the costs will look like.",
    narration:
      "A behind the scenes look: zoom into Axel's brain as he reads. A sentence breaks into colored blocks, each is a token. A counter tallies them up. A cost ticker shows: more tokens means more compute and more cost...",
    whyItMatters:
      "Token awareness turns vague AI costs into predictable budgets. It is essential knowledge for anyone making purchasing or implementation decisions about AI tools.",
  },
  {
    id: 17,
    title: "Talking to Tools",
    conceptName: "Function Calling",
    sceneEmoji: "📞",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "left", animate: "float" },
      { emoji: "💭", label: "Intent", position: "left", animate: "slide-in", delay: 0.2 },
      { emoji: "📋", label: "Structured Call", position: "center", animate: "slide-in", delay: 0.5 },
      { emoji: "📧", label: "Email Tool", position: "right", animate: "pulse", delay: 0.7 },
      { emoji: "✅", label: "Confirmed", position: "bottom", animate: "slide-in", delay: 1.0 },
    ],
    definition:
      "The mechanism by which an AI agent translates its intent into a precisely structured instruction that an external tool can execute. The agent reasons in natural language about what to do, then generates structured output specifying which function to call and with what parameters.",
    analogy:
      "You know how you might think 'I want pizza tonight' in your head, but to actually order it, you open an app and tap specific buttons: size, toppings, address, payment? Function calling is the same idea. The agent thinks in words but acts through structured, precise instructions.",
    keyInsight:
      "This is the technical bridge between the agent's reasoning and the real world. It is also how developers build agents: they define available functions, and the agent learns when and how to call them.",
    narration:
      "Zoom into Axel using the Email Sender. His brain produces a structured instruction, not natural language but a formatted, machine readable block with specific fields: tool, action, recipient, subject, body. This precise format is what the tool can understand...",
    whyItMatters:
      "Function calling is the mechanism that makes AI integration practical. Understanding it helps you see how agents could connect to your specific business tools and workflows.",
  },
  {
    id: 18,
    title: "When AI Gets It Wrong",
    conceptName: "Hallucination",
    sceneEmoji: "⚠️",
    sceneElements: [
      { emoji: "🤖", label: "\"Hal\"", position: "left", animate: "float" },
      { emoji: "💬", label: "\"$4.2M revenue\"", position: "center", animate: "slide-in" },
      { emoji: "💥", label: "FABRICATED!", position: "center", animate: "pulse", delay: 0.6 },
      { emoji: "📊", label: "Real: $3.1M", position: "right", animate: "slide-in", delay: 0.9 },
      { emoji: "🤖", label: "Axel (Grounded)", position: "bottom", animate: "float", delay: 1.2 },
    ],
    definition:
      "When an AI model generates information that sounds confident and plausible but is factually incorrect or fabricated. This happens because LLMs predict what text should come next based on patterns, not by verifying facts.",
    analogy:
      "Imagine asking someone for directions in a foreign city. Instead of admitting they do not know, they confidently point you down a street that looks right but leads nowhere. They were not trying to mislead you. They genuinely thought it looked correct. That is what hallucination feels like.",
    keyInsight:
      "Hallucination is not a bug that will be fixed someday. It is a fundamental characteristic of how language models work. The solution is to build systems like RAG, tools, guardrails, and human in the loop that ground the agent in real data.",
    narration:
      "A cautionary tale: another agent, Hal, is asked about company revenue. Without tools or RAG, Hal confidently fabricates a number. The real answer is completely different. Then Axel handles the same question, using RAG to retrieve actual data, grounded in truth...",
    whyItMatters:
      "Hallucination awareness is the most important safety lesson for anyone using AI. It is why every other concept in this simulation exists: they all help mitigate this core risk.",
  },
  {
    id: 19,
    title: "Mission Complete 🚀",
    conceptName: "Agentic Workflow",
    sceneEmoji: "🏆",
    sceneElements: [
      { emoji: "🤖", label: "Axel", position: "center", animate: "float" },
      { emoji: "🎉", label: "Launched!", position: "top", animate: "pulse" },
      { emoji: "✅", label: "On Time", position: "left", animate: "slide-in", delay: 0.3 },
      { emoji: "🛠️", label: "4 Tools Used", position: "left", animate: "slide-in", delay: 0.5 },
      { emoji: "🤝", label: "3 Specialists", position: "right", animate: "slide-in", delay: 0.7 },
      { emoji: "🏆", label: "Success!", position: "bottom", animate: "slide-in", delay: 1.0 },
    ],
    definition:
      "The complete process in which AI agents receive a goal, plan their approach, use tools and data, leverage memory and knowledge, reason and self correct, collaborate with specialists, operate within guardrails, and involve humans at critical points to deliver a real world outcome.",
    analogy:
      "It is like watching a well rehearsed play. Every actor knows their part, the stage crew handles the props, the director keeps everyone in sync, and the audience gets a seamless experience. Behind the curtain, dozens of moving pieces work together perfectly. That is an agentic workflow.",
    keyInsight:
      "Every concept you learned works together as an integrated system. The agentic workflow is the sum of all parts, and it is already transforming how work gets done.",
    narration:
      "Everything comes together. The product feature launches! Confetti rains across Agent Town. Axel's full journey replays: from receiving the goal to launching the feature. Every concept you learned made this possible...",
    whyItMatters:
      "You now have a complete mental model of Agentic AI. You can confidently explain these concepts to colleagues and evaluate AI solutions for your organization.",
  },
  {
    id: 20,
    title: "What You Learned",
    conceptName: "Quick Summary",
    sceneEmoji: "📋",
    sceneElements: [
      { emoji: "📋", label: "Summary", position: "center", animate: "pulse" },
      { emoji: "🧠", label: "LLM", position: "left", animate: "slide-in", delay: 0.2 },
      { emoji: "🤖", label: "Agent", position: "right", animate: "slide-in", delay: 0.4 },
      { emoji: "🛠️", label: "Tools", position: "bottom", animate: "slide-in", delay: 0.6 },
      { emoji: "🏆", label: "Complete!", position: "top", animate: "float", delay: 0.8 },
    ],
    definition:
      "Key Takeaways:\n\n1. LLM — A language model that reads, reasons, and generates text\n2. Prompt — The instruction given to shape the model's output\n3. System Prompt — Pre-set rules and persona applied before any user input\n4. AI Agent — An LLM that can autonomously plan, decide, and act\n5. Planning — Decomposing a goal into a sequence of actionable steps\n6. Tools — External capabilities an agent can invoke to interact with the real world\n7. API — A standardized interface for systems to communicate with each other\n8. Memory — Working memory (short term) and persistent memory (long term) for context retention\n9. RAG — Retrieving relevant documents before generating a response\n10. Embeddings — Numeric representations that capture meaning for semantic search\n11. ReAct Loop — A cycle of reasoning, acting, observing, and refining\n12. Context Window — The fixed capacity of text an LLM can process at once\n13. Guardrails — Constraints that keep agent behavior safe and predictable\n14. Multi Agent Orchestration — Multiple specialized agents coordinating on a task\n15. Human in the Loop — Human review and approval at critical decision points\n16. Token — The smallest unit of text processed by an LLM, roughly three quarters of a word\n17. Function Calling — Structured output that maps intent to executable tool actions\n18. Hallucination — When an LLM generates confident but factually incorrect output\n19. Agentic Workflow — All concepts integrated into a cohesive, autonomous system",
    analogy: "",
    keyInsight:
      "You now learned the foundational concepts that are the building blocks behind every AI agent product, platform, and conversation in the industry today.",
    narration:
      "Congratulations! You have completed the entire simulation. Here is a crisp summary of every concept you learned.",
    whyItMatters:
      "With this foundation, you can confidently evaluate AI agent products, participate in technical discussions, and understand how this technology is shaping the future of work.",
  },
];

export const conceptSummary = steps.map((s) => ({
  step: s.id,
  concept: s.conceptName,
  oneLiner: s.keyInsight.split(".")[0] + ".",
}));
