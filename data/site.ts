export type Book = {
  id: number;
  slug: string;
  title: string;
  question: string;
  function: string;
};

export type IdeaNode = {
  term: string;
  explanation: string;
};

export type FieldNote = {
  label: string;
  title: string;
  excerpt: string;
  date: string;
};

export type Discussion = {
  title: string;
  prompt: string;
  replies: number;
  status: string;
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Discussions", href: "/discussions" },
  { label: "Books", href: "/books" },
  { label: "Contact", href: "/contact" },
];

export const books: Book[] = [
  {
    id: 1,
    slug: "divine-origin",
    title: "The Architecture of Divine Origin",
    question: "What is true?",
    function:
      "Tests the origin of the Qur'an through elimination, competing models, constraints, drift, coherence, and what remains after human explanations fail.",
  },
  {
    id: 2,
    slug: "walls-open-field",
    title: "Walls in an Open Field",
    question: "What is attacking me?",
    function:
      "Maps the six directions of vulnerability and the need for walls plus refuge.",
  },
  {
    id: 3,
    slug: "the-longest-journey",
    title: "The Longest Journey",
    question: "Why does truth fail to become me?",
    function:
      "Investigates the gap between knowing and becoming, and why sincerity, exposure, and emotion often fail to transform a person.",
  },
  {
    id: 4,
    slug: "steady-man",
    title: "The Architecture of a Steady Man",
    question: "What does stability look like?",
    function:
      "Builds the internal architecture of a stable human being through discipline, constraint, fitrah, awareness, restraint, and long-term formation.",
  },
  {
    id: 5,
    slug: "the-lens",
    title: "The Lens",
    question: "How do I see what is actually there?",
    function:
      "Teaches structural analysis through function, actors, incentives, constraints, definitions, narratives, installation, outputs, and feedback loops.",
  },
  {
    id: 6,
    slug: "the-last-want",
    title: "Elias The Last Want",
    question: "What happens when comfort wins?",
    function:
      "Applies the lens to a fictional civilization-scale case study of optimization, convenience, emotional management, memory, dependence, and disappearance.",
  },
];

export const bookNavOrder = [
  "divine-origin",
  "the-longest-journey",
  "steady-man",
  "walls-open-field",
  "the-lens",
  "the-last-want",
];

export const orderedBooks = bookNavOrder
  .map((slug) => books.find((book) => book.slug === slug))
  .filter((book): book is Book => Boolean(book));

export const ideaNodes: IdeaNode[] = [
  {
    term: "lens",
    explanation:
      "The interpretive apparatus that decides what becomes visible before a person begins to reason.",
  },
  {
    term: "signal",
    explanation:
      "A trace from reality that must survive noise, bias, convenience, and narrative pressure.",
  },
  {
    term: "receiver",
    explanation:
      "The human system taking in the signal, shaped by memory, desire, attention, and training.",
  },
  {
    term: "constraint",
    explanation:
      "The boundary that exposes what a thing can and cannot be, do, sustain, or imitate.",
  },
  {
    term: "drift",
    explanation:
      "The slow movement away from origin, precision, obligation, or purpose without dramatic rupture.",
  },
  {
    term: "incentive",
    explanation:
      "The hidden gravity that explains why actors continue producing a pattern.",
  },
  {
    term: "refuge",
    explanation:
      "A protected return point when exposure, attack, confusion, or appetite overwhelms the field.",
  },
  {
    term: "transformation",
    explanation:
      "The movement from recognized truth into embodied structure, habit, restraint, and perception.",
  },
  {
    term: "structure",
    explanation:
      "The arrangement beneath visible behavior that makes outcomes likely before choices appear.",
  },
  {
    term: "output",
    explanation:
      "What a system repeatedly produces when its actors, incentives, and constraints are left intact.",
  },
  {
    term: "installation",
    explanation:
      "The process by which an idea enters a person or culture deeply enough to govern reflex.",
  },
  {
    term: "comfort",
    explanation:
      "The promise of relief that can become dependence when difficulty is removed without wisdom.",
  },
];

export const movement = [
  "inherited perception",
  "investigation",
  "diagnosis",
  "construction",
  "application",
  "examination",
];

export const fieldNotes: FieldNote[] = [
  {
    label: "Field note 001",
    title: "When recognition pretends to be understanding",
    excerpt:
      "A note on why familiar language can prevent a reader from seeing the structure underneath it.",
    date: "Draft archive",
  },
  {
    label: "Field note 002",
    title: "The cost of comfort as a default setting",
    excerpt:
      "How ease becomes an operating system when difficulty is treated as a design flaw.",
    date: "Mock post",
  },
  {
    label: "Field note 003",
    title: "Why a lens must be tested under pressure",
    excerpt:
      "A working observation on constraints, signal survival, and intellectual drift.",
    date: "Mock post",
  },
];

export const discussions: Discussion[] = [
  {
    title: "What makes a model fail under constraint?",
    prompt:
      "Readers compare explanations by what each model cannot absorb without distortion.",
    replies: 24,
    status: "Future discussion",
  },
  {
    title: "Can transformation be designed?",
    prompt:
      "A thread for mapping the conditions that move knowledge into lived structure.",
    replies: 18,
    status: "Future discussion",
  },
  {
    title: "Where does convenience become dependence?",
    prompt:
      "A case-building space around optimization, memory, appetite, and the human cost of frictionless life.",
    replies: 31,
    status: "Future discussion",
  },
];
