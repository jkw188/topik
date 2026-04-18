export interface VocabularyWord {
  id?: string;
  word: string;
  ipa: string; 
  type: string; 
  meaning: string;
  example: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizGroup {
  id: string;
  passage: string; // Text with placeholders like [1], [2], etc.
  questions: QuizQuestion[];
}

export interface GrammarPoint {
  id: string;
  title: string;
  explanation: string;
  examples: string[];
}

export interface Lecture {
  id: string;
  title: string;
  part: string; 
  tags: string[];
  readingContent: string; 
  vietnameseMeaningPassage: string; 
  keyTakeaways: string[]; 
  vocabulary: VocabularyWord[];
  grammars: GrammarPoint[];
  exercises: QuizQuestion[]; 
  exerciseGroups?: QuizGroup[]; 
  readingQuestions?: QuizQuestion[];
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  lectures: Lecture[];
}
