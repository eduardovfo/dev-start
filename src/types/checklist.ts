 export interface ChecklistOption {
  id: string;
  name: string;
  command: string;
}

export interface ChecklistCategory {
  id: string;
  title: string;
  description: string;
  options: ChecklistOption[];
}
