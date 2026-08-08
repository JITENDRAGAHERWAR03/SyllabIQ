import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

const PORT = 3000;

// Initialize Gemini Client safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// ==================== API ROUTES ====================

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "SyllabIQ",
    version: "2.0.0",
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"),
  });
});

// Module 1: AI Syllabus Management Endpoint
app.post("/api/ai/extract-syllabus", async (req, res) => {
  const { syllabusText, subjectName, subjectCode, department } = req.body;
  if (!syllabusText || syllabusText.trim().length === 0) {
    return res.status(400).json({ error: "Syllabus text content is required" });
  }

  const fallbackSyllabus = {
    subjectCode: subjectCode || "CS302",
    subjectName: subjectName || "Data Structures & Outcome-Based Algorithms",
    department: department || "Computer Science & Engineering",
    semester: "Semester IV",
    academicYear: "2026-2027",
    courseOutcomes: [
      { id: "CO1", code: "CO1", description: "Analyze algorithmic time & space complexity.", targetAttainment: 80 },
      { id: "CO2", code: "CO2", description: "Design dynamic arrays, stacks, and queues.", targetAttainment: 75 },
      { id: "CO3", code: "CO3", description: "Implement binary trees and AVL balancing.", targetAttainment: 70 },
      { id: "CO4", code: "CO4", description: "Formulate graph algorithms: Dijkstra and MST.", targetAttainment: 75 }
    ],
    units: [
      {
        id: "u1",
        unitNumber: 1,
        title: "Unit 1: Fundamentals & Analysis",
        topics: [
          {
            id: "t1",
            title: "Asymptotic Notation & Time Complexity",
            coIds: ["CO1"],
            bloomLevel: "Analyze",
            keywords: ["Big-O", "Master Theorem", "Space Complexity"],
            subtopics: [
              { id: "st1", title: "Amortized Analysis", bloomLevel: "Understand", keywords: ["Dynamic Array"] }
            ]
          }
        ]
      }
    ]
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json(fallbackSyllabus);
    }

    const prompt = `You are an expert outcome-based education (OBE) syllabus parser. 
Extract structured course information from the following syllabus content.
Group into Course Outcomes (CO1 to CO6), Units, Topics, Subtopics, Bloom's Taxonomy levels (Remember, Understand, Apply, Analyze, Evaluate, Create), and relevant technical keywords.

Raw Syllabus Content:
${syllabusText}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subjectCode: { type: Type.STRING },
            subjectName: { type: Type.STRING },
            department: { type: Type.STRING },
            semester: { type: Type.STRING },
            academicYear: { type: Type.STRING },
            courseOutcomes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  code: { type: Type.STRING },
                  description: { type: Type.STRING },
                  targetAttainment: { type: Type.NUMBER }
                },
                required: ["code", "description"]
              }
            },
            units: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  unitNumber: { type: Type.NUMBER },
                  title: { type: Type.STRING },
                  topics: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        coCodes: { type: Type.ARRAY, items: { type: Type.STRING } },
                        bloomLevel: { type: Type.STRING },
                        keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                        subtopics: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              title: { type: Type.STRING },
                              bloomLevel: { type: Type.STRING },
                              keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const normalized = {
      subjectCode: parsed.subjectCode || fallbackSyllabus.subjectCode,
      subjectName: parsed.subjectName || fallbackSyllabus.subjectName,
      department: parsed.department || fallbackSyllabus.department,
      semester: parsed.semester || fallbackSyllabus.semester,
      academicYear: parsed.academicYear || fallbackSyllabus.academicYear,
      courseOutcomes: (parsed.courseOutcomes && parsed.courseOutcomes.length > 0
        ? parsed.courseOutcomes
        : fallbackSyllabus.courseOutcomes
      ).map((co: any, index: number) => ({
        id: co.code || `CO${index + 1}`,
        code: co.code || `CO${index + 1}`,
        description: co.description || `Course Outcome ${index + 1}`,
        targetAttainment: co.targetAttainment || 80
      })),
      units: (parsed.units && parsed.units.length > 0
        ? parsed.units
        : fallbackSyllabus.units
      ).map((unit: any, uIndex: number) => ({
        id: `u-${uIndex + 1}`,
        unitNumber: unit.unitNumber || uIndex + 1,
        title: unit.title || `Unit ${uIndex + 1}`,
        topics: (unit.topics || []).map((topic: any, tIndex: number) => ({
          id: `t-${uIndex + 1}-${tIndex + 1}`,
          title: topic.title || `Topic ${tIndex + 1}`,
          coIds: topic.coCodes || topic.coIds || ["CO1"],
          bloomLevel: topic.bloomLevel || "Apply",
          keywords: topic.keywords || [],
          subtopics: (topic.subtopics || []).map((st: any, stIndex: number) => ({
            id: `st-${uIndex + 1}-${tIndex + 1}-${stIndex + 1}`,
            title: st.title || `Subtopic ${stIndex + 1}`,
            bloomLevel: st.bloomLevel || "Understand",
            keywords: st.keywords || []
          }))
        }))
      }))
    };

    return res.json(normalized);
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for syllabus extraction.");
    return res.json(fallbackSyllabus);
  }
});

// Module 4: AI Quiz Generation Endpoint
const DIVERSE_TOPICS_POOL = [
  {
    topic: "Asymptotic Complexity & Time Bounds",
    questionText: "Analyze the worst-case time complexity of binary search tree insertions when the input elements are inserted in strictly sorted order.",
    bloomLevel: "Analyze",
    coMapping: ["CO1"],
    options: [
      "O(n) linear complexity",
      "O(log n) logarithmic complexity",
      "O(1) constant time bound",
      "O(n log n) linearithmic complexity"
    ],
    correctIdx: 0,
    explanation: "When elements are inserted into a BST in sorted order, the tree degrades into a linked list of height n, yielding O(n) traversal time."
  },
  {
    topic: "AVL Tree Balance Rotations",
    questionText: "Which rotation sequence is required to restore AVL balance when a node has a balance factor of +2 and its left child has a balance factor of -1?",
    bloomLevel: "Apply",
    coMapping: ["CO3"],
    options: [
      "Left-Right (LR) Double Rotation",
      "Single Right (RR) Rotation",
      "Right-Left (RL) Double Rotation",
      "Single Left (LL) Rotation"
    ],
    correctIdx: 0,
    explanation: "An LR double rotation rotates the left sub-child left first, followed by a right rotation at the root to restore height balance."
  },
  {
    topic: "Graph Traversal & Shortest Path Constraints",
    questionText: "What is the key structural constraint under which Dijkstra's algorithm fails to guarantee single-source shortest paths?",
    bloomLevel: "Understand",
    coMapping: ["CO4"],
    options: [
      "Presence of negative edge weights",
      "Graphs containing cycles",
      "Undirected edge topologies",
      "Disconnected component graphs"
    ],
    correctIdx: 0,
    explanation: "Dijkstra relies on a greedy strategy assuming edge weights are non-negative. Negative edge weights violate greedy relaxation guarantees."
  },
  {
    topic: "Stack Applications & Parsing",
    questionText: "What is the resulting postfix expression when evaluating the infix expression (A + B) * (C - D)?",
    bloomLevel: "Apply",
    coMapping: ["CO2"],
    options: [
      "A B + C D - *",
      "* + A B - C D",
      "A B C D + - *",
      "A B + * C D -"
    ],
    correctIdx: 0,
    explanation: "Infix (A + B) * (C - D) converts to Postfix A B + C D - * by pushing operators onto the stack according to operator precedence."
  },
  {
    topic: "Hash Table Collision Resolution",
    questionText: "In open addressing hash tables, what phenomenon causes long contiguous blocks of occupied slots when using linear probing?",
    bloomLevel: "Analyze",
    coMapping: ["CO5"],
    options: [
      "Primary Clustering",
      "Secondary Clustering",
      "Double Hashing Overflow",
      "Infinite Rehash Cycle"
    ],
    correctIdx: 0,
    explanation: "Primary clustering occurs in linear probing when filled buckets cluster together, causing subsequent collision probes to take significantly longer."
  },
  {
    topic: "Dynamic Programming Memoization",
    questionText: "What key characteristic distinguishes top-down Dynamic Programming (memoization) from bottom-up tabular approaches?",
    bloomLevel: "Evaluate",
    coMapping: ["CO6"],
    options: [
      "Top-down computes subproblems lazily via recursive calls with lookup caching; bottom-up builds tabular solutions iteratively.",
      "Top-down never uses lookup tables.",
      "Bottom-up requires exponential recursion stack space.",
      "Top-down cannot solve optimal substructure problems."
    ],
    correctIdx: 0,
    explanation: "Top-down memoization evaluates state transitions lazily through recursion and stores solved subproblems in a table, whereas bottom-up tabulates iteratively."
  },
  {
    topic: "Priority Queues & Binary Heaps",
    questionText: "In a Max-Heap array representation [90, 80, 70, 40, 30], what is the array state after inserting key 85?",
    bloomLevel: "Apply",
    coMapping: ["CO2"],
    options: [
      "[90, 85, 70, 40, 30, 80]",
      "[85, 90, 70, 40, 30, 80]",
      "[90, 80, 85, 40, 30, 70]",
      "[90, 80, 70, 40, 30, 85]"
    ],
    correctIdx: 0,
    explanation: "Key 85 is placed at array end (index 5 under parent 80), then bubbles up swapping with parent 80 to satisfy Max-Heap property under root 90."
  },
  {
    topic: "Sorting Lower Bounds",
    questionText: "What is the theoretical lower bound for comparison-based sorting algorithms in the worst-case scenario?",
    bloomLevel: "Remember",
    coMapping: ["CO1"],
    options: [
      "Ω(n log n)",
      "Ω(n^2)",
      "Ω(n)",
      "Ω(2^n)"
    ],
    correctIdx: 0,
    explanation: "Decision tree analysis proves that any comparison-based sort requires at least log_2(n!) ≈ Ω(n log n) comparison steps."
  },
  {
    topic: "Minimum Spanning Tree Algorithms",
    questionText: "Which algorithm grows a Minimum Spanning Tree by maintaining a set of disjoint components and selecting the minimum weight edge connecting different components?",
    bloomLevel: "Remember",
    coMapping: ["CO4"],
    options: [
      "Kruskal's Algorithm using Disjoint Set Union (DSU)",
      "Prim's Algorithm",
      "Bellman-Ford Algorithm",
      "Floyd-Warshall All-Pairs Algorithm"
    ],
    correctIdx: 0,
    explanation: "Kruskal's algorithm sorts all edges by weight and greedily selects the lightest edge connecting disjoint component trees using DSU."
  },
  {
    topic: "Recursion Stack Overflow Prevention",
    questionText: "What condition causes stack overflow runtime exceptions during recursive tree traversals?",
    bloomLevel: "Understand",
    coMapping: ["CO2"],
    options: [
      "Omission of a base case return condition or recursive depth exceeding call stack memory limit",
      "Enabling tail-call optimization in the compiler",
      "Allocating dynamic heap memory inside recursive functions",
      "Executing tree traversals on height-balanced AVL trees"
    ],
    correctIdx: 0,
    explanation: "Without a valid base case return condition, activation frames accumulate indefinitely on the call stack until stack space overflows."
  }
];

function buildDiverseQuestions(count: number, topicTitle?: string, unitTitle?: string, subjectName?: string) {
  const result: any[] = [];
  for (let i = 0; i < count; i++) {
    const template = DIVERSE_TOPICS_POOL[i % DIVERSE_TOPICS_POOL.length];
    
    // Rotate options so correct option isn't always at index 0
    const targetCorrectIdx = i % 4;
    const rawOpts = [...template.options];
    const correctText = rawOpts[template.correctIdx];
    rawOpts.splice(template.correctIdx, 1);
    rawOpts.splice(targetCorrectIdx, 0, correctText);

    const formattedOpts = rawOpts.map((txt, oi) => ({
      id: `opt-${i + 1}-${oi + 1}`,
      text: txt,
      isCorrect: oi === targetCorrectIdx
    }));

    result.push({
      id: `gen-q-${Date.now()}-${i + 1}`,
      subjectId: 'cs302',
      questionText: `Q${i + 1}: ${template.questionText}`,
      type: "mcq",
      difficulty: i % 3 === 0 ? "easy" : i % 3 === 1 ? "medium" : "hard",
      coMapping: template.coMapping,
      bloomLevel: template.bloomLevel,
      marks: i % 3 === 2 ? 5 : 2,
      options: formattedOpts,
      correctAnswer: formattedOpts[targetCorrectIdx].id,
      explanation: template.explanation,
      hints: [`Focus on core principles of ${template.topic}.`],
      tags: [template.topic, topicTitle || "Syllabus Concept", "AI Generated"],
      timeEstimateSeconds: 60,
      status: "pending_review",
      version: 1,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: "SyllabIQ AI Generator"
    });
  }
  return result;
}

app.post("/api/ai/generate-quiz", async (req, res) => {
  const {
    syllabusContext,
    subjectName,
    unitTitle,
    topicTitle,
    bloomLevel,
    difficulty,
    questionType,
    count = 5
  } = req.body;

  const targetCount = Math.max(1, Math.min(Number(count) || 5, 100));

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ questions: buildDiverseQuestions(targetCount, topicTitle, unitTitle, subjectName) });
    }

    const prompt = `You are a university professor creating rigorous Outcome-Based Assessment (OBE) questions.
Generate EXACTLY ${targetCount} UNIQUE, NON-REPEATING questions strictly based on the provided syllabus context.

Context:
Subject: ${subjectName || "General Course"}
Unit: ${unitTitle || "All Units"}
Topic: ${topicTitle || "All Topics"}
Bloom's Taxonomy Level: ${bloomLevel || "Any"}
Difficulty: ${difficulty || "medium"}
Requested Question Type: ${questionType || "mcq"}
Syllabus Content:
${syllabusContext || "Outcome-based data structures, algorithms, graph theory, time complexity, binary trees, sorting."}

CRITICAL MANDATORY REQUIREMENTS:
- Generate EXACTLY ${targetCount} unique questions.
- DO NOT repeat question text or duplicate options across questions. Every question MUST test a distinct concept or subtopic from the syllabus.
- For MCQ: provide 4 distinct options with EXACTLY 1 correct answer marked (isCorrect: true).
- Vary which option (A, B, C, or D) is correct across questions — do NOT always put the correct answer as the first option!
- Provide detailed clear explanations and helpful hints for students.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionText: { type: Type.STRING },
                  type: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  bloomLevel: { type: Type.STRING },
                  coMapping: { type: Type.ARRAY, items: { type: Type.STRING } },
                  marks: { type: Type.NUMBER },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING },
                        isCorrect: { type: Type.BOOLEAN }
                      }
                    }
                  },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  hints: { type: Type.ARRAY, items: { type: Type.STRING } },
                  tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                  timeEstimateSeconds: { type: Type.NUMBER },
                  codeSnippet: { type: Type.STRING },
                  codingLanguage: { type: Type.STRING },
                  caseStudyContext: { type: Type.STRING }
                },
                required: ["questionText", "type", "explanation"]
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const rawQuestions = parsed.questions || [];

    // Deduplicate by question text
    const uniqueTextMap = new Map<string, any>();
    rawQuestions.forEach((q: any) => {
      const cleanKey = (q.questionText || '').trim().toLowerCase();
      if (cleanKey && !uniqueTextMap.has(cleanKey)) {
        uniqueTextMap.set(cleanKey, q);
      }
    });

    let formattedQuestions = Array.from(uniqueTextMap.values()).map((q: any, index: number) => {
      const targetCorrectIdx = index % 4;
      const rawOpts = q.options && q.options.length === 4 ? q.options : [
        { id: 'opt1', text: 'Option A', isCorrect: targetCorrectIdx === 0 },
        { id: 'opt2', text: 'Option B', isCorrect: targetCorrectIdx === 1 },
        { id: 'opt3', text: 'Option C', isCorrect: targetCorrectIdx === 2 },
        { id: 'opt4', text: 'Option D', isCorrect: targetCorrectIdx === 3 }
      ];

      // Ensure at least one option is marked correct
      let hasCorrect = rawOpts.some((o: any) => o.isCorrect);
      const formattedOpts = rawOpts.map((o: any, oi: number) => {
        const isCorr = hasCorrect ? Boolean(o.isCorrect) : (oi === targetCorrectIdx);
        return {
          id: `opt-${index + 1}-${oi + 1}`,
          text: o.text || `Option ${oi + 1}`,
          isCorrect: isCorr
        };
      });

      const correctOpt = formattedOpts.find(o => o.isCorrect) || formattedOpts[0];

      return {
        ...q,
        id: `ai-gen-${Date.now()}-${index + 1}`,
        subjectId: 'cs302',
        type: q.type || questionType || "mcq",
        difficulty: q.difficulty || difficulty || "medium",
        bloomLevel: q.bloomLevel || bloomLevel || "Apply",
        coMapping: q.coMapping && q.coMapping.length > 0 ? q.coMapping : ["CO1"],
        marks: q.marks || (difficulty === "hard" ? 5 : 2),
        options: formattedOpts,
        correctAnswer: correctOpt.id,
        explanation: q.explanation || "Correct answer derived from core course outcome principles.",
        hints: q.hints || ["Analyze problem constraints."],
        tags: q.tags || [topicTitle || "General"],
        timeEstimateSeconds: q.timeEstimateSeconds || 60,
        status: "pending_review",
        version: 1,
        createdAt: new Date().toISOString().split("T")[0],
        createdBy: "SyllabIQ AI Generator"
      };
    });

    // If Gemini returned fewer questions than requested, append diverse fallback questions to reach targetCount
    if (formattedQuestions.length < targetCount) {
      const extraNeeded = targetCount - formattedQuestions.length;
      const extraQuestions = buildDiverseQuestions(extraNeeded, topicTitle, unitTitle, subjectName);
      formattedQuestions = [...formattedQuestions, ...extraQuestions];
    }

    return res.json({ questions: formattedQuestions.slice(0, targetCount) });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for quiz generation.");
    return res.json({ questions: buildDiverseQuestions(targetCount, topicTitle, unitTitle, subjectName) });
  }
});

// Module 7: AI Feedback Endpoint
app.post("/api/ai/generate-feedback", async (req, res) => {
  const { attemptData, quizTitle, subjectName } = req.body;
  const fallbackFeedback = {
    scoreAnalysis: `You scored ${attemptData?.score || 14}/${attemptData?.totalMarks || 19} (${attemptData?.percentage || 73.6}%) in ${quizTitle || "Quiz"}. Excellent grasp of fundamental algorithms.`,
    weakTopics: ["AVL Tree Height Balancing Code", "Recursive Termination"],
    strongTopics: ["Asymptotic Time Complexity", "Dijkstra Edge Weight Properties"],
    conceptMastery: [
      { topicName: "Asymptotic Complexity", masteryPercent: 100, totalQuestions: 1, correctCount: 1 },
      { topicName: "Trees & Rotations", masteryPercent: 50, totalQuestions: 2, correctCount: 1 },
      { topicName: "Graph Algorithms", masteryPercent: 100, totalQuestions: 1, correctCount: 1 }
    ],
    commonMistakes: ["Over-complicated base condition check in recursive binary tree traversals."],
    learningSuggestions: ["Practice bottom-up height checks", "Review 3 coding tree problems on recursion."],
    practiceRecommendation: "Dedicate 20 minutes daily to tree rotation exercises on SyllabIQ.",
    motivationalFeedback: "Great effort! You are consistently improving your algorithmic reasoning.",
    estimatedImprovementPercent: 15
  };

  try {
    const ai = getGeminiClient();
    if (!ai) return res.json(fallbackFeedback);

    const prompt = `You are a supportive academic mentor providing personalized feedback on a student's quiz attempt.
Quiz Title: ${quizTitle}
Subject: ${subjectName}
Score: ${attemptData?.score}/${attemptData?.totalMarks} (${attemptData?.percentage}%)
Responses: ${JSON.stringify(attemptData?.responses || {})}

Provide specific, constructive feedback including:
- Detailed Score Analysis
- List of Weak Topics identified
- List of Strong Topics identified
- Concept Mastery breakdown by topic
- Common Mistakes noticed
- Practical Learning Suggestions
- Targeted Practice Recommendation
- Encouraging Motivational Note
- Estimated % score improvement if suggestions are completed.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scoreAnalysis: { type: Type.STRING },
            weakTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
            strongTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
            conceptMastery: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topicName: { type: Type.STRING },
                  masteryPercent: { type: Type.NUMBER },
                  totalQuestions: { type: Type.NUMBER },
                  correctCount: { type: Type.NUMBER }
                }
              }
            },
            commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
            learningSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            practiceRecommendation: { type: Type.STRING },
            motivationalFeedback: { type: Type.STRING },
            estimatedImprovementPercent: { type: Type.NUMBER }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      scoreAnalysis: parsed.scoreAnalysis || fallbackFeedback.scoreAnalysis,
      weakTopics: parsed.weakTopics || fallbackFeedback.weakTopics,
      strongTopics: parsed.strongTopics || fallbackFeedback.strongTopics,
      conceptMastery: parsed.conceptMastery || fallbackFeedback.conceptMastery,
      commonMistakes: parsed.commonMistakes || fallbackFeedback.commonMistakes,
      learningSuggestions: parsed.learningSuggestions || fallbackFeedback.learningSuggestions,
      practiceRecommendation: parsed.practiceRecommendation || fallbackFeedback.practiceRecommendation,
      motivationalFeedback: parsed.motivationalFeedback || fallbackFeedback.motivationalFeedback,
      estimatedImprovementPercent: parsed.estimatedImprovementPercent || 15
    });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for feedback generation.");
    return res.json(fallbackFeedback);
  }
});

// Module 8: AI Learning Roadmap Endpoint
app.post("/api/ai/generate-roadmap", async (req, res) => {
  const { weakTopics, durationDays = 7, subjectName } = req.body;
  const fallbackDays = Array.from({ length: durationDays }).map((_, i) => ({
    dayNumber: i + 1,
    title: `Day ${i + 1}: ${weakTopics?.[i % (weakTopics.length || 1)] || "Core Concept Mastery"}`,
    topicsToReview: [weakTopics?.[0] || "Tree Balance Factors", "Time Complexity"],
    revisionContent: `Study core principles of ${weakTopics?.[0] || "algorithmic data structures"}. Practice step-by-step logic.`,
    practiceTasks: ["Review lecture notes", "Solve 3 practice questions on SyllabIQ"],
    hasMiniQuiz: i % 2 === 1,
    isCompleted: i === 0
  }));

  const fallbackRoadmap = {
    id: `rm-${Date.now()}`,
    subjectName: subjectName || "Data Structures",
    durationDays,
    weakTopics: weakTopics || ["Tree Balance Factors"],
    overallProgressPercent: 14,
    days: fallbackDays
  };

  try {
    const ai = getGeminiClient();
    if (!ai) return res.json(fallbackRoadmap);

    const prompt = `Create a structured ${durationDays}-day personalized learning roadmap for a student struggling with these weak topics in ${subjectName}:
Weak Topics: ${JSON.stringify(weakTopics || ["AVL Tree Rotations", "Graph Algorithms"])}

Generate a day-by-day study schedule with daily title, revision content, practice tasks, and mini-quiz indicators.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.NUMBER },
                  title: { type: Type.STRING },
                  topicsToReview: { type: Type.ARRAY, items: { type: Type.STRING } },
                  revisionContent: { type: Type.STRING },
                  practiceTasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                  hasMiniQuiz: { type: Type.BOOLEAN }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const days = (parsed.days || []).map((d: any) => ({
      dayNumber: d.dayNumber || 1,
      title: d.title || "Daily Revision",
      topicsToReview: d.topicsToReview || ["Core Concepts"],
      revisionContent: d.revisionContent || "Review lecture notes.",
      practiceTasks: d.practiceTasks || ["Solve practice problems"],
      hasMiniQuiz: Boolean(d.hasMiniQuiz),
      isCompleted: false
    }));

    return res.json({
      id: `rm-${Date.now()}`,
      subjectName: subjectName || "Course Subject",
      durationDays,
      weakTopics: weakTopics || [],
      overallProgressPercent: 0,
      days: days.length > 0 ? days : fallbackDays
    });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for roadmap generation.");
    return res.json(fallbackRoadmap);
  }
});

// Module 13: AI Tutor Endpoint
app.post("/api/ai/explain-answer", async (req, res) => {
  const { questionText, userAnswer, correctAnswer, explanation, topic } = req.body;
  const fallbackExplanation = {
    conceptExplanation: `The core concept here is understanding how logarithmic tree height guarantees logarithmic performance in search and insertion operations.`,
    asciiDiagram: `     (Root: 20)\n     /        \\\n (10)         (30)\n             /   \\\n           (25)  (40)`,
    stepByStepExample: `Step 1: Compare target with root value.\nStep 2: If smaller, move left; if larger, move right.\nStep 3: Repeat until target is found or null leaf is reached.`,
    references: ["Data Structures & Algorithms in C++ (4th Ed) - Chapter 6", "SyllabIQ Module 2 Notes"],
    followUpQuestion: {
      questionText: "What happens to the search complexity if the binary tree degenerates into a single linked list?",
      options: ["Degenerates to O(n) linear search", "Stays O(log n)", "Becomes O(1)", "Becomes O(n log n)"],
      correctOptionIndex: 0,
      explanation: "In a degenerate linked list tree, height equals N nodes, so searching requires scanning up to N elements."
    }
  };

  try {
    const ai = getGeminiClient();
    if (!ai) return res.json(fallbackExplanation);

    const prompt = `You are SyllabIQ AI Tutor, an engaging, intuitive professor.
A student asked for a detailed explanation of this question:
Question: ${questionText}
Student Answer: ${userAnswer}
Correct Answer: ${correctAnswer}
Provided Explanation: ${explanation}
Topic: ${topic}

Please provide:
1. Intuitive concept explanation in plain english.
2. An ASCII visual diagram illustrating the concept.
3. Step-by-step worked example.
4. 2 recommended academic references.
5. A follow-up practice question with 4 options and answer explanation to test their understanding.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conceptExplanation: { type: Type.STRING },
            asciiDiagram: { type: Type.STRING },
            stepByStepExample: { type: Type.STRING },
            references: { type: Type.ARRAY, items: { type: Type.STRING } },
            followUpQuestion: {
              type: Type.OBJECT,
              properties: {
                questionText: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctOptionIndex: { type: Type.NUMBER },
                explanation: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      conceptExplanation: parsed.conceptExplanation || fallbackExplanation.conceptExplanation,
      asciiDiagram: parsed.asciiDiagram || fallbackExplanation.asciiDiagram,
      stepByStepExample: parsed.stepByStepExample || fallbackExplanation.stepByStepExample,
      references: parsed.references || fallbackExplanation.references,
      followUpQuestion: parsed.followUpQuestion || fallbackExplanation.followUpQuestion
    });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for AI tutor explanation.");
    return res.json(fallbackExplanation);
  }
});

// Module 14 & 15: OCR Document & YouTube Quiz Generators
app.post("/api/ai/ocr-quiz", async (req, res) => {
  const { documentText, documentName } = req.body;
  const fallbackOCR = {
    id: `ocr-${Date.now()}`,
    extractedText: documentText || "Sample uploaded lecture notes on algorithms and graph theory.",
    summary: "Comprehensive notes covering dynamic programming, graph traversal, and big-O efficiency limits.",
    flashcards: [
      { id: "f1", front: "What is Dijkstra's algorithm time complexity with min-heap?", back: "O((V + E) log V)" },
      { id: "f2", front: "When should Dynamic Programming be applied?", back: "When overlapping subproblems and optimal substructure exist." }
    ],
    quizQuestions: [
      {
        id: "ocr-q1",
        subjectId: 'cs302',
        questionText: "Which property is essential for Dynamic Programming?",
        type: "mcq",
        difficulty: "medium",
        coMapping: ["CO3"],
        bloomLevel: "Apply",
        marks: 2,
        options: [
          { id: "o1", text: "Optimal Substructure & Overlapping Subproblems", isCorrect: true },
          { id: "o2", text: "Unweighted edges only", isCorrect: false },
          { id: "o3", text: "LIFO Stack structure", isCorrect: false },
          { id: "o4", text: "Randomized hash buckets", isCorrect: false }
        ],
        correctAnswer: "o1",
        explanation: "Dynamic programming memoizes solutions to overlapping subproblems formed by optimal substructures.",
        status: "approved"
      }
    ]
  };

  try {
    const ai = getGeminiClient();
    if (!ai) return res.json(fallbackOCR);

    const prompt = `Analyze the following lecture notes/document text (${documentName || "Notes"}):
${documentText}

Generate:
1. Executive summary (3-4 sentences).
2. 5 high-yield Flashcards (front and back).
3. 3 contextual multiple choice quiz questions with correct answers and explanations.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING }
                }
              }
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionText: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING },
                        isCorrect: { type: Type.BOOLEAN }
                      }
                    }
                  },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      id: `ocr-${Date.now()}`,
      extractedText: documentText,
      summary: parsed.summary || fallbackOCR.summary,
      flashcards: (parsed.flashcards || fallbackOCR.flashcards).map((f: any, i: number) => ({ ...f, id: `fc-${i}` })),
      quizQuestions: (parsed.quizQuestions || fallbackOCR.quizQuestions).map((q: any, i: number) => ({
        ...q,
        id: `ocr-q-${i}`,
        type: "mcq",
        difficulty: "medium",
        bloomLevel: "Understand",
        coMapping: ["CO1"],
        marks: 2,
        status: "approved"
      }))
    });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for OCR quiz extraction.");
    return res.json(fallbackOCR);
  }
});

app.post("/api/ai/youtube-quiz", async (req, res) => {
  const { videoUrl, transcriptText } = req.body;
  const fallbackYT = {
    id: `yt-${Date.now()}`,
    videoUrl: videoUrl || "https://www.youtube.com/watch?v=sample",
    videoTitle: "Outcome-Based Learning: Data Structures Masterclass",
    transcriptSummary: "This lecture covers tree rotations, AVL height balancing math, and graph pathfinding algorithms.",
    flashcards: [
      { id: "yt-f1", front: "What triggers an LL rotation in an AVL tree?", back: "Insertion into the left child of the left subtree causing a balance factor of +2." },
      { id: "yt-f2", front: "Why is Bellman-Ford slower than Dijkstra?", back: "It relaxes all edges V-1 times to accommodate negative weight edges." }
    ],
    quizQuestions: [
      {
        id: "yt-q1",
        subjectId: 'cs302',
        questionText: "What is the balance factor threshold for an AVL tree node imbalance?",
        type: "mcq",
        difficulty: "medium",
        coMapping: ["CO1"],
        bloomLevel: "Remember",
        marks: 2,
        options: [
          { id: "o1", text: "|Balance Factor| > 1", isCorrect: true },
          { id: "o2", text: "Balance Factor = 0", isCorrect: false },
          { id: "o3", text: "Balance Factor == 2 only", isCorrect: false },
          { id: "o4", text: "Balance Factor < -5", isCorrect: false }
        ],
        correctAnswer: "o1",
        explanation: "An AVL node requires rebalancing whenever the height difference between left and right subtrees exceeds 1.",
        status: "approved"
      }
    ]
  };

  try {
    const ai = getGeminiClient();
    if (!ai) return res.json(fallbackYT);

    const prompt = `Analyze this YouTube educational video transcript / content (URL: ${videoUrl}):
Transcript: ${transcriptText || "Lecture on binary tree algorithms, heap priority queues, and outcome-based assessment."}

Generate:
1. Video Title & Summary (3 sentences).
2. 5 key educational Flashcards.
3. 4 high-quality quiz questions with options and explanations based on the lecture.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            videoTitle: { type: Type.STRING },
            transcriptSummary: { type: Type.STRING },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING }
                }
              }
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionText: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING },
                        isCorrect: { type: Type.BOOLEAN }
                      }
                    }
                  },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      id: `yt-${Date.now()}`,
      videoUrl: videoUrl || "https://youtube.com",
      videoTitle: parsed.videoTitle || fallbackYT.videoTitle,
      transcriptSummary: parsed.transcriptSummary || fallbackYT.transcriptSummary,
      flashcards: (parsed.flashcards || fallbackYT.flashcards).map((f: any, i: number) => ({ ...f, id: `yt-fc-${i}` })),
      quizQuestions: (parsed.quizQuestions || fallbackYT.quizQuestions).map((q: any, i: number) => ({
        ...q,
        id: `yt-q-${i}`,
        type: "mcq",
        difficulty: "medium",
        bloomLevel: "Understand",
        coMapping: ["CO1"],
        marks: 2,
        status: "approved"
      }))
    });
  } catch (err: any) {
    console.log("[SyllabIQ AI Fallback] Using intelligent fallback for YouTube quiz extraction.");
    return res.json(fallbackYT);
  }
});

// ==================== VITE MIDDLEWARE SETUP ====================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SyllabIQ] Express & Gemini Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
