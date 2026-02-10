import React from 'react';
import { Workflow } from '../types';

interface WorkflowCardProps {
  workflow: Workflow;
  progress: number;
  categoryColor: string;
  difficultyColor: string;
  onClick: () => void;
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({
  workflow,
  progress,
  categoryColor,
  difficultyColor,
  onClick
}) => {
  return (
    <div
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {workflow.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
              {workflow.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColor}`}>
            {workflow.category}
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${difficultyColor}`}>
            {workflow.difficulty}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Estimated time:</span>
            <span className="font-medium text-gray-900">{workflow.estimatedTime}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Progress:</span>
            <span className="font-medium text-gray-900">{progress}%</span>
          </div>

          {progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-marketing-blue h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="text-xs text-gray-500">
            <div className="flex justify-between items-center">
              <span>Manual: {workflow.timeSavings.manual}</span>
              <span className="font-medium text-success-green">Saves: {workflow.timeSavings.savings}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button className="w-full bg-marketing-blue text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            {progress > 0 ? 'Continue Learning' : 'Start Workflow'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkflowCard;