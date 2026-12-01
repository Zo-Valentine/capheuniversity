export type CharacterId = 'zoey' | 'ayden' | 'zari' | 'keito' | 'kammy';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  character: CharacterId;
  questions: Question[];
}

export interface ExitTicket {
  questions: Question[];
}

export type BudgetCategory = 'needs' | 'wants' | 'savings';

export interface BudgetLine {
  id: string;
  label: string;
  category: BudgetCategory;
  placeholder: number;
}

export interface Capstone {
  id: string;
  title: string;
  description: string;
  budgetLines: BudgetLine[];
}

export interface CourseUnit {
  id: string;
  number: number;
  title: string;
  character: CharacterId;
  duration: string;
  intro: string;
  questions: Question[];
  exitTicket?: ExitTicket;
  locked?: boolean;
}

export interface CourseShell {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'coming_soon';
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  code: string;
  units: CourseUnit[];
  preAssessment?: Assessment;
  capstone?: Capstone;
}

export interface LearnerProgress {
  courseId: string;
  completedUnits: string[];
  currentUnitId: string;
  percentComplete: number;
}

export interface LearnerProfile {
  id: string;
  name: string;
  enrolledCourses: string[];
  progress: Record<string, LearnerProgress>;
}
