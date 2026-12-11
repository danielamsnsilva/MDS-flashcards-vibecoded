// The deck. Edit questions and answers here.
window.Flashcards = window.Flashcards || {};

window.Flashcards.CARDS = [
  { q: 'What is “vibecoding”?',
    a: 'A style of building software where you describe what you want in natural language and let an AI generate most of the code, steering by results and feel rather than writing every line yourself.' },
  { q: 'Who popularized the term “vibe coding”, and when?',
    a: 'Andrej Karpathy, in a post in February 2025, describing “fully giving in to the vibes” and forgetting that the code even exists.' },
  { q: 'What is the main loop of a vibecoding session?',
    a: 'Prompt → AI generates code → run it and look at the result → describe what to change or paste the error → repeat.' },
  { q: 'Why does writing a clear, specific prompt matter?',
    a: 'The AI fills gaps with guesses. Stating goals, constraints, tech stack and examples up front cuts down on rework and wrong assumptions.' },
  { q: 'What should you do when the AI’s code throws an error?',
    a: 'Give the exact error message and context back to the AI, ask it to explain the cause, and verify the fix by running the code again.' },
  { q: 'What is a big risk of shipping vibecoded apps without review?',
    a: 'Hidden bugs and security holes, like exposed API keys, missing input validation or weak authentication, that nobody actually understood or checked.' },
  { q: 'Why is version control (e.g. Git) essential when vibecoding?',
    a: 'AI changes can be large and unexpected. Frequent commits let you roll back to a working state when a new prompt breaks things.' },
  { q: 'What kinds of projects is vibecoding best suited for?',
    a: 'Prototypes, MVPs, internal tools, personal scripts and learning experiments, where speed matters more than long-term maintainability.' },
  { q: 'What is “context” in AI-assisted coding, and why does it matter?',
    a: 'The information the model can see: files, docs, previous messages, errors. Better, relevant context leads to code that fits your project.' },
  { q: 'How can you keep vibecoded code maintainable?',
    a: 'Work in small steps, ask for tests, request explanations, refactor regularly, and read the important parts so you actually understand the codebase.' },
];
