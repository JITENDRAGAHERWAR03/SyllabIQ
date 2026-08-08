import {
  Syllabus,
  Question,
  Quiz,
  QuizAttempt,
  LeaderboardEntry,
  SystemNotification,
  AuditLog,
  UserProfile,
  AILearningRoadmap
} from '../types';

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'user-admin',
    name: 'Dr. Evelyn Carter',
    email: 'admin@syllabiq.edu',
    role: 'admin',
    department: 'Computer Science & Engineering',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-15'
  },
  {
    id: 'user-teacher',
    name: 'Prof. Marcus Vance',
    email: 'marcus.vance@syllabiq.edu',
    role: 'teacher',
    department: 'Computer Science & Engineering',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-02-01'
  },
  {
    id: 'user-student',
    name: 'Alex Rivera',
    email: 'alex.rivera@student.syllabiq.edu',
    role: 'student',
    department: 'Computer Science & Engineering',
    classGroup: 'CS-4A',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-02-10'
  }
];

export const INITIAL_SYLLABI: Syllabus[] = [
  {
    id: 'syl-cs101',
    subjectCode: 'CS302',
    subjectName: 'Data Structures & Outcome-Based Algorithms',
    department: 'Computer Science & Engineering',
    semester: 'Semester IV',
    academicYear: '2026-2027',
    createdAt: '2026-03-01',
    updatedAt: '2026-03-05',
    courseOutcomes: [
      { id: 'CO1', code: 'CO1', description: 'Analyze asymptotic time & space complexity of algorithmic data structures.', subjectId: 'syl-cs101', targetAttainment: 80, currentAttainment: 85 },
      { id: 'CO2', code: 'CO2', description: 'Design dynamic linear arrays, stacks, queues, and priority heaps.', subjectId: 'syl-cs101', targetAttainment: 75, currentAttainment: 78 },
      { id: 'CO3', code: 'CO3', description: 'Implement non-linear tree traversals, AVL balancing, and B-Trees.', subjectId: 'syl-cs101', targetAttainment: 70, currentAttainment: 72 },
      { id: 'CO4', code: 'CO4', description: 'Formulate graph algorithms: Dijkstra, Bellman-Ford, and Kruskal MST.', subjectId: 'syl-cs101', targetAttainment: 75, currentAttainment: 68 },
      { id: 'CO5', code: 'CO5', description: 'Apply hashing techniques and collision resolution strategies.', subjectId: 'syl-cs101', targetAttainment: 85, currentAttainment: 88 },
      { id: 'CO6', code: 'CO6', description: 'Synthesize optimal Greedy and Dynamic Programming solutions.', subjectId: 'syl-cs101', targetAttainment: 70, currentAttainment: 64 }
    ],
    units: [
      {
        id: 'u1',
        unitNumber: 1,
        title: 'Asymptotic Analysis & Linear Structures',
        topics: [
          {
            id: 't1',
            title: 'Big-O, Big-Theta, Big-Omega Notation',
            coIds: ['CO1'],
            bloomLevel: 'Analyze',
            keywords: ['Big-O', 'Asymptotic', 'Recurrence', 'Master Theorem'],
            subtopics: [
              { id: 'st1', title: 'Time vs Space Trade-offs', bloomLevel: 'Understand', keywords: ['Space Complexity', 'Auxiliary Space'] },
              { id: 'st2', title: 'Master Theorem Recurrence Relations', bloomLevel: 'Apply', keywords: ['Divide & Conquer', 'Recurrence'] }
            ]
          },
          {
            id: 't2',
            title: 'Dynamic Arrays & Stack Applications',
            coIds: ['CO2'],
            bloomLevel: 'Apply',
            keywords: ['Stack', 'Infix to Postfix', 'Recursion', 'Amortized Analysis'],
            subtopics: [
              { id: 'st3', title: 'Expression Evaluation & Parsing', bloomLevel: 'Apply', keywords: ['Postfix', 'Operators'] }
            ]
          }
        ]
      },
      {
        id: 'u2',
        unitNumber: 2,
        title: 'Tree Data Structures & Balancing',
        topics: [
          {
            id: 't3',
            title: 'Binary Search Trees & AVL Rotations',
            coIds: ['CO3'],
            bloomLevel: 'Create',
            keywords: ['BST', 'AVL Tree', 'Balance Factor', 'Rotations'],
            subtopics: [
              { id: 'st4', title: 'Single & Double AVL Rotations', bloomLevel: 'Apply', keywords: ['LL Rotation', 'LR Rotation'] }
            ]
          }
        ]
      },
      {
        id: 'u3',
        unitNumber: 3,
        title: 'Graph Traversals & Shortest Paths',
        topics: [
          {
            id: 't4',
            title: 'Shortest Path Algorithms: Dijkstra & Bellman-Ford',
            coIds: ['CO4'],
            bloomLevel: 'Evaluate',
            keywords: ['Dijkstra', 'Greedy', 'Negative Cycles', 'Bellman-Ford'],
            subtopics: [
              { id: 'st5', title: 'Priority Queue Optimization in Dijkstra', bloomLevel: 'Analyze', keywords: ['Min-Heap', 'Adjacency List'] }
            ]
          }
        ]
      }
    ]
  }
];

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q1',
    subjectId: 'syl-cs101',
    unitId: 'u1',
    topicId: 't1',
    questionText: 'What is the worst-case time complexity of inserting an element into a max-heap with n elements?',
    type: 'mcq',
    difficulty: 'easy',
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Understand',
    marks: 2,
    options: [
      { id: 'opt1', text: 'O(1)', isCorrect: false },
      { id: 'opt2', text: 'O(log n)', isCorrect: true },
      { id: 'opt3', text: 'O(n)', isCorrect: false },
      { id: 'opt4', text: 'O(n log n)', isCorrect: false }
    ],
    correctAnswer: 'opt2',
    explanation: 'Inserting into a heap requires adding the element at the leaf and bubbling up through the height of the tree, which is O(log n).',
    hints: ['Think about the height of a balanced binary tree representation.'],
    tags: ['Heaps', 'Time Complexity', 'O-Notation'],
    timeEstimateSeconds: 45,
    status: 'approved',
    version: 1,
    createdAt: '2026-03-02',
    createdBy: 'Prof. Marcus Vance'
  },
  {
    id: 'q2',
    subjectId: 'syl-cs101',
    unitId: 'u3',
    topicId: 't4',
    questionText: 'Dijkstra’s algorithm fails to compute correct shortest paths when the graph contains negative edge weights.',
    type: 'true_false',
    difficulty: 'medium',
    coMapping: ['CO4'],
    bloomLevel: 'Analyze',
    marks: 2,
    options: [
      { id: 'opt_t', text: 'True', isCorrect: true },
      { id: 'opt_f', text: 'False', isCorrect: false }
    ],
    correctAnswer: 'opt_t',
    explanation: 'Dijkstra assumes that adding an edge never decreases path cost (greedy choice property). Negative edge weights violate this assumption.',
    hints: ['Consider how the visited set in Dijkstra prevents re-evaluating node distances.'],
    tags: ['Graphs', 'Shortest Path', 'Dijkstra'],
    timeEstimateSeconds: 60,
    status: 'approved',
    version: 1,
    createdAt: '2026-03-02',
    createdBy: 'Prof. Marcus Vance'
  },
  {
    id: 'q3',
    subjectId: 'syl-cs101',
    unitId: 'u2',
    topicId: 't3',
    questionText: 'Write a function in C++ or Python to detect whether a given Binary Tree is height-balanced (AVL condition).',
    type: 'coding',
    difficulty: 'hard',
    coMapping: ['CO3'],
    bloomLevel: 'Create',
    marks: 10,
    codingLanguage: 'python',
    codeSnippet: `def is_balanced(root):\n    # Return True if balanced, else False\n    pass`,
    correctAnswer: `def check_height(root):\n    if not root: return 0\n    lh = check_height(root.left)\n    if lh == -1: return -1\n    rh = check_height(root.right)\n    if rh == -1: return -1\n    if abs(lh - rh) > 1: return -1\n    return max(lh, rh) + 1\n\ndef is_balanced(root):\n    return check_height(root) != -1`,
    explanation: 'A binary tree is AVL balanced if the height difference between left and right subtrees of every node is at most 1.',
    hints: ['Return -1 bottom-up as soon as an imbalance is found to maintain O(N) complexity.'],
    tags: ['AVL Tree', 'Recursion', 'Coding'],
    timeEstimateSeconds: 300,
    status: 'approved',
    version: 1,
    createdAt: '2026-03-03',
    createdBy: 'Prof. Marcus Vance'
  },
  {
    id: 'q4',
    subjectId: 'syl-cs101',
    unitId: 'u1',
    topicId: 't2',
    questionText: 'Case Study: A router buffer handles incoming high-priority IP packets. If a overflow occurs, drop the lowest-priority packet in O(1) average time. Which data structure best satisfies this operational constraint?',
    type: 'case_study',
    difficulty: 'hard',
    coMapping: ['CO2', 'CO5'],
    bloomLevel: 'Evaluate',
    marks: 5,
    caseStudyContext: 'A core networking router receives bursts of 100,000 packets/sec. Packet drop policy requires instant eviction of minimum priority under memory pressure.',
    options: [
      { id: 'opt1', text: 'Min-Heap Priority Queue', isCorrect: true },
      { id: 'opt2', text: 'Unsorted Doubly Linked List', isCorrect: false },
      { id: 'opt3', text: 'Simple FIFO Ring Buffer', isCorrect: false },
      { id: 'opt4', text: 'Stack with LIFO policy', isCorrect: false }
    ],
    correctAnswer: 'opt1',
    explanation: 'Min-Heap allows accessing the minimum priority element in O(1) time and extracting it in O(log N) time, making it optimal.',
    hints: ['Focus on constant or logarithmic eviction time for the smallest element.'],
    tags: ['Case Study', 'Priority Queue', 'Real World Application'],
    timeEstimateSeconds: 120,
    status: 'approved',
    version: 1,
    createdAt: '2026-03-04',
    createdBy: 'Prof. Marcus Vance'
  }
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-midterm-ds',
    title: 'Data Structures Mid-Term OB-Assessment',
    description: 'Comprehensive outcome-based assessment covering Asymptotic Analysis, AVL Trees, and Shortest Paths.',
    subjectId: 'syl-cs101',
    subjectName: 'Data Structures & Outcome-Based Algorithms',
    questions: INITIAL_QUESTIONS,
    settings: {
      timeLimitMinutes: 20,
      shuffleQuestions: true,
      shuffleOptions: true,
      negativeMarking: true,
      negativeMarksPerWrong: 0.5,
      allowResume: true,
      showInstantExplanation: true,
      passingScorePercent: 60
    },
    status: 'published',
    totalMarks: 19,
    createdAt: '2026-03-05',
    publishedAt: '2026-03-05',
    createdBy: 'Prof. Marcus Vance',
    dueDate: '2026-08-30'
  }
];

export const INITIAL_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'attempt-1',
    quizId: 'quiz-midterm-ds',
    quizTitle: 'Data Structures Mid-Term OB-Assessment',
    subjectName: 'Data Structures & Outcome-Based Algorithms',
    userId: 'user-student',
    userName: 'Alex Rivera',
    startedAt: '2026-08-01T10:00:00Z',
    submittedAt: '2026-08-01T10:18:30Z',
    isCompleted: true,
    score: 14,
    totalMarks: 19,
    percentage: 73.6,
    timeSpentSeconds: 1110,
    responses: {
      q1: { questionId: 'q1', userAnswer: 'opt2', isCorrect: true, marksObtained: 2, timeSpentSeconds: 40, flagged: false },
      q2: { questionId: 'q2', userAnswer: 'opt_t', isCorrect: true, marksObtained: 2, timeSpentSeconds: 50, flagged: false },
      q3: { questionId: 'q3', userAnswer: 'def check_height(r): pass', isCorrect: false, marksObtained: 5, timeSpentSeconds: 700, flagged: true },
      q4: { questionId: 'q4', userAnswer: 'opt1', isCorrect: true, marksObtained: 5, timeSpentSeconds: 320, flagged: false }
    },
    aiFeedback: {
      scoreAnalysis: 'Solid foundational performance across basic complexity and shortest path graph algorithms. Coding recursion implementation showed minor logic gaps under time pressure.',
      weakTopics: ['AVL Tree Height Balancing Code', 'Recursive Tree Optimizations'],
      strongTopics: ['Asymptotic Time Complexity', 'Dijkstra Negative Weight Properties', 'Priority Queue Buffer Management'],
      conceptMastery: [
        { topicName: 'Asymptotic Analysis (CO1)', masteryPercent: 100, totalQuestions: 1, correctCount: 1 },
        { topicName: 'Stack & Heaps (CO2)', masteryPercent: 100, totalQuestions: 1, correctCount: 1 },
        { topicName: 'Tree Traversals & AVL (CO3)', masteryPercent: 50, totalQuestions: 1, correctCount: 0 },
        { topicName: 'Graph Algorithms (CO4)', masteryPercent: 100, totalQuestions: 1, correctCount: 1 }
      ],
      commonMistakes: [
        'Over-complicated base case return value in recursive tree depth checks.',
        'Slight delay when mapping heap operations to queue buffers.'
      ],
      learningSuggestions: [
        'Review bottom-up height computation patterns in binary trees.',
        'Practice 3 coding exercises on LeetCode / HackerRank tagged with AVL Tree Balance.'
      ],
      practiceRecommendation: 'Focus on 15-minute daily recursion drills and complete the 7-day personalized SyllabIQ roadmap.',
      motivationalFeedback: 'Outstanding work Alex! You are in the top 15% of your CSE cohort for algorithmic reasoning!',
      estimatedImprovementPercent: 18
    }
  }
];

export const INITIAL_ROADMAPS: AILearningRoadmap[] = [
  {
    id: 'roadmap-alex-7day',
    studentId: 'user-student',
    subjectName: 'Data Structures & Outcome-Based Algorithms',
    durationDays: 7,
    createdAt: '2026-08-02',
    weakTopics: ['AVL Tree Height Balancing Code', 'Bellman-Ford Negative Cycle Detection'],
    overallProgressPercent: 42,
    days: [
      {
        dayNumber: 1,
        title: 'Core Fundamentals of Binary Search Trees',
        topicsToReview: ['BST Insertion', 'Inorder Traversal', 'Tree Height'],
        revisionContent: 'Review BST properties: left < root < right. Practice calculating tree height recursively in O(N).',
        practiceTasks: ['Implement BST Insert', 'Solve 3 tree traversal exercises'],
        hasMiniQuiz: true,
        isCompleted: true
      },
      {
        dayNumber: 2,
        title: 'AVL Rotations & Balance Factor',
        topicsToReview: ['LL, RR, LR, RL Rotations', 'Balance Factor = Left Height - Right Height'],
        revisionContent: 'AVL trees strictly maintain balance factor in {-1, 0, 1}. Rotations fix node imbalances locally.',
        practiceTasks: ['Draw AVL tree after inserting 10, 20, 30, 40, 50', 'Implement LL rotation in code'],
        hasMiniQuiz: true,
        isCompleted: true
      },
      {
        dayNumber: 3,
        title: 'Recursive Imbalance Detection in O(N)',
        topicsToReview: ['Bottom-up depth check', 'Early termination on imbalance'],
        revisionContent: 'Return -1 immediately when subtree height diff > 1 to avoid quadratic time complexity.',
        practiceTasks: ['Write is_balanced(root) with single traversal', 'Review solution with AI Tutor'],
        hasMiniQuiz: true,
        isCompleted: true
      },
      {
        dayNumber: 4,
        title: 'Graph Representation & Edge Weights',
        topicsToReview: ['Adjacency List vs Matrix', 'Weighted Directed Graphs'],
        revisionContent: 'Adjacency lists use O(V+E) space, ideal for sparse networking topographies.',
        practiceTasks: ['Convert graph matrix to list', 'Trace Dijkstra on 6-node network'],
        hasMiniQuiz: false,
        isCompleted: false
      },
      {
        dayNumber: 5,
        title: 'Shortest Path & Negative Cycles (Bellman-Ford)',
        topicsToReview: ['Bellman-Ford relaxation', 'Negative cycle detection'],
        revisionContent: 'Relax all V-1 times. An 8th relaxation change signals a negative cycle.',
        practiceTasks: ['Solve Bellman-Ford step-by-step', 'Complete 5-question Mini Quiz'],
        hasMiniQuiz: true,
        isCompleted: false
      },
      {
        dayNumber: 6,
        title: 'Greedy Minimum Spanning Trees (Kruskal & Prim)',
        topicsToReview: ['Disjoint Set Union (DSU)', 'Path Compression'],
        revisionContent: 'Kruskal sorts edges and uses DSU to prevent cycles in O(E log E).',
        practiceTasks: ['Code DSU find with path compression'],
        hasMiniQuiz: true,
        isCompleted: false
      },
      {
        dayNumber: 7,
        title: 'Comprehensive Mastery Mock Assessment',
        topicsToReview: ['All Units 1-3', 'CO Attainment Check'],
        revisionContent: 'Final mock assessment measuring CO1 through CO6 attainment.',
        practiceTasks: ['Take 20-Question Full Mock Quiz', 'Generate PDF performance report'],
        hasMiniQuiz: true,
        isCompleted: false
      }
    ]
  }
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    studentId: 's-101',
    name: 'Sophia Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    department: 'CSE',
    classGroup: 'CS-4A',
    totalScore: 980,
    quizzesCompleted: 12,
    accuracyPercent: 96.5,
    streakDays: 14,
    badges: [
      { id: 'b1', title: 'Quiz Master', description: 'Scored 95%+ in 5 consecutive quizzes', icon: '🏆', earnedAt: '2026-07-20' },
      { id: 'b2', title: 'Perfect Score', description: 'Achieved 100% on a hard OB-assessment', icon: '⭐', earnedAt: '2026-07-25' },
      { id: 'b3', title: 'Top Performer', description: 'Rank #1 in CSE Department', icon: '👑', earnedAt: '2026-08-01' }
    ]
  },
  {
    rank: 2,
    studentId: 'user-student',
    name: 'Alex Rivera',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    department: 'CSE',
    classGroup: 'CS-4A',
    totalScore: 890,
    quizzesCompleted: 10,
    accuracyPercent: 88.2,
    streakDays: 9,
    badges: [
      { id: 'b4', title: 'Consistency Champion', description: 'Completed daily learning roadmap for 7 days', icon: '🔥', earnedAt: '2026-07-28' },
      { id: 'b5', title: 'Fast Solver', description: 'Finished 20 questions in under 10 minutes', icon: '⚡', earnedAt: '2026-08-02' }
    ]
  },
  {
    rank: 3,
    studentId: 's-103',
    name: 'Liam Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    department: 'CSE',
    classGroup: 'CS-4B',
    totalScore: 850,
    quizzesCompleted: 9,
    accuracyPercent: 85.0,
    streakDays: 5,
    badges: [
      { id: 'b6', title: 'Speed Demon', description: 'Average response time under 30s per question', icon: '🚀', earnedAt: '2026-07-15' }
    ]
  },
  {
    rank: 4,
    studentId: 's-104',
    name: 'Emma Watson',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    department: 'IT',
    classGroup: 'IT-3A',
    totalScore: 810,
    quizzesCompleted: 8,
    accuracyPercent: 83.5,
    streakDays: 6,
    badges: [
      { id: 'b7', title: 'Quiz Explorer', description: 'Took quizzes across 3 different subjects', icon: '🧩', earnedAt: '2026-07-10' }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'n1',
    title: 'New Quiz Published: Data Structures Mid-Term',
    message: 'Prof. Marcus Vance published Data Structures Mid-Term OB-Assessment due Aug 30.',
    type: 'quiz_published',
    read: false,
    createdAt: '2026-08-05T09:00:00Z',
    linkUrl: '/quiz/quiz-midterm-ds'
  },
  {
    id: 'n2',
    title: 'Daily Roadmap Reminder',
    message: 'Day 4 of your AI Learning Roadmap is ready! Focus: Graph Representation.',
    type: 'roadmap_reminder',
    read: false,
    createdAt: '2026-08-06T07:00:00Z',
    linkUrl: '/roadmap'
  },
  {
    id: 'n3',
    title: 'CO Attainment Alert',
    message: 'Your CO3 attainment increased to 82% following your recent quiz attempt.',
    type: 'performance_alert',
    read: true,
    createdAt: '2026-08-04T14:30:00Z'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-06 08:00:12',
    userId: 'user-teacher',
    userName: 'Prof. Marcus Vance',
    role: 'teacher',
    action: 'AI_QUIZ_GENERATE',
    details: 'Generated 5 contextual questions for CS302 Unit 1 using Gemini API',
    ipAddress: '192.168.1.45'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-05 16:42:01',
    userId: 'user-admin',
    userName: 'Dr. Evelyn Carter',
    role: 'admin',
    action: 'UPDATE_CO_MAPPING',
    details: 'Updated target CO attainment thresholds for CSE Department',
    ipAddress: '192.168.1.10'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-01 10:18:30',
    userId: 'user-student',
    userName: 'Alex Rivera',
    role: 'student',
    action: 'SUBMIT_QUIZ',
    details: 'Completed quiz-midterm-ds with score 14/19 (73.6%)',
    ipAddress: '192.168.1.88'
  }
];
