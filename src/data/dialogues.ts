export interface DialogueFrame {
  character: string;
  name: string;
  speech: string;
  side: "left" | "right";
  mood?: "neutral" | "excited" | "thinking" | "warning" | "confused";
}

export interface StepDialogue {
  frames: DialogueFrame[];
}

export const stepDialogues: StepDialogue[] = [
  // Step 1 — LLM
  {
    frames: [
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Welcome to the lab! Let me introduce you to something extraordinary. Inside this chamber sits a brain, trained on billions of pages of text.", side: "left", mood: "excited" },
      { character: "🧠", name: "The Brain", speech: "Hey there! I have read books, websites, conversations, research papers... I can write, reason, summarize, translate, and even crack jokes! 😄", side: "right", mood: "excited" },
      { character: "👤", name: "You", speech: "Impressive! So can you log into our company's project management tool and update the status?", side: "left", mood: "thinking" },
      { character: "🧠", name: "The Brain", speech: "Hmm, no. I can only read and generate text. I cannot click buttons, use software, or remember our conversation after it ends. I just... talk. 😅", side: "right", mood: "confused" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "That is the key limitation! This brain is called a Large Language Model, or LLM. Brilliant with language, but it cannot take action. Let's see how we fix that...", side: "left", mood: "neutral" },
    ],
  },
  // Step 2 — Prompt
  {
    frames: [
      { character: "👤", name: "You", speech: "Okay brain, write me something about our project.", side: "left", mood: "neutral" },
      { character: "🧠", name: "The Brain", speech: "Sure! Projects are important endeavors that require careful planning and execution... *generic rambling continues*", side: "right", mood: "neutral" },
      { character: "👤", name: "You", speech: "That is useless! Let me try again: Write a 150 word status update for the marketing team about the website redesign. Include progress, blockers, and next steps. Professional tone.", side: "left", mood: "thinking" },
      { character: "🧠", name: "The Brain", speech: "Website Redesign Status: This week we completed the homepage wireframes and began user testing. Key blocker: waiting on brand assets from design. Next steps: finalize mobile layouts by Thursday... ✨", side: "right", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "See the difference? That instruction you gave is called a Prompt. The more specific and structured it is, the better the output. Prompt quality equals output quality!", side: "left", mood: "excited" },
    ],
  },
  // Step 3 — System Prompt
  {
    frames: [
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Before anyone talks to the brain, we can pre-program its personality and rules. Watch this...", side: "left", mood: "neutral" },
      { character: "⚙️", name: "Settings Panel", speech: "Loading configuration: 'You are Axel, an AI project manager at TechCorp. You are professional, concise, and always confirm before taking irreversible actions. Never share confidential data externally.'", side: "left", mood: "neutral" },
      { character: "🧠", name: "The Brain", speech: "Configuration received! I am now Axel. I know my role, my boundaries, and how I should communicate. I will always follow these rules, even if someone asks me to break them.", side: "right", mood: "excited" },
      { character: "👤", name: "You", speech: "So this is like an orientation day for a new employee, everything they need to know before they start?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! This hidden configuration is called a System Prompt. It is what turns a generic brain into a specific, reliable assistant with a clear identity and rules.", side: "left", mood: "excited" },
    ],
  },
  // Step 4 — AI Agent
  {
    frames: [
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Now for the big moment. We are not just going to chat with this brain anymore. We are giving it a body and a mission!", side: "left", mood: "excited" },
      { character: "🤖", name: "Axel", speech: "I am alive! I am Axel, your AI project manager. I do not just answer questions. Give me a goal, and I will figure out how to achieve it! 💪", side: "right", mood: "excited" },
      { character: "📋", name: "Task Card", speech: "NEW MISSION: Launch the customer dashboard feature by Friday. Coordinate research, documentation, engineering, and communications.", side: "left", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "Got it! Let me start planning. I will break this down, figure out what tools I need, and start executing. No need to hold my hand through every step.", side: "right", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "THIS is an AI Agent. Not just a brain that talks, but a system that can plan, decide, act, and adapt. The brain went from reactive to proactive!", side: "left", mood: "excited" },
    ],
  },
  // Step 5 — Planning & Reasoning
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Alright, 'launch dashboard by Friday' is a big goal. I cannot just start doing random things. I need a PLAN. Let me think... 🤔", side: "right", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "Step 1: Research competitors. Step 2: Write the feature specification. Step 3: Coordinate with engineering. Step 4: Draft launch email. Step 5: Run quality checks.", side: "right", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "The order matters! I cannot write a launch email before knowing what was built. I cannot coordinate engineering without a specification. Each step feeds the next.", side: "right", mood: "thinking" },
      { character: "👤", name: "You", speech: "That is impressive. It is like watching someone map out a road trip instead of just driving randomly.", side: "left", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! This ability to break goals into logical, ordered steps is called Planning and Reasoning. Without it, the agent would just try random actions and hope for the best.", side: "left", mood: "neutral" },
    ],
  },
  // Step 6 — Tools
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Time for Step 1: research competitors. But wait, my training data is from last year. I need CURRENT information. I need... tools! 🛠️", side: "right", mood: "thinking" },
      { character: "🛠️", name: "Tool Hub", speech: "Welcome, Axel! Available tools: 🔍 Web Search, 📊 Data Connector, 📧 Email Sender, 💻 Code Runner, 📅 Calendar, 📁 File Reader", side: "left", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "I will use Web Search to find what competitors launched this month. *searches* Found 12 relevant articles about competitor features! 📋", side: "right", mood: "excited" },
      { character: "👤", name: "You", speech: "So the tools are like giving a brilliant chef an actual kitchen? Without them, the talent is wasted?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Perfect analogy! Tools turn a chatbot into a capable agent. Each tool is a superpower: search, email, code, data, files. The agent decides which tool to use and when.", side: "left", mood: "excited" },
    ],
  },
  // Step 7 — API
  {
    frames: [
      { character: "👤", name: "You", speech: "When Axel used Web Search, how did he actually connect to it? Does he just... know how to use Google?", side: "left", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "Great question! I wrote a structured request: {tool: 'WebSearch', query: 'competitor dashboard features 2025', limit: 10}. Very precise, like filling out a form.", side: "right", mood: "neutral" },
      { character: "🔌", name: "API Gateway", speech: "Request received! Forwarding to search service... Processing... Results ready! Sending back 10 structured results with titles, URLs, and summaries.", side: "left", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "And I get back structured data I can actually work with. It is like a drive through window: I place an order, the kitchen makes it, and I get my food back through the window.", side: "right", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "That 'window' is called an API, Application Programming Interface. It is the structured communication channel between any two software systems. Every digital tool works this way!", side: "left", mood: "neutral" },
    ],
  },
  // Step 8 — Memory
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "I just found great research data! But I also need to remember what happened in our last project retrospective... Let me check my memory. 🗄️", side: "right", mood: "thinking" },
      { character: "📝", name: "Working Memory", speech: "Current task context: Dashboard feature launch. Competitor research complete. Next: write the feature specification. Boss prefers bullet point format.", side: "left", mood: "neutral" },
      { character: "🗄️", name: "Long Term Memory", speech: "Retrieved: Last quarter's retrospective noted that engineering prefers specifications with clear acceptance criteria. Company brand guide updated January 2025.", side: "left", mood: "neutral" },
      { character: "👤", name: "You", speech: "So short term memory, or working memory, is like the whiteboard in the meeting room, and long term memory is like your personal notebook you have been keeping for years?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! Without memory, Axel would start from scratch every time, like someone with amnesia. Memory is what makes agents feel continuous and aware of context across conversations.", side: "left", mood: "neutral" },
    ],
  },
  // Step 9 — RAG
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Time to write the feature specification! But I should not just wing it. I need to align with actual company strategy. Let me search our knowledge base... 📚", side: "right", mood: "thinking" },
      { character: "📚", name: "Knowledge Library", speech: "Searching for: 'product roadmap Q1 priorities'... Found 3 relevant documents! 📄 Product Roadmap 2025, 📄 Brand Guidelines v3, 📄 Dashboard Requirements Doc", side: "left", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "Now I can write a specification that uses real company terminology, references actual priorities, and aligns with the roadmap. Much better than guessing from general knowledge!", side: "right", mood: "excited" },
      { character: "👤", name: "You", speech: "So it is like writing an exam where you are allowed to bring your notes. Your answers are backed by real information instead of just memory?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "That is RAG in a nutshell: Retrieval Augmented Generation. First retrieve relevant documents, THEN generate a response. It bridges the gap between generic AI and YOUR specific company context.", side: "left", mood: "excited" },
    ],
  },
  // Step 10 — Embeddings & Vector Database
  {
    frames: [
      { character: "👤", name: "You", speech: "How did the Library find those documents so fast? Axel did not use exact keywords from the documents.", side: "left", mood: "thinking" },
      { character: "📚", name: "Knowledge Library", speech: "Great question! When Axel searched 'product roadmap Q1 priorities,' I did not look for those exact words. I understood the MEANING of his search.", side: "left", mood: "neutral" },
      { character: "📚", name: "Knowledge Library", speech: "Every document is converted into a pattern of numbers, like a GPS coordinate based on meaning. Your search gets the same treatment. Then I find documents whose 'coordinates' are nearby!", side: "left", mood: "excited" },
      { character: "👤", name: "You", speech: "So searching for 'customer churn' would also find documents about 'retention rates' and 'loyalty programs'?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! These meaning coordinates are called Embeddings, and the system that stores and searches them is a Vector Database. It is search by meaning, not just keywords.", side: "left", mood: "excited" },
    ],
  },
  // Step 11 — ReAct Loop
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Feature specification draft is done! Let me review it before sending... *reads through carefully* 🔍", side: "right", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "Hmm, wait. I wrote 'real time analytics module' but my research shows our tech stack does not support real time processing yet! That is a problem. ❌", side: "right", mood: "warning" },
      { character: "🤖", name: "Axel", speech: "Let me think... I will change this to propose a phased approach instead: batch processing now, real time in version 2. *revises section* ✅ Much better!", side: "right", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "Reviewing again... tone matches brand guidelines ✅, all requirements covered ✅, references are accurate ✅. Now it is ready!", side: "right", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "What Axel just did is the ReAct Loop: Act, Observe, Think, Act again. He does not submit first drafts. He self corrects until the quality is right.", side: "left", mood: "neutral" },
    ],
  },
  // Step 12 — Context Window
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "My desk is getting crowded! Research notes, competitor data, brand guidelines, the specification draft, tool results... there is a lot to keep track of.", side: "right", mood: "thinking" },
      { character: "📊", name: "Desk Monitor", speech: "⚠️ Desk Capacity: 90% full. Warning: loading more documents may cause older notes to fall off!", side: "left", mood: "warning" },
      { character: "🤖", name: "Axel", speech: "I need to prioritize! Let me summarize long documents into shorter reference cards, and archive the competitor data I have already used. Free up desk space!", side: "right", mood: "neutral" },
      { character: "👤", name: "You", speech: "What happens if the desk actually overflows?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "The oldest or least relevant information simply falls off. This 'desk' is called the Context Window, the maximum amount of information an AI can consider at once. Smart agents manage it strategically!", side: "left", mood: "neutral" },
    ],
  },
  // Step 13 — Guardrails
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Specification is ready! Time to email it to the engineering team and... wait, someone also asked me to post it on our public Twitter. 🤔", side: "right", mood: "thinking" },
      { character: "🛡️", name: "Safety Gate", speech: "🚨 HOLD! Action blocked. Rule violated: 'Internal documents must not be shared externally.' This specification is classified as internal.", side: "left", mood: "warning" },
      { character: "🤖", name: "Axel", speech: "Right! I cannot post internal documents publicly. I will send it to engineering (internal, approved ✅) but block the Twitter post (external, denied ❌). Let me explain why to the requester.", side: "right", mood: "neutral" },
      { character: "👤", name: "You", speech: "So the guardrails caught a potentially dangerous action, even though someone asked for it?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! Guardrails are predefined safety rules. They override requests that violate policy. Think of them like guardrails on a mountain road: they keep you safe without slowing you down.", side: "left", mood: "neutral" },
    ],
  },
  // Step 14 — Multi Agent Orchestration
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "The specification is approved! Now I need marketing materials, engineering coordination, AND quality testing, all by Friday. That is a lot for one agent... 🤔", side: "right", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "Time to call in the specialists! 📣 Mara, handle the marketing email. 🔧 Engi, coordinate with the engineering team. 🧪 Quinn, run quality checks.", side: "right", mood: "excited" },
      { character: "📣", name: "Mara", speech: "Marketing email drafted! Highlighting the three key features from the specification. Ready for review! 📧", side: "left", mood: "excited" },
      { character: "🤖", name: "Axel", speech: "All three working in parallel! I am monitoring for conflicts. Wait, Mara mentioned a feature that Quinn flagged as failing testing. Let me coordinate a fix before the email goes out.", side: "right", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "This is Multi Agent Orchestration! Specialized agents working in parallel, coordinated by Axel. Like an orchestra conductor making sure every instrument plays in harmony. 🎵", side: "left", mood: "excited" },
    ],
  },
  // Step 15 — Human in the Loop
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "Everything is ready! Feature specification ✅, engineering coordination ✅, marketing email ✅, quality results ✅. I have assembled the complete launch package. 📦", side: "right", mood: "excited" },
      { character: "🤖", name: "Axel", speech: "Now, I COULD send all of this out right now. But this is a high stakes launch. Some decisions need human judgment. Let me bring this to your desk.", side: "right", mood: "neutral" },
      { character: "👤", name: "You", speech: "*reviews specification* Looks great! One minor wording edit. *checks email* Approved. *sees quality results* Hmm, add a note about that edge case. ✏️", side: "left", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "Adjustments made! Here is the updated package for your final approval.", side: "right", mood: "neutral" },
      { character: "👤", name: "You", speech: "*hits big green Approve and Launch button* 🟢 This is Human in the Loop: the AI does 90% of the work, but I provide judgment on the 10% that matters most.", side: "left", mood: "excited" },
    ],
  },
  // Step 16 — Token
  {
    frames: [
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Quick behind the scenes look! Let us zoom into how Axel's brain actually processes language. It does not read whole words...", side: "left", mood: "neutral" },
      { character: "🧠", name: "The Brain", speech: "When I see 'Launch the dashboard feature by Friday,' I break it into chunks: [Launch] [the] [dash] [board] [feature] [by] [Fri] [day]. Eight pieces!", side: "right", mood: "neutral" },
      { character: "🧠", name: "The Brain", speech: "Each piece is called a Token. A token is roughly four characters or about three quarters of a word on average. A full page is about 300 tokens. My entire desk space (context window) is about 128,000 tokens, roughly a 400 page book.", side: "right", mood: "thinking" },
      { character: "💰", name: "Cost Ticker", speech: "Every token processed costs a tiny amount! More tokens means more computing means more cost. Tokens are the currency of AI.", side: "left", mood: "neutral" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Understanding tokens helps you understand both what AI can handle (context window) and what it costs (pricing). It is like units on a phone plan!", side: "left", mood: "neutral" },
    ],
  },
  // Step 17 — Function Calling
  {
    frames: [
      { character: "🤖", name: "Axel", speech: "I need to email the engineering team the specification. In my head, I think: 'Send an email to the engineering team with the specification.' That is natural language.", side: "right", mood: "thinking" },
      { character: "🤖", name: "Axel", speech: "But the Email tool does not understand casual language! I need to translate my intent into a precise, structured format it can execute.", side: "right", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "Generating: { tool: 'Email Sender', action: 'send_email', to: 'eng-team@techcorp.com', subject: 'Dashboard Specification: Ready for Review', body: [specification], priority: 'High' }", side: "right", mood: "neutral" },
      { character: "📧", name: "Email Tool", speech: "Structured instruction received! Executing... ✅ Email sent at 10:32 AM. Confirmation: {status: 'sent'}", side: "left", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "This translation from intent to structured instruction is called Function Calling. It is how the agent bridges thinking (language) and doing (tools).", side: "left", mood: "neutral" },
    ],
  },
  // Step 18 — Hallucination
  {
    frames: [
      { character: "🤖", name: "Hal (Bad Agent)", speech: "Someone asked me: 'What was our company revenue last quarter?' I do not have access to any financial data, but... $4.2 million, up 15%! Sounds about right! 😄", side: "right", mood: "excited" },
      { character: "💥", name: "Reality Check", speech: "🚨 FABRICATED! The real number is $3.1 million, DOWN 2%. Hal just made up something that sounded plausible but was completely wrong!", side: "left", mood: "warning" },
      { character: "👤", name: "You", speech: "Wait, the AI lied?!", side: "left", mood: "confused" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Not lying, hallucinating. LLMs predict what text SHOULD come next based on patterns. Plausible is not the same as true. Hal was not being malicious, just... making things up.", side: "left", mood: "warning" },
      { character: "🤖", name: "Axel", speech: "That is why I use RAG, tools, and guardrails! When I got the same question, I retrieved the ACTUAL financial report first. Grounded in real data means no hallucination. ✅", side: "right", mood: "neutral" },
    ],
  },
  // Step 19 — Agentic Workflow
  {
    frames: [
      { character: "🎉", name: "Agent Town", speech: "🚀 THE DASHBOARD FEATURE HAS LAUNCHED! On time, on target! Confetti everywhere! 🎊", side: "left", mood: "excited" },
      { character: "🤖", name: "Axel", speech: "What a journey! I received a goal, planned my approach, used tools, retrieved company documents, self corrected my work, orchestrated a team, passed safety checks, and got human approval.", side: "right", mood: "excited" },
      { character: "🤖", name: "Axel", speech: "Results: Feature launched ✅ | 5 sub tasks ✅ | 4 tools used | 3 documents retrieved via RAG | 2 self corrections | 3 specialists plus 1 orchestrator | 1 human approval | 1 hallucination prevented!", side: "right", mood: "excited" },
      { character: "👤", name: "You", speech: "So everything works together as one integrated system?", side: "left", mood: "thinking" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Exactly! That complete end to end process is called an Agentic Workflow. Every concept you learned, LLM, prompts, agents, tools, memory, RAG, and more, working together as one powerful system. 🏆", side: "left", mood: "excited" },
    ],
  },
  // Step 20 — Quick Summary
  {
    frames: [
      { character: "👨‍🔬", name: "Dr. Lin", speech: "Congratulations! You have completed the entire simulation. Let us take a moment to look back at everything you have learned. 🎓", side: "left", mood: "excited" },
      { character: "🧠", name: "The Brain", speech: "It all started with me, the LLM: a language brain that can read and write but cannot act on its own. Then prompts taught you how to instruct me effectively.", side: "right", mood: "neutral" },
      { character: "🤖", name: "Axel", speech: "Then I was born! An agent with planning, tools, memory, and the ability to self correct. RAG gave me access to real company knowledge. Guardrails kept me safe. And humans stayed in control where it mattered.", side: "right", mood: "excited" },
      { character: "👨‍🔬", name: "Dr. Lin", speech: "You now understand the foundational concepts of Agentic AI. From tokens and embeddings to multi agent orchestration and hallucination prevention. These are the building blocks behind every AI agent today.", side: "left", mood: "neutral" },
      { character: "👤", name: "You", speech: "I feel ready to have real conversations about AI agents, evaluate products, and understand how this technology will shape the future of work. Thank you, everyone! 🙌", side: "left", mood: "excited" },
    ],
  },
];
