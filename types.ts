
export enum LoadingState {
  IDLE = 'IDLE',
  GENERATING_TEXT = 'GENERATING_TEXT',
  GENERATING_IMAGES = 'GENERATING_IMAGES',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}

export type Language = 'en' | 'ar';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface WorksheetSection {
  title: string;
  instructions: string;
  items: string[];
}

export interface Slide {
  title: string;
  content: string[];
  speakerNotes: string;
}

export interface EnrichmentResource {
  title: string;
  type: 'Video' | 'Article' | 'Website';
  description: string;
}

export interface Activity {
  title: string;
  description: string;
  duration?: string;
}

export interface Homework {
  title: string;
  description: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export interface LessonPlan {
  topic: string;
  gradeLevel: string;
  subject: string;
  summary: string;
  standards: string;
  learningObjectives: string[];
  quiz: QuizQuestion[];
  worksheet: WorksheetSection[];
  slides: Slide[];
  enrichmentResources: EnrichmentResource[];
  educationalGames: Activity[];
  iceBreakers: Activity[];
  brainstormingQuestions: string[];
  homeworkIdeas: Homework[];
}

export interface GeneratedImages {
  infographic?: string; // Base64
  thematic?: string; // Base64
}

export interface AppState {
  status: LoadingState;
  lessonPlan: LessonPlan | null;
  images: GeneratedImages;
  error?: string;
  language: Language;
}
