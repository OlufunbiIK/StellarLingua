// ── Language ──────────────────────────────────────────────────

export type LanguageCode =
  | 'yo' // Yoruba
  | 'ig' // Igbo
  | 'ha' // Hausa
  | 'sw' // Swahili
  | 'am' // Amharic
  | 'es' // Spanish
  | 'fr' // French
  | 'pt' // Portuguese
  | 'ar' // Arabic
  | 'zh'; // Mandarin

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  region: string;
  flagEmoji: string;
  isActive: boolean;
}

// ── User ──────────────────────────────────────────────────────

export type UserRole = 'learner' | 'contributor' | 'verifier' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  stellarPublicKey?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  totalXlmEarned: number;
  currentStreak: number;
  longestStreak: number;
  lessonsCompleted: number;
  contributionsApproved: number;
  reputationScore: number;
}

// ── Lessons ───────────────────────────────────────────────────

export type ExerciseType =
  | 'vocabulary'
  | 'listening'
  | 'sentence_building'
  | 'translation'
  | 'multiple_choice';

export type LessonStatus = 'draft' | 'pending_review' | 'approved' | 'rejected';

export type CulturalTheme =
  | 'food'
  | 'music'
  | 'festivals'
  | 'proverbs'
  | 'daily_life'
  | 'family'
  | 'nature'
  | 'marketplace';

export interface VocabularyItem {
  id: string;
  nativeWord: string;
  pronunciation?: string;
  englishTranslation: string;
  exampleSentence?: string;
  audioUrl?: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  audioUrl?: string;
  xpReward: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  languageCode: LanguageCode;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  culturalTheme: CulturalTheme;
  status: LessonStatus;
  vocabulary: VocabularyItem[];
  exercises: Exercise[];
  contributorId: string;
  verifierId?: string;
  xlmRewardPool: number;
  totalVotes: number;
  approvalVotes: number;
  createdAt: Date;
  updatedAt: Date;
}

// ── Progress & Rewards ────────────────────────────────────────

export interface UserProgress {
  id: string;
  userId: string;
  lessonId: string;
  completedAt?: Date;
  score: number;
  xpEarned: number;
  xlmEarned: number;
  attempts: number;
}

export interface Reward {
  id: string;
  userId: string;
  type: 'lesson_completion' | 'contribution' | 'verification' | 'streak_bonus';
  amountXlm: number;
  stellarTxHash?: string;
  status: 'pending' | 'processing' | 'sent' | 'failed';
  createdAt: Date;
}

// ── Voting ────────────────────────────────────────────────────

export interface Vote {
  id: string;
  lessonId: string;
  voterId: string;
  value: 'approve' | 'reject';
  comment?: string;
  createdAt: Date;
}

// ── API Wrappers ──────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}

// ── Auth ──────────────────────────────────────────────────────

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}
