export type LessonTrack = 'Foundations' | 'Classical Crypto' | 'Quantum Mechanics & QKD' | 'Post-Quantum';

export type LessonDiagramType =
  | 'encryption-concept'
  | 'symmetric-flow'
  | 'asymmetric-flow'
  | 'rsa-math'
  | 'classical-vs-quantum'
  | 'quantum-encryption-channel'
  | 'bb84-bases'
  | 'superposition'
  | 'entanglement'
  | 'pqc-transition'
  | 'mlkem-kem'
  | 'cybersecurity-evolution';

export interface LessonTerm {
  term: string;
  definition: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningModule {
  id: string;
  number: number;
  slug: string;
  title: string;
  track: LessonTrack;
  readingMinutes: number;
  simpleExplanation: string;
  technicalExplanation: string;
  practicalExample: string;
  diagramType: LessonDiagramType;
  diagramCaption: string;
  terminology: LessonTerm[];
  relatedLabPath: string;
  relatedLabLabel: string;
  quiz: QuizQuestion;
}
