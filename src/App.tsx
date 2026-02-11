import React, { useState, useEffect } from 'react';
import { Workflow, CompletionStatus } from './types';
import WorkflowGrid from './components/WorkflowGrid';
import WorkflowRunner from './components/WorkflowRunner';
import Header from './components/Header';
import workflowsData from './data/workflows.json';

function App() {
  const [workflows] = useState<Workflow[]>(workflowsData.workflows);
  const [currentWorkflow, setCurrentWorkflow] = useState<Workflow | null>(null);
  const [completionStatus, setCompletionStatus] = useState<CompletionStatus>({});

  // Load completion status from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('marketing-skills-progress');
    if (saved) {
      try {
        setCompletionStatus(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  // Save completion status to localStorage
  useEffect(() => {
    localStorage.setItem('marketing-skills-progress', JSON.stringify(completionStatus));
  }, [completionStatus]);

  const markStepComplete = (workflowId: string, stepId: string) => {
    setCompletionStatus(prev => ({
      ...prev,
      [workflowId]: {
        ...prev[workflowId],
        [stepId]: true
      }
    }));
  };

  const isStepComplete = (workflowId: string, stepId: string): boolean => {
    return completionStatus[workflowId]?.[stepId] || false;
  };

  const getWorkflowProgress = (workflowId: string): number => {
    const workflow = workflows.find(w => w.id === workflowId);
    if (!workflow) return 0;

    const completedSteps = workflow.steps.filter(step =>
      isStepComplete(workflowId, step.id)
    ).length;

    return Math.round((completedSteps / workflow.steps.length) * 100);
  };

  if (currentWorkflow) {
    return (
      <WorkflowRunner
        workflow={currentWorkflow}
        onBack={() => setCurrentWorkflow(null)}
        onStepComplete={markStepComplete}
        isStepComplete={isStepComplete}
        progress={getWorkflowProgress(currentWorkflow.id)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-brand-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <WorkflowGrid
          workflows={workflows}
          onSelectWorkflow={setCurrentWorkflow}
          getProgress={getWorkflowProgress}
        />
      </main>
    </div>
  );
}

export default App;