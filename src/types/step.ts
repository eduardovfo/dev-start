export type StepSection =
  | "environment"
  | "validation"
  | "programs"
  | "config"
  | "run"
  | "errors";

export interface StepLink {
  label: string;
  url: string;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  section: StepSection;
  order: number;
  command?: string;
  commands?: string[];
  link?: string;
  links?: StepLink[];
  notes?: string;
}
