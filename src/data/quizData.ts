import {
  ActivityItem,
  FriendRival,
  LeaderboardEntry,
  NotificationItem,
  QuizCategory,
  QuizQuestion,
  UserProfile,
} from '../types/brainbattle';

export const EMBLEM_IMAGE_PATH = '/src/assets/images/brainbattle_emblem_1796062441903.jpg';
export const TROPHY_IMAGE_PATH = '/src/assets/images/arena_trophy_hologram_1796062442439.jpg';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Laiba',
  email: 'laiba.khan@university.edu',
  university: 'MIT Varsity Chapter',
  level: 18,
  title: 'Master',
  seasonRank: 4,
  totalXp: 14850,
  weeklyXp: 1850,
  weeklyGoal: 2500,
  streakDays: 6,
  duelsWon: 29,
  quizzesCompleted: 52,
  accuracyPct: 87,
  badges: [
    {
      id: 'quiz-master',
      name: 'Quiz Master',
      tier: 'Tier II',
      icon: 'military_tech',
      unlocked: true,
      description: 'Completed 50 tournament blitz rounds',
    },
    {
      id: 'clutch-streak',
      name: 'Clutch Streak',
      tier: '6-Day',
      icon: 'local_fire_department',
      unlocked: true,
      description: 'Maintained a 6-day consecutive arena streak',
    },
    {
      id: 'algo-ace',
      name: 'Algorithm Ace',
      tier: 'Gold',
      icon: 'terminal',
      unlocked: true,
      description: 'Reached 85%+ mastery in Computer Science',
    },
    {
      id: 'varsity-titan',
      name: 'Varsity Titan',
      tier: 'Locked',
      icon: 'workspace_premium',
      unlocked: false,
      description: 'Reach Top 3 in the National Collegiate Season',
    },
  ],
};

export const QUIZ_CATEGORIES: QuizCategory[] = [
  {
    id: 'computer-science',
    name: 'Computer Science',
    icon: 'terminal',
    quizCount: 48,
    mastery: 85,
    tone: 'primary',
    tagline: 'Architecture, OS, & Distributed Systems',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: 'square_foot',
    quizCount: 34,
    mastery: 62,
    tone: 'secondary',
    tagline: 'Linear Algebra, Calculus & Discrete Math',
  },
  {
    id: 'programming',
    name: 'Programming',
    icon: 'keyboard',
    quizCount: 52,
    mastery: 91,
    tone: 'primary-container',
    tagline: 'Type Systems, Concurrency & Paradigms',
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: 'offline_bolt',
    quizCount: 29,
    mastery: 45,
    tone: 'tertiary',
    tagline: 'Electromagnetism, Optics & Mechanics',
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    icon: 'account_tree',
    quizCount: 41,
    mastery: 78,
    tone: 'primary',
    tagline: 'Trees, Graphs, Heaps & Dynamic Queues',
  },
  {
    id: 'biology',
    name: 'Molecular Biology',
    icon: 'biotech',
    quizCount: 24,
    mastery: 54,
    tone: 'secondary',
    tagline: 'Genetics, Cellular Pathways & Enzymes',
  },
  {
    id: 'chemistry',
    name: 'Organic Chemistry',
    icon: 'science',
    quizCount: 22,
    mastery: 38,
    tone: 'tertiary',
    tagline: 'Reaction Mechanisms & Stereochemistry',
  },
  {
    id: 'economics',
    name: 'Macroeconomics',
    icon: 'monitoring',
    quizCount: 27,
    mastery: 68,
    tone: 'primary-container',
    tagline: 'Monetary Policy, Game Theory & Markets',
  },
  {
    id: 'law',
    name: 'Constitutional Law',
    icon: 'gavel',
    quizCount: 19,
    mastery: 41,
    tone: 'secondary',
    tagline: 'Precedent, Jurisprudence & Civil Rights',
  },
  {
    id: 'literature',
    name: 'World Literature',
    icon: 'menu_book',
    quizCount: 21,
    mastery: 59,
    tone: 'tertiary',
    tagline: 'Modernism, Classical Epics & Rhetoric',
  },
  {
    id: 'psychology',
    name: 'Cognitive Psych',
    icon: 'psychology',
    quizCount: 25,
    mastery: 72,
    tone: 'primary',
    tagline: 'Memory Encoding, Perception & Bias',
  },
  {
    id: 'astronomy',
    name: 'Astrophysics',
    icon: 'public',
    quizCount: 18,
    mastery: 64,
    tone: 'secondary',
    tagline: 'Exoplanets, Relativity & Cosmology',
  },
];

export const QUESTION_BANK: QuizQuestion[] = [
  // Computer Science
  {
    id: 'cs-1',
    categoryId: 'computer-science',
    subjectLabel: 'Comp Sci • Architecture',
    difficulty: 'Intermediate',
    prompt: 'What does CPU stand for in computer hardware architecture?',
    options: [
      'Central Processing Unit',
      'Computer Processing Utility',
      'Central Program Unit',
      'Control Processing Unit',
    ],
    correctIndex: 0,
    explanation:
      'The CPU is often called the brains of the computer, executing instructions and handling arithmetic and logic operations.',
    aiHint: 'Think about the central hardware unit responsible for processing instruction cycles.',
  },
  {
    id: 'cs-2',
    categoryId: 'computer-science',
    subjectLabel: 'Comp Sci • Memory',
    difficulty: 'Intermediate',
    prompt: 'Which CPU cache level typically has the lowest access latency and smallest capacity?',
    options: ['L3 Cache', 'L2 Cache', 'L1 Cache', 'Virtual Swap'],
    correctIndex: 2,
    explanation:
      'L1 cache sits closest to each processor core, delivering sub-nanosecond access speeds at a compact size (typically 32–64 KB).',
    aiHint: 'Level numbering starts closest to the execution core.',
  },
  {
    id: 'cs-3',
    categoryId: 'computer-science',
    subjectLabel: 'Comp Sci • Operating Systems',
    difficulty: 'Varsity',
    prompt: 'Which scheduling algorithm can cause starvation for long-running processes when short tasks continuously arrive?',
    options: [
      'Round Robin',
      'Shortest Job First (SJF)',
      'First-Come, First-Served',
      'Multilevel Feedback with Aging',
    ],
    correctIndex: 1,
    explanation:
      'Shortest Job First prioritizes quick tasks; without aging, a steady stream of short jobs indefinitely delays longer processes.',
    aiHint: 'Look for the greedy policy that always favors minimal burst time.',
  },
  {
    id: 'cs-4',
    categoryId: 'computer-science',
    subjectLabel: 'Comp Sci • Networking',
    difficulty: 'Intermediate',
    prompt: 'At which OSI model layer does a traditional IP router primarily forward packets?',
    options: [
      'Layer 2 — Data Link',
      'Layer 3 — Network',
      'Layer 4 — Transport',
      'Layer 5 — Session',
    ],
    correctIndex: 1,
    explanation:
      'Routers inspect logical IP addresses at Layer 3 (the Network layer) to determine optimal paths across interconnected networks.',
    aiHint: 'Frames belong to Layer 2, segments to Layer 4; IP packets sit right in between.',
  },
  {
    id: 'cs-5',
    categoryId: 'computer-science',
    subjectLabel: 'Comp Sci • Systems',
    difficulty: 'Varsity',
    prompt: 'What problem does a Translation Lookaside Buffer (TLB) directly accelerate?',
    options: [
      'Branch prediction',
      'Virtual-to-physical address translation',
      'Disk sector defragmentation',
      'Symmetric encryption handshakes',
    ],
    correctIndex: 1,
    explanation:
      'The TLB caches recent page-table mappings in fast hardware memory so virtual addresses resolve without extra RAM lookups.',
    aiHint: 'It acts as a high-speed associative cache for the memory management unit (MMU).',
  },

  // Data Structures (Daily Challenge Blitz)
  {
    id: 'ds-1',
    categoryId: 'data-structures',
    subjectLabel: 'Data Structures • Complexity',
    difficulty: 'Intermediate',
    prompt: 'What is the worst-case time complexity of searching for a key in a balanced Binary Search Tree (such as an AVL tree)?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 1,
    explanation:
      'Because a height-balanced BST maintains height proportional to log₂(n), each comparison halves the remaining search space.',
    aiHint: 'Every step down the balanced tree discards roughly half the nodes.',
  },
  {
    id: 'ds-2',
    categoryId: 'data-structures',
    subjectLabel: 'Data Structures • Graphs',
    difficulty: 'Intermediate',
    prompt: 'Which traversal algorithm uses a FIFO queue to explore a graph level by level from a source vertex?',
    options: [
      'Depth-First Search (DFS)',
      'Breadth-First Search (BFS)',
      'Topological Sort',
      'Tarjan Strongly Connected',
    ],
    correctIndex: 1,
    explanation:
      'Breadth-First Search enqueues neighbors in discovery order, guaranteeing shortest unweighted paths by hop count.',
    aiHint: 'Think "breadth" first—visiting all distance-1 nodes before distance-2 nodes.',
  },
  {
    id: 'ds-3',
    categoryId: 'data-structures',
    subjectLabel: 'Data Structures • Heaps',
    difficulty: 'Varsity',
    prompt: 'What is the asymptotic time complexity of building a binary heap in-place from an unsorted array of n elements (Floyd’s algorithm)?',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
    correctIndex: 0,
    explanation:
      'Bottom-up heapify performs few swaps near the leaves (where most nodes live), converging to linear O(n) total work.',
    aiHint: 'It is strictly faster than inserting n items one by one into an empty heap.',
  },
  {
    id: 'ds-4',
    categoryId: 'data-structures',
    subjectLabel: 'Data Structures • Hashing',
    difficulty: 'Intermediate',
    prompt: 'Which collision-resolution strategy stores colliding keys directly inside alternative empty slots of the hash array?',
    options: [
      'Separate Chaining',
      'Open Addressing',
      'Bloom Filtering',
      'Skip-List Indexing',
    ],
    correctIndex: 1,
    explanation:
      'Open addressing probes within the backing array itself (linear, quadratic, or double hashing) rather than allocating linked buckets.',
    aiHint: 'All elements remain inside the single contiguous table.',
  },
  {
    id: 'ds-5',
    categoryId: 'data-structures',
    subjectLabel: 'Data Structures • Queues',
    difficulty: 'Foundational',
    prompt: 'Which abstract data type allows O(1) insertion and deletion at both the front and the back?',
    options: ['Stack', 'Priority Queue', 'Deque', 'Singly Linked List'],
    correctIndex: 2,
    explanation:
      'A double-ended queue (Deque) supports constant-time push and pop operations from either end.',
    aiHint: 'Its name is a portmanteau of "double-ended queue".',
  },

  // Mathematics
  {
    id: 'math-1',
    categoryId: 'mathematics',
    subjectLabel: 'Math • Linear Algebra',
    difficulty: 'Intermediate',
    prompt: 'If a square matrix A has a determinant of 0, what must be true about A?',
    options: [
      'A is orthogonal',
      'A is singular (non-invertible)',
      'All eigenvalues of A are positive',
      'A equals the identity matrix',
    ],
    correctIndex: 1,
    explanation:
      'A zero determinant means the linear transformation collapses volume into a lower dimension, so no unique inverse exists.',
    aiHint: 'Think about the formula for the inverse matrix that divides by det(A).',
  },
  {
    id: 'math-2',
    categoryId: 'mathematics',
    subjectLabel: 'Math • Calculus',
    difficulty: 'Foundational',
    prompt: 'What is the derivative of f(x) = ln(x) for x > 0?',
    options: ['1 / x', 'e^x', 'x · ln(x)', '-1 / x²'],
    correctIndex: 0,
    explanation:
      'The natural logarithm is the inverse of e^x, and by the inverse function theorem its rate of change is exactly 1/x.',
    aiHint: 'Remember the integral of 1/x dx.',
  },
  {
    id: 'math-3',
    categoryId: 'mathematics',
    subjectLabel: 'Math • Discrete Math',
    difficulty: 'Varsity',
    prompt: 'In graph theory, every connected planar graph with V vertices, E edges, and F faces satisfies Euler’s formula:',
    options: [
      'V + E - F = 2',
      'V - E + F = 2',
      'V + F - E = 1',
      'V · F - E = 2',
    ],
    correctIndex: 1,
    explanation:
      'Euler’s characteristic for planar graphs states V − E + F = 2 (counting the outer unbounded region as one face).',
    aiHint: 'Test it on a triangle: 3 vertices, 3 edges, 2 faces (inside + outside).',
  },
  {
    id: 'math-4',
    categoryId: 'mathematics',
    subjectLabel: 'Math • Probability',
    difficulty: 'Intermediate',
    prompt: 'Two fair six-sided dice are rolled. What is the probability that their sum equals 7?',
    options: ['1 / 12', '1 / 6', '5 / 36', '7 / 36'],
    correctIndex: 1,
    explanation:
      'Out of 36 ordered outcomes, 6 pairs sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1), simplifying to 6/36 = 1/6.',
    aiHint: 'Count how many of the 36 outcomes yield 7 — every face of die 1 has exactly one matching face on die 2.',
  },

  // Programming
  {
    id: 'prog-1',
    categoryId: 'programming',
    subjectLabel: 'Programming • TypeScript',
    difficulty: 'Intermediate',
    prompt: 'In TypeScript, which keyword narrows a variable type safely inside a conditional block by checking object keys?',
    options: ['typeof', 'in', 'keyof', 'implements'],
    correctIndex: 1,
    explanation:
      'The `"prop" in obj` operator acts as a built-in type guard that discriminates union types based on property presence.',
    aiHint: 'It is a standard JavaScript operator used to test whether a property exists on an object.',
  },
  {
    id: 'prog-2',
    categoryId: 'programming',
    subjectLabel: 'Programming • Concurrency',
    difficulty: 'Varsity',
    prompt: 'In JavaScript’s event loop, which queue executes immediately after the current call stack clears and before the next macrotask?',
    options: [
      'Animation Frame Queue',
      'Microtask Queue (Promises)',
      'Timer Callback Queue',
      'I/O Polling Queue',
    ],
    correctIndex: 1,
    explanation:
      'Resolved Promise `.then()` callbacks and `queueMicrotask` entries drain completely before the event loop moves to timers or I/O.',
    aiHint: 'Promises settle faster than `setTimeout(..., 0)`.',
  },
  {
    id: 'prog-3',
    categoryId: 'programming',
    subjectLabel: 'Programming • Functional',
    difficulty: 'Intermediate',
    prompt: 'What does "referential transparency" mean for a function?',
    options: [
      'It only accepts primitive parameters',
      'A call can be replaced by its return value without changing program behavior',
      'It mutates arguments via reference pointers',
      'It automatically memoizes across threads',
    ],
    correctIndex: 1,
    explanation:
      'Pure functions with no side effects always yield the same output for identical inputs, enabling equational reasoning.',
    aiHint: 'Think of substituting an expression directly with the value it computes.',
  },
  {
    id: 'prog-4',
    categoryId: 'programming',
    subjectLabel: 'Programming • Git',
    difficulty: 'Foundational',
    prompt: 'Which Git command integrates commits from another branch by replaying your branch commits cleanly on top of the target tip?',
    options: ['git cherry-pick', 'git rebase', 'git reset --soft', 'git stash pop'],
    correctIndex: 1,
    explanation:
      '`git rebase` moves or combines a sequence of commits onto a new base commit, producing a linear history.',
    aiHint: 'Its name literally describes changing the base commit of a branch.',
  },

  // Physics
  {
    id: 'phys-1',
    categoryId: 'physics',
    subjectLabel: 'Physics • Electromagnetism',
    difficulty: 'Intermediate',
    prompt: 'Which law relates the induced electromotive force in a closed loop to the rate of change of magnetic flux?',
    options: [
      'Coulomb’s Law',
      'Faraday’s Law of Induction',
      'Ohm’s Law',
      'Ampère’s Circuital Law',
    ],
    correctIndex: 1,
    explanation:
      'Faraday’s Law (ε = −dΦ_B/dt) explains how changing magnetic fields generate electric currents in generators and transformers.',
    aiHint: 'Michael Faraday discovered electromagnetic induction in 1831.',
  },
  {
    id: 'phys-2',
    categoryId: 'physics',
    subjectLabel: 'Physics • Mechanics',
    difficulty: 'Foundational',
    prompt: 'An object moves in a circle at constant speed v. What is the direction of its net acceleration?',
    options: [
      'Tangent to the circle in the direction of motion',
      'Radially outward from the center',
      'Radially inward toward the center',
      'Zero because speed is constant',
    ],
    correctIndex: 2,
    explanation:
      'Even at constant speed, the velocity vector continuously turns inward, requiring centripetal acceleration v²/r toward the center.',
    aiHint: '"Centripetal" comes from Latin meaning "center-seeking".',
  },
  {
    id: 'phys-3',
    categoryId: 'physics',
    subjectLabel: 'Physics • Quantum',
    difficulty: 'Varsity',
    prompt: 'Which phenomenon proved that light delivers energy in discrete packets (photons) proportional to frequency?',
    options: [
      'Double-slit interference',
      'The Photoelectric Effect',
      'Rayleigh scattering',
      'Doppler redshift',
    ],
    correctIndex: 1,
    explanation:
      'Einstein explained that electrons are ejected from metal only when incident light exceeds a threshold frequency, regardless of intensity.',
    aiHint: 'This discovery earned Albert Einstein the 1921 Nobel Prize in Physics.',
  },

  // Biology, Chemistry, Economics, Law, Literature, Psychology, Astronomy
  {
    id: 'bio-1',
    categoryId: 'biology',
    subjectLabel: 'Biology • Genetics',
    difficulty: 'Intermediate',
    prompt: 'Which enzyme synthesizes a complementary RNA strand from a DNA template during transcription?',
    options: ['DNA Helicase', 'RNA Polymerase', 'DNA Ligase', 'Reverse Transcriptase'],
    correctIndex: 1,
    explanation:
      'RNA Polymerase unwinds the DNA duplex locally and catalyzes phosphodiester bonds to build mRNA in the 5′ to 3′ direction.',
    aiHint: 'Look for the enzyme named after the polymer it produces.',
  },
  {
    id: 'chem-1',
    categoryId: 'chemistry',
    subjectLabel: 'Chemistry • Bonding',
    difficulty: 'Intermediate',
    prompt: 'What molecular geometry does methane (CH₄) exhibit according to VSEPR theory?',
    options: ['Trigonal planar', 'Tetrahedral', 'Bent', 'Octahedral'],
    correctIndex: 1,
    explanation:
      'Four equivalent C–H bonding electron pairs repel maximally at 109.5°, forming a symmetric tetrahedron.',
    aiHint: 'Four identical bonds around a central carbon atom.',
  },
  {
    id: 'econ-1',
    categoryId: 'economics',
    subjectLabel: 'Economics • Game Theory',
    difficulty: 'Intermediate',
    prompt: 'In game theory, what defines a Nash Equilibrium?',
    options: [
      'A state maximizing total collective payout',
      'A state where no player can gain by unilaterally changing strategy',
      'A market with zero transaction costs',
      'A monopoly pricing equilibrium',
    ],
    correctIndex: 1,
    explanation:
      'At a Nash Equilibrium, every player’s chosen strategy is the best response given the strategies chosen by all others.',
    aiHint: 'No individual player has an incentive to deviate alone.',
  },
  {
    id: 'law-1',
    categoryId: 'law',
    subjectLabel: 'Law • Jurisprudence',
    difficulty: 'Intermediate',
    prompt: 'Which Latin doctrine requires courts to follow precedents established in prior judicial decisions?',
    options: ['Habeas corpus', 'Stare decisis', 'Mens rea', 'Ex post facto'],
    correctIndex: 1,
    explanation:
      'Stare decisis ("to stand by things decided") promotes predictability and consistency across common-law rulings.',
    aiHint: 'It translates roughly to "stand by what has been decided".',
  },
  {
    id: 'lit-1',
    categoryId: 'literature',
    subjectLabel: 'Literature • Rhetoric',
    difficulty: 'Foundational',
    prompt: 'Which classical persuasive appeal relies on the speaker’s credibility and moral character?',
    options: ['Pathos', 'Logos', 'Ethos', 'Kairos'],
    correctIndex: 2,
    explanation:
      'Aristotle’s Rhetoric distinguishes Ethos (credibility), Logos (logic/evidence), and Pathos (emotion).',
    aiHint: 'Share the same Greek root as "ethics".',
  },
  {
    id: 'psych-1',
    categoryId: 'psychology',
    subjectLabel: 'Psychology • Cognition',
    difficulty: 'Intermediate',
    prompt: 'What cognitive bias describes the tendency to rely heavily on the first piece of numerical information offered?',
    options: [
      'Confirmation bias',
      'Anchoring effect',
      'Dunning-Kruger effect',
      'Availability heuristic',
    ],
    correctIndex: 1,
    explanation:
      'During estimation or negotiation, initial reference points ("anchors") skew subsequent adjustments.',
    aiHint: 'Think of a ship dropping weight at the very beginning.',
  },
  {
    id: 'astro-1',
    categoryId: 'astronomy',
    subjectLabel: 'Astrophysics • Cosmology',
    difficulty: 'Intermediate',
    prompt: 'What boundary around a black hole marks the point where escape velocity exceeds the speed of light?',
    options: [
      'Roche limit',
      'Event horizon',
      'Kuiper belt',
      'Chandrasekhar limit',
    ],
    correctIndex: 1,
    explanation:
      'Defined by the Schwarzschild radius, the event horizon is the causal boundary beyond which neither matter nor light can return.',
    aiHint: 'No information from events inside this boundary can reach an outside observer.',
  },
];

export const ONLINE_FRIENDS: FriendRival[] = [
  {
    id: 'rival-alex',
    name: 'Alex M.',
    university: 'Stanford Varsity',
    level: 17,
    online: true,
    specialty: 'Algorithms',
    winRate: 78,
    avatarInitials: 'AM',
  },
  {
    id: 'rival-maya',
    name: 'Maya R.',
    university: 'Caltech Apex',
    level: 21,
    online: true,
    specialty: 'Physics Blitz',
    winRate: 84,
    avatarInitials: 'MR',
  },
  {
    id: 'rival-liam',
    name: 'Liam K.',
    university: 'Oxford Scholars',
    level: 16,
    online: true,
    specialty: 'Discrete Math',
    winRate: 74,
    avatarInitials: 'LK',
  },
  {
    id: 'rival-zara',
    name: 'Zara T.',
    university: 'ETH Zurich',
    level: 19,
    online: false,
    specialty: 'Systems Design',
    winRate: 81,
    avatarInitials: 'ZT',
  },
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, id: 'lb-1', name: 'Maya R.', university: 'Caltech Apex', level: 21, xp: 16420, streak: 19 },
  { rank: 2, id: 'lb-2', name: 'Kenji S.', university: 'Tokyo Tech', level: 20, xp: 15890, streak: 14 },
  { rank: 3, id: 'lb-3', name: 'Elena V.', university: 'Cambridge Union', level: 19, xp: 15210, streak: 11 },
  { rank: 4, id: 'lb-4', name: 'Laiba', university: 'MIT Varsity Chapter', level: 18, xp: 14850, streak: 6, isCurrentUser: true },
  { rank: 5, id: 'lb-5', name: 'Zara T.', university: 'ETH Zurich', level: 19, xp: 14390, streak: 9 },
  { rank: 6, id: 'lb-6', name: 'Alex M.', university: 'Stanford Varsity', level: 17, xp: 13920, streak: 7 },
  { rank: 7, id: 'lb-7', name: 'Liam K.', university: 'Oxford Scholars', level: 16, xp: 13280, streak: 5 },
  { rank: 8, id: 'lb-8', name: 'Priya N.', university: 'IIT Bombay', level: 16, xp: 12740, streak: 8 },
];

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Defeated Alex M.',
    subtitle: 'Algorithms 1v1 Varsity Ladder',
    reward: '+120 XP',
    timestamp: '2h ago',
    icon: 'trophy',
    tone: 'primary',
  },
  {
    id: 'act-2',
    title: 'Earned “Quiz Master” Badge',
    subtitle: 'Completed 50 tournament blitz rounds',
    reward: 'Tier II',
    timestamp: 'Yesterday',
    icon: 'military_tech',
    tone: 'tertiary',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Alex M. wants a Rematch',
    body: 'Algorithms 1v1 Varsity Ladder · Ready in lobby',
    time: '12m ago',
    unread: true,
    icon: 'sports_esports',
    tone: 'primary',
  },
  {
    id: 'notif-2',
    title: 'Daily Blitz Multiplier Active',
    body: 'Earn +250 XP & Varsity Token in Data Structures Blitz',
    time: '1h ago',
    unread: true,
    icon: 'bolt',
    tone: 'tertiary',
  },
  {
    id: 'notif-3',
    title: 'Season Rank #4 Reached',
    body: 'You are 360 XP behind Elena V. for Top 3',
    time: '5h ago',
    unread: false,
    icon: 'trending_up',
    tone: 'secondary',
  },
];

export function buildQuizQuestions(categoryId: string, count = 5): QuizQuestion[] {
  const exact = QUESTION_BANK.filter((q) => q.categoryId === categoryId);
  const rest = QUESTION_BANK.filter((q) => q.categoryId !== categoryId);

  // Shuffle helper (non-mutating)
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const combined = [...shuffle(exact), ...shuffle(rest)];
  return combined.slice(0, Math.min(count, combined.length));
}
