import React from 'react';
import { Workflow } from '../types';
import WorkflowCard from './WorkflowCard';

interface WorkflowGridProps {
  workflows: Workflow[];
  onSelectWorkflow: (workflow: Workflow) => void;
  getProgress: (workflowId: string) => number;
}

const WorkflowGrid: React.FC<WorkflowGridProps> = ({ workflows, onSelectWorkflow, getProgress }) => {
  const categoryColors = {
    analytics: 'bg-blue-100 text-blue-800',
    automation: 'bg-green-100 text-green-800',
    visualization: 'bg-purple-100 text-purple-800',
    reporting: 'bg-orange-100 text-orange-800',
  };

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-text mb-4">
          5 Workflows That Will Transform Your Marketing
        </h2>
        <p className="text-lg text-slate-600">
          Real Python code with actual marketing datasets. Save hours every week.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {workflows.map(workflow => (
          <WorkflowCard
            key={workflow.id}
            workflow={workflow}
            progress={getProgress(workflow.id)}
            categoryColor={categoryColors[workflow.category]}
            difficultyColor={difficultyColors[workflow.difficulty]}
            onClick={() => onSelectWorkflow(workflow)}
          />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-slate-200">
        <h3 className="text-xl font-semibold text-brand-text mb-6">
          Finally, Python That Actually Helps Your Marketing
        </h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-brand-primary/10 rounded-full flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="font-semibold text-brand-text mb-1">Real Python Execution</div>
            <div className="text-slate-600">Full Python environment in your browser using Pyodide</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-brand-secondary/10 rounded-full flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-brand-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="font-semibold text-brand-text mb-1">Marketing-Focused</div>
            <div className="text-slate-600">Real GA data, attribution, and campaign analysis examples</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-brand-accent/10 rounded-full flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="font-semibold text-brand-text mb-1">Copy-Paste Ready</div>
            <div className="text-slate-600">Works in Jupyter, Google Colab, or any Python environment</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowGrid;