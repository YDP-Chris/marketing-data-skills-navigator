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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Choose Your Learning Path
        </h2>
        <p className="text-lg text-gray-600">
          Interactive workflows with real data and copy-paste code examples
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

      <div className="bg-white rounded-lg shadow-sm p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Why This Actually Works
        </h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-marketing-blue/10 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-marketing-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="font-medium">Real Python Execution</div>
            <div>Code runs in your browser using Pyodide</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-success-green/10 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-success-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="font-medium">Marketing-Focused</div>
            <div>Examples solve actual marketing problems</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-attention-orange/10 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-attention-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="font-medium">Copy-Paste Ready</div>
            <div>Take code directly to your projects</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowGrid;