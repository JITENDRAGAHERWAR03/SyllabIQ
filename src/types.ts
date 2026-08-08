export type UserRole = 'admin' | 'teacher' | 'student';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  department?: string;
  classGroup?: string;
  createdAt: string;
}

export type BloomLevel = 
  | 'Remember' 
  | 'Understand' 
  | 'Apply' 
  | 'Analyze' 
  | 'Evaluate' 
  | 'Create';

export interface CourseOutcome {
  id: string;
  code: string; // e.g., 'CO1', 'CO2'
  description: string;
  subjectId: string;
  targetAttainment: number; // percentage
  currentAttainment?: number;
}

export interface SyllabusSubtopic {
  id: string;
  title: string;
  bloomLevel: BloomLevel;
  keywords: string[];
}

export interface SyllabusTopic {
  id: string;
  title: string;
  coIds: string[]; // mapped COs
  bloomLevel: BloomLevel;
  subtopics: SyllabusSubtopic[];
  keywords: string[];
}

export interface SyllabusUnit {
  id: string;
  unitNumber: number;
  title: string;
  topics: SyllabusTopic[];
}

export interface Syllabus {
  id: string;
  subjectCode: string;
  subjectName: string;
  department: string;
  semester: string;
  academicYear: string;
  units: SyllabusUnit[];
  courseOutcomes: CourseOutcome[];
  rawText?: string;
  createdAt: string;
  updatedAt: string;
}

export type QuestionType = 
  | 'mcq' 
  | 'true_false' 
  | 'fill_blank' 
  | 'short_answer' 
  | 'coding' 
  | 'case_study' 
  | 'image_based';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionStatus = 'draft' | 'pending_review' | 'approved' | 'rejected';

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuestionVersion {
  version: number;
  updatedAt: string;
  updatedBy: string;
  changesSummary: string;
  questionText: string;
}

export interface Question {
  id: string;
  subjectId: string;
  unitId?: string;
  topicId?: string;
  questionText: string;
  type: QuestionType;
  difficulty: Difficulty;
  coMapping: string[]; // CO IDs like 'CO1'
  bloomLevel: BloomLevel;
  marks: number;
  options?: QuestionOption[];
  correctAnswer?: string; // string or code or option ID
  explanation: string;
  hints?: string[];
  tags: string[];
  timeEstimateSeconds: number; // e.g., 60
  imageUrl?: string;
  codeSnippet?: string;
  codingLanguage?: string;
  caseStudyContext?: string;
  status: QuestionStatus;
  version: number;
  versionHistory?: QuestionVersion[];
  createdAt: string;
  createdBy: string;
}

export interface QuizSettings {
  timeLimitMinutes: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  negativeMarking: boolean;
  negativeMarksPerWrong: number;
  allowResume: boolean;
  showInstantExplanation: boolean;
  passingScorePercent: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  questions: Question[];
  settings: QuizSettings;
  status: 'draft' | 'published' | 'archived';
  totalMarks: number;
  createdAt: string;
  createdBy: string;
  publishedAt?: string;
  dueDate?: string;
}

export interface QuestionResponse {
  questionId: string;
  userAnswer: string | string[]; // option ID, text answer, or true/false
  isCorrect: boolean;
  marksObtained: number;
  timeSpentSeconds: number;
  flagged: boolean;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  subjectName: string;
  userId: string;
  userName: string;
  startedAt: string;
  submittedAt?: string;
  isCompleted: boolean;
  responses: Record<string, QuestionResponse>; // questionId -> response
  score: number;
  totalMarks: number;
  percentage: number;
  timeSpentSeconds: number;
  aiFeedback?: AIFeedback;
  roadmapGeneratedId?: string;
}

export interface ConceptMastery {
  topicName: string;
  masteryPercent: number;
  totalQuestions: number;
  correctCount: number;
}

export interface AIFeedback {
  scoreAnalysis: string;
  weakTopics: string[];
  strongTopics: string[];
  conceptMastery: ConceptMastery[];
  commonMistakes: string[];
  learningSuggestions: string[];
  practiceRecommendation: string;
  motivationalFeedback: string;
  estimatedImprovementPercent: number;
}

export interface RoadmapDayPlan {
  dayNumber: number;
  title: string;
  topicsToReview: string[];
  revisionContent: string;
  practiceTasks: string[];
  hasMiniQuiz: boolean;
  isCompleted: boolean;
}

export interface StudyRoadmap {
  id: string;
  userId: string;
  subjectName: string;
  durationDays: 7 | 14 | 30;
  progressPercent: number;
  createdAt: string;
  dailyTasks: {
    dayNumber: number;
    topic: string;
    coCode: string;
    estimatedHours: number;
    tasks: string[];
    completed: boolean;
  }[];
}

export interface AILearningRoadmap {
  id: string;
  studentId: string;
  subjectName: string;
  durationDays: 7 | 14 | 30;
  createdAt: string;
  weakTopics: string[];
  days: RoadmapDayPlan[];
  overallProgressPercent: number;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  name: string;
  avatarUrl?: string;
  department: string;
  classGroup: string;
  totalScore: number;
  quizzesCompleted: number;
  accuracyPercent: number;
  badges: Badge[];
  streakDays: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface SystemNotification {
  id: string;
  userId?: string; // or null for global
  title: string;
  message: string;
  type: 'quiz_published' | 'reminder' | 'roadmap_reminder' | 'performance_alert' | 'teacher_feedback' | 'deadline_reminder';
  read: boolean;
  createdAt: string;
  linkUrl?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  details: string;
  ipAddress?: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  topic?: string;
}

export interface OCRResult {
  id: string;
  extractedText: string;
  summary: string;
  flashcards: Flashcard[];
  quizQuestions: Question[];
  createdAt: string;
}

export interface YouTubeQuizResult {
  id: string;
  videoUrl: string;
  videoTitle: string;
  transcriptSummary: string;
  flashcards: Flashcard[];
  quizQuestions: Question[];
  createdAt: string;
}

export interface ReportData {
  title: string;
  generatedAt: string;
  summaryStats: {
    totalStudents: number;
    averageScore: number;
    passPercentage: number;
    coAttainmentRate: number;
  };
  coAttainmentList: { coCode: string; description: string; target: number; actual: number }[];
  topicPerformance: { topic: string; totalAttempts: number; avgAccuracy: number }[];
}
