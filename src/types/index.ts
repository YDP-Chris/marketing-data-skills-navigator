export interface Workflow {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'analytics' | 'automation' | 'visualization' | 'reporting';
  steps: WorkflowStep[];
  datasets: string[];
  timeSavings: {
    manual: string;
    automated: string;
    savings: string;
  };
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  code: string;
  explanation: string;
  expectedOutput?: string;
  chartType?: 'line' | 'bar' | 'pie' | 'table';
  insights?: string[];
}

export interface DatasetInfo {
  name: string;
  description: string;
  rows: number;
  columns: string[];
  sample: Record<string, any>[];
}

export interface PyodideContext {
  runPython: (code: string) => any;
  globals: Map<string, any>;
  isReady: boolean;
}

export interface CompletionStatus {
  [workflowId: string]: {
    [stepId: string]: boolean;
  };
}