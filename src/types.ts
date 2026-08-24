export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  title: string;
  scenario?: string;
  iconName?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  funFact?: string;
  tag: string;
}

export interface UserAnswer {
  questionId: number;
  selectedOptionId: string;
  isCorrect: boolean;
  timestamp: number;
}
