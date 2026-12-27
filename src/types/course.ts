export type LanguageMode = 'fr' | 'ar' | 'both';

export interface BilingualText {
  fr: string;
  ar: string;
}

export interface ComparisonTable {
  title: BilingualText;
  headers: BilingualText[];
  rows: BilingualText[][];
  caption?: BilingualText;
}

export interface CodeAnnotation {
  lines: [number, number]; // 1-indexed inclusive
  label: BilingualText;
  explanation: BilingualText;
}

export interface CodeBlockData {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  filename: string;
  code: string;
  output?: string;
  annotations: CodeAnnotation[];
}

export interface FormulaBlock {
  label: BilingualText;
  expression: string;
  variables?: { symbol: string; meaning: BilingualText }[];
}

export interface ConcreteExample {
  title: BilingualText;
  body: BilingualText;
  steps?: BilingualText[];
  result?: BilingualText;
}

export interface DiagramData {
  title: BilingualText;
  caption: BilingualText;
  chart: string;
}

export interface KeyTakeaway {
  title: BilingualText;
  text: BilingualText;
}

export type InteractiveVisualId =
  | 'dataset-split'
  | 'threshold-rule'
  | 'complexity-curve'
  | 'knn-sandbox'
  | 'scaling-compare'
  | 'svm-sandbox'
  | 'hog-lab'
  | 'lbp-lab';

export interface CourseSection {
  id: string;
  number: string;
  title: BilingualText;
  lead: BilingualText;
  paragraphs: BilingualText[];
  bulletPoints?: BilingualText[];
  formula?: FormulaBlock;
  secondaryFormula?: FormulaBlock;
  example?: ConcreteExample;
  table?: ComparisonTable;
  diagram?: DiagramData;
  visualId?: InteractiveVisualId;
  code?: CodeBlockData;
  takeaway?: KeyTakeaway;
}

export interface CourseChapter {
  id: string;
  number: string;
  shortTitle: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  sourceLabel: string;
  instructor: string;
  overview: BilingualText;
  workflowLabels: BilingualText[];
  sections: CourseSection[];
}
