import React, { useState, useEffect } from 'react';
import { Workflow } from '../types';
import CodeBlock from './CodeBlock';
import ResultsDisplay from './ResultsDisplay';
import StepNavigator from './StepNavigator';
import PyodideProvider from './PyodideProvider';

interface WorkflowRunnerProps {
  workflow: Workflow;
  onBack: () => void;
  onStepComplete: (workflowId: string, stepId: string) => void;
  isStepComplete: (workflowId: string, stepId: string) => boolean;
  progress: number;
}

const WorkflowRunner: React.FC<WorkflowRunnerProps> = ({
  workflow,
  onBack,
  onStepComplete,
  isStepComplete,
  progress
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepResults, setStepResults] = useState<{ [stepId: string]: any }>({});

  const currentStep = workflow.steps[currentStepIndex];

  const handleStepComplete = (stepId: string, result?: any) => {
    onStepComplete(workflow.id, stepId);
    if (result) {
      setStepResults(prev => ({ ...prev, [stepId]: result }));
    }
  };

  const goToNextStep = () => {
    if (currentStepIndex < workflow.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStepIndex]);

  return (
    <PyodideProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Workflows
              </button>

              <div className="text-center flex-1 mx-4">
                <h1 className="text-lg font-semibold text-gray-900 truncate">
                  {workflow.title}
                </h1>
                <div className="text-sm text-gray-500">
                  Step {currentStepIndex + 1} of {workflow.steps.length} • {progress}% Complete
                </div>
              </div>

              <div className="text-sm text-gray-500">
                ~{workflow.estimatedTime}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-marketing-blue h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStepIndex / workflow.steps.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Step content */}
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {currentStep.title}
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                {currentStep.description}
              </p>

              {currentStep.explanation && (
                <div className="bg-blue-50 border-l-4 border-marketing-blue p-4 mb-6">
                  <h4 className="font-medium text-blue-900 mb-1">Why This Matters</h4>
                  <p className="text-blue-800 text-sm">{currentStep.explanation}</p>
                </div>
              )}
            </div>

            {/* Code block */}
            <div className="p-6 border-b border-gray-200">
              <CodeBlock
                code={currentStep.code}
                workflowId={workflow.id}
                stepId={currentStep.id}
                onExecute={(result) => handleStepComplete(currentStep.id, result)}
                datasets={workflow.datasets}
              />
            </div>

            {/* Results display */}
            {stepResults[currentStep.id] && (
              <div className="p-6 border-b border-gray-200">
                <ResultsDisplay
                  result={stepResults[currentStep.id]}
                  chartType={currentStep.chartType}
                  expectedOutput={currentStep.expectedOutput}
                />
              </div>
            )}

            {/* Insights */}
            {currentStep.insights && currentStep.insights.length > 0 && (
              <div className="p-6 border-b border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">Key Insights</h4>
                <ul className="space-y-2">
                  {currentStep.insights.map((insight, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-success-green rounded-full mt-2 flex-shrink-0"></div>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Navigation */}
            <StepNavigator
              currentStep={currentStepIndex}
              totalSteps={workflow.steps.length}
              onNext={goToNextStep}
              onPrevious={goToPreviousStep}
              canGoNext={currentStepIndex < workflow.steps.length - 1}
              canGoPrevious={currentStepIndex > 0}
              isStepComplete={isStepComplete(workflow.id, currentStep.id)}
            />
          </div>

          {/* Completion summary */}
          {currentStepIndex === workflow.steps.length - 1 && isStepComplete(workflow.id, currentStep.id) && (
            <div className="mt-8 bg-success-green/10 border border-success-green/20 rounded-lg p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-success-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-success-green mb-2">
                  Workflow Complete! 🎉
                </h3>
                <p className="text-gray-700 mb-4">
                  You've mastered this workflow and can now apply these skills to your marketing data.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Time Savings Achievement</h4>
                  <div className="text-sm text-gray-600">
                    <div>Manual method: <span className="font-medium">{workflow.timeSavings.manual}</span></div>
                    <div>Your new method: <span className="font-medium">{workflow.timeSavings.automated}</span></div>
                    <div className="text-success-green font-medium">You'll save: {workflow.timeSavings.savings}</div>
                  </div>
                </div>
                <button
                  onClick={onBack}
                  className="bg-marketing-blue text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Try Another Workflow
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </PyodideProvider>
  );
};

export default WorkflowRunner;