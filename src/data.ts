import { PersonalInfo, Course, Certification, SkillCategory } from "./types";

export const personalInfo: PersonalInfo = {
  name: "Syed Arif Shah",
  fatherName: "Syed Khyal Shah",
  university: "Kohat University of Science and Technology (KUST)",
  degree: "Bachelor of Science in Computer Science (BS CS)",
  semesterCompleted: "2nd Semester Completed",
  registrationNo: "HCS120252008",
  primaryLocation: "KUST Hangu Campus, Pakistan",
  email: "arif03362290021@gmail.com",
  phone: "03328009849",
  github: "arif03362290021-cloud",
  linkedin: "Arif Shah",
  interests: [
    "Artificial Intelligence (AI)",
    "AI Agent Engineering",
    "Generative AI & LLMs",
    "Python Programming",
    "Autonomous Agents",
    "Machine Learning & Data Analysis"
  ],
  careerObjective: "To become a professional AI Engineer by applying my knowledge in Artificial Intelligence, Machine Learning, Python Programming, and Software Development while continuously learning and implementing modern cutting-edge technologies to build autonomous agents and innovative neural solutions."
};

export const skillsData: SkillCategory[] = [
  {
    title: "AI & Cognitive Systems",
    skills: [
      {
        name: "AI Agent Architecture",
        level: "Advanced",
        percentage: 92,
        description: "Designing multi-agent frameworks, task delegation systems, and conversational Python loops."
      },
      {
        name: "Generative AI & LLMs",
        level: "Advanced",
        percentage: 90,
        description: "Prompt engineering, contextual framing, Custom GPT development, and prompt chaining."
      },
      {
        name: "Python Programming",
        level: "Advanced",
        percentage: 88,
        description: "Primary language for data manipulation, file processing, OOP design, and scripting AI workflows."
      },
      {
        name: "Microsoft Data Analysis with Python",
        level: "Intermediate",
        percentage: 85,
        description: "Utilizing Python data libraries for data cleansing, metric derivation, and analytics visualization."
      },
      {
        name: "AI Content Creation & Design",
        level: "Advanced",
        percentage: 90,
        description: "Directing multi-modal generative pipelines for synthetic text, visual layouting, and asset scaling."
      }
    ]
  },
  {
    title: "Core Computer Science & Engineering",
    skills: [
      {
        name: "Object-Oriented Programming (OOP)",
        level: "Advanced",
        percentage: 86,
        description: "Deep understanding of class structures, inheritance hierarchies, abstract methods, and polymorphism."
      },
      {
        name: "C++ & Modern C++",
        level: "Intermediate",
        percentage: 80,
        description: "Systems programming, STL container usage, memory management, and pointers."
      },
      {
        name: "Software Engineering Concepts",
        level: "Intermediate",
        percentage: 84,
        description: "Software development lifecycle, requirements elicitation, design mockups, and structured methodologies."
      },
      {
        name: "Digital Logic & Boolean Algebra",
        level: "Intermediate",
        percentage: 82,
        description: "Design of logical combinations, digital state devices, truth-table analysis, and simplification logic."
      }
    ]
  },
  {
    title: "Web Technology & Digital Marketing",
    skills: [
      {
        name: "HTML5 & CSS3",
        level: "Intermediate",
        percentage: 88,
        description: "Responsive layouts, clean grid structures, media styling, and Tailwind design paradigms."
      },
      {
        name: "JavaScript (ES6+)",
        level: "Intermediate",
        percentage: 78,
        description: "Asynchronous API integration, event processing, DOM architecture, and state lifecycle management."
      },
      {
        name: "Social Media Marketing",
        level: "Intermediate",
        percentage: 80,
        description: "Audience segment profiling, visual layout storytelling, and organic reach optimization."
      }
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    title: "AI Agents and Agentic AI with Python & Generative AI",
    issuer: "Vanderbilt University (via Coursera)",
    description: "Authorized by Vanderbilt University and offered through Coursera. Instructed by Dr. Jules White, Professor of Computer Science. Validated systemic architectures for multi-agent execution loops, feedback-oriented prompt structures, and state-retaining conversational agents.",
    skillsVerified: ["Python Multi-Agents", "State Persistence", "Agent Decision Making"],
    verifyUrl: "https://coursera.org/verify/41IEYCVYOT4K",
    date: "Jul 2, 2026",
    credentialId: "41IEYCVYOT4K"
  },
  {
    title: "AI Agents and Agentic AI Architecture in Python",
    issuer: "Vanderbilt University (via Coursera)",
    description: "Authorized by Vanderbilt University and offered through Coursera. Instructed by Dr. Jules White, Professor of Computer Science. Validated specialized software patterns for autonomous planning networks, memory delegation, and python-based agentic tools integration.",
    skillsVerified: ["Agentic Frameworks", "Memory Networks", "Python Logic Chaining"],
    verifyUrl: "https://coursera.org/verify/P1IRAGX1Y4L1",
    date: "Jul 2, 2026",
    credentialId: "P1IRAGX1Y4L1"
  },
  {
    title: "OpenAI GPTs: Creating Your Own Custom AI Assistants",
    issuer: "Vanderbilt University (via Coursera)",
    description: "Authorized by Vanderbilt University and offered through Coursera. Instructed by Dr. Jules White, Professor of Computer Science. Validated technical specifications for instruction-tuned models, knowledge storage base injection, Custom GPT design, and external systems API action schemas.",
    skillsVerified: ["Custom Actions", "Knowledge Retrieval", "Instruction Tuning"],
    verifyUrl: "https://coursera.org/verify/XMYVER7GPPIT",
    date: "Jul 2, 2026",
    credentialId: "XMYVER7GPPIT"
  },
  {
    title: "AI Fundamentals",
    issuer: "Google (via Coursera)",
    description: "Authorized by Google and offered through Coursera. Supervised by Amanda Brophy, Global Director of Google Career Certificates. Validated essential cognitive computing principles, supervised/unsupervised machine learning pathways, neural networks, and AI engineering safety frameworks.",
    skillsVerified: ["Machine Learning Basics", "AI Ethics", "Neural Network Concepts"],
    verifyUrl: "https://coursera.org/verify/0LHGL0CJI0NQ",
    date: "Jul 2, 2026",
    credentialId: "0LHGL0CJI0NQ"
  },
  {
    title: "AI for Content Creation",
    issuer: "Google (via Coursera)",
    description: "Authorized by Google and offered through Coursera. Supervised by Amanda Brophy, Global Director of Google Career Certificates. Validated multi-modal prompt engineering, generative design strategies, semantic media pipelines, and prompt chaining for production content asset creation.",
    skillsVerified: ["Prompt Engineering", "Modal Orchestration", "Visual Storytelling"],
    verifyUrl: "https://coursera.org/verify/SRXDVT44JEBM",
    date: "Jul 2, 2026",
    credentialId: "SRXDVT44JEBM"
  }
];

export const coursesData: Course[] = [
  // AI & Tech
  {
    name: "Python Programming",
    category: "AI & Tech",
    description: "Hands-on foundation in high-level scripting, data types, structures (lists, dicts), and functional syntax.",
    keyTopics: ["Syntax and Control Flow", "Functions & Scope", "File I/O Streams", "Module Importing"],
    relevanceToAI: "The foundational language of almost all modern AI, neural architectures, and scientific libraries."
  },
  {
    name: "AI Fundamentals",
    category: "AI & Tech",
    description: "Core concepts of artificial intelligence, historical evolution, basic algorithms, and cognitive principles.",
    keyTopics: ["Search Algorithms", "Introduction to ML", "Neural Concepts", "Ethical AI Principles"],
    relevanceToAI: "Sets the baseline framework for studying advanced machine learning and neural pathways."
  },
  {
    name: "AI Content Creation",
    category: "AI & Tech",
    description: "Leveraging generative pipelines for image synthesis, text automation, and creative media asset creation.",
    keyTopics: ["Prompt Crafting", "Image Diffusion Prompts", "Style Transfer", "Synthesized Editing"],
    relevanceToAI: "A practical application of LLMs and diffusion models in production and design."
  },
  {
    name: "Custom GPT Development",
    category: "AI & Tech",
    description: "Creating custom prompt containers, system files, and dynamic action calling schemas.",
    keyTopics: ["System Persona Modeling", "Knowledge Storage Injection", "Custom Actions Setup", "API Integration"],
    relevanceToAI: "Directly implements targeted agent-like behavior customized to resolve specific business tasks."
  },
  {
    name: "AI Agents with Python",
    category: "AI & Tech",
    description: "Building systems where Python scripts leverage LLMs to perform external calculations and sequence decisions.",
    keyTopics: ["ReAct Framework", "Chaining Systems", "Local Script Execution", "API Integration Protocols"],
    relevanceToAI: "The absolute bridge between static prediction models and active, goal-driven autonomous software."
  },
  {
    name: "AI Architecture",
    category: "AI & Tech",
    description: "Overview of neural architectures, transformers, embedding structures, and token processing pipelines.",
    keyTopics: ["Attention Mechanisms", "Transformers Overview", "Vector Spaces", "Tokenization Concepts"],
    relevanceToAI: "Gives deep theoretical insight into why modern transformers behave and scale the way they do."
  },
  {
    name: "Generative AI",
    category: "AI & Tech",
    description: "Theoretical and practical study of generative modeling techniques, prompt design, and context management.",
    keyTopics: ["LLM Topologies", "Context Windows", "Temperature & Top-P Scaling", "Zero/Few-Shot Learning"],
    relevanceToAI: "Direct instruction on modern foundation models that power the ongoing AI revolution."
  },
  {
    name: "AI Agent Developer",
    category: "AI & Tech",
    description: "Advanced study of goal-oriented software, loops, planning mechanisms, and dynamic action orchestration.",
    keyTopics: ["Goal Decomposition", "Tool Execution Loops", "Agent Swarms", "Feedback Refinement"],
    relevanceToAI: "Prepares a computer science student to write the next generation of autonomous background workers."
  },
  {
    name: "Microsoft Data Analysis with Python",
    category: "AI & Tech",
    description: "Using Python data ecosystems to process datasets, formulate metrics, and build analysis dashboards.",
    keyTopics: ["Pandas & NumPy", "Matplotlib/Seaborn Visualization", "Data Cleansing Steps", "Statistical Metrics"],
    relevanceToAI: "Essential for preprocessing raw inputs before training, evaluation, or passing to an agent."
  },
  {
    name: "Meta Data Analyst",
    category: "AI & Tech",
    description: "Structuring, extracting, and profiling metadata parameters to maintain clean digital file systems and search indices.",
    keyTopics: ["Data Tagging Schemes", "Indexing Architecture", "Schema Definitions", "JSON/XML Processing"],
    relevanceToAI: "Clean structured data and clean tags are vital for LLMs to retrieve context via RAG (Retrieval-Augmented Generation)."
  },
  {
    name: "HTML CSS JavaScript",
    category: "AI & Tech",
    description: "Full stack basic web development covering layout elements, responsive visual layers, and functional scripts.",
    keyTopics: ["HTML5 semantic tags", "CSS Grid & Flexbox", "JavaScript ES6 Features", "Async Fetch Calls"],
    relevanceToAI: "Crucial for building UI frontends (chatbots, dashboards) to let humans interact with underlying AI engines."
  },

  // Core CS & Math
  {
    name: "Object-Oriented Programming (OOP)",
    category: "Core CS & Math",
    description: "Writing structural, modular, and reusable code based on the core pillars of classes and objects.",
    keyTopics: ["Encapsulation", "Inheritance Structures", "Polymorphism Types", "Abstract Interfaces"],
    relevanceToAI: "Essential for managing the complex, modular structures of agent libraries like LangChain or AutoGen."
  },
  {
    name: "C++ Programming & Modern C++",
    category: "Core CS & Math",
    description: "Rigorous systems language training covering variable layouts, execution logic, pointers, and memory layout.",
    keyTopics: ["Memory Allocation", "Pointers and References", "Standard Template Library (STL)", "Compilation Lifecycles"],
    relevanceToAI: "Underpins low-level machine learning runtimes (like llama.cpp) where compute efficiency is paramount."
  },
  {
    name: "Digital Logic Design",
    category: "Core CS & Math",
    description: "How physical electrical gates construct processing architectures, memory registers, and computing units.",
    keyTopics: ["Logic Gates", "Karnaugh Maps", "Sequential Circuits", "Flip-Flops & Counters"],
    relevanceToAI: "Foundational logic behind the physical hardware (CPUs/GPUs) that runs all software computations."
  },
  {
    name: "Software Engineering",
    category: "Core CS & Math",
    description: "Design paradigms, team collaboration methodologies, architecture mapping, testing procedures, and quality metrics.",
    keyTopics: ["Agile/Waterfall Models", "System Architecture Modeling", "Software Testing Suites", "Requirements Specification"],
    relevanceToAI: "Translates abstract programming scripts into stable, testable, and production-ready applications."
  },
  {
    name: "Discrete Mathematics",
    category: "Core CS & Math",
    description: "Mathematical structures that are fundamentally discrete rather than continuous, crucial for computer science.",
    keyTopics: ["Set Theory", "Graph Theory", "Propositional Logic", "Combinatorics and Trees"],
    relevanceToAI: "Graph theory powers knowledge graph RAG, and propositional logic underpins program correctness and logic engines."
  },
  {
    name: "Linear Algebra",
    category: "Core CS & Math",
    description: "Vector spaces, multi-dimensional array transformation, system of linear equations, and matrices.",
    keyTopics: ["Matrix Operations", "Eigenvalues & Eigenvectors", "Vector Projections", "Coordinate Spaces"],
    relevanceToAI: "The exact mathematical framework of high-dimensional embeddings, neural network weights, and tensor calculations."
  },
  {
    name: "Boolean Algebra",
    category: "Core CS & Math",
    description: "Algebraic logic values of true/false, logical expressions, gate simplifications, and state equations.",
    keyTopics: ["And/Or/Not gates", "De Morgan's Theorems", "Logical Minimization", "Switching Functions"],
    relevanceToAI: "Underlies binary processing and binary representation patterns used in vector embeddings and logic loops."
  },
  {
    name: "Quantitative Reasoning",
    category: "Core CS & Math",
    description: "Analyzing statistical charts, deriving mathematical formulations, and evaluating metric claims logically.",
    keyTopics: ["Data Analysis", "Mathematical Estimation", "Statistical Distribution", "Logical Deductions"],
    relevanceToAI: "Critical for evaluating model metrics, benchmark scoring, and assessing analytical performance."
  },
  {
    name: "ICT (Information and Communication Technology)",
    category: "Core CS & Math",
    description: "The holistic structure of computing devices, internet communication protocols, operating systems, and networking.",
    keyTopics: ["Networking Basics", "Operating Systems Tasks", "Database Fundamentals", "Security Overviews"],
    relevanceToAI: "Provides the baseline networking and platform environment details where all AI agents are deployed."
  },

  // General & Business
  {
    name: "Functional English & Expository Writing",
    category: "General & Business",
    description: "Mastery of written expression, structural arguments, documentation standards, and persuasive writing styles.",
    keyTopics: ["Grammar and Style", "Thesis Construction", "Technical Essay Writing", "Oral Presentation Skills"],
    relevanceToAI: "Highly relevant for prompt engineering, where precise syntax, clarity, and articulation directly control the model's output quality."
  },
  {
    name: "Philosophy",
    category: "General & Business",
    description: "Critical inquiry into logic, ethics, human thought, and systems of knowledge.",
    keyTopics: ["Epistemology", "Ethics and Morals", "Logic & Reasoning", "Existential Philosophy"],
    relevanceToAI: "Important for AI Safety and AI Ethics, evaluating the cognitive boundary between human sentience and artificial logic."
  },
  {
    name: "Fehme Quran",
    category: "General & Business",
    description: "A comprehensive academic understanding of the scriptural principles, moral ethics, and linguistic elegance of the Holy Quran.",
    keyTopics: ["Linguistic Styling", "Moral Guidelines", "Historical Chronicles", "Societal Ethics"],
    relevanceToAI: "Fosters ethical awareness, philosophical integrity, and deep logical appreciation of textual structures."
  },
  {
    name: "Social Media Marketing",
    category: "General & Business",
    description: "Understanding digital platform algorithms, organic reach, content strategies, and user profiling.",
    keyTopics: ["Platform Analytics", "Content Storyboarding", "Audience Profiling", "Brand Storytelling"],
    relevanceToAI: "Helps in understanding user engagement, text sentiment, and deploying automated agent workflows for digital campaigns."
  }
];
