import React, { useState, useContext } from 'react';
import { PyodideContext } from './PyodideProvider';

interface CodeBlockProps {
  code: string;
  workflowId: string;
  stepId: string;
  onExecute?: (result: any) => void;
  datasets: string[];
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, workflowId, stepId, onExecute, datasets }) => {
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const pyodide = useContext(PyodideContext);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const executeCode = async () => {
    if (!pyodide?.isReady) {
      setError('Python environment is loading... Please wait.');
      return;
    }

    setIsExecuting(true);
    setError('');
    setResult('');

    try {
      // Load required datasets
      for (const dataset of datasets) {
        const datasetPath = `/src/data/${dataset}.json`;
        try {
          const response = await fetch(datasetPath);
          if (response.ok) {
            const data = await response.text();
            pyodide.runPython(`
              import json
              with open('${dataset}.json', 'w') as f:
                  f.write('''${data.replace(/'/g, "\\\\'")}''')
            `);
          }
        } catch (dataError) {
          console.warn(`Could not load dataset ${dataset}:`, dataError);
        }
      }

      // Capture stdout
      pyodide.runPython(`
        import sys
        from io import StringIO
        old_stdout = sys.stdout
        sys.stdout = captured_output = StringIO()
      `);

      // Execute the user's code
      pyodide.runPython(code);

      // Get the captured output
      const output = pyodide.runPython(`
        sys.stdout = old_stdout
        captured_output.getvalue()
      `);

      setResult(output || 'Code executed successfully (no output)');
      onExecute?.(output);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(`Error: ${errorMessage}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const formatCode = (code: string) => {
    return code.split('\n').map((line, index) => {
      // Simple syntax highlighting
      let formattedLine = line
        .replace(/\b(import|from|def|class|if|else|elif|for|while|return|try|except|with|as)\b/g,
                '<span class="text-purple-600 font-medium">$1</span>')
        .replace(/\b(print|len|sum|max|min|range|enumerate)\b/g,
                '<span class="text-blue-600">$1</span>')
        .replace(/'([^']*)'|\'([^']*)\'|"([^"]*)"/g,
                '<span class="text-green-600">$&</span>')
        .replace(/#.*/g,
                '<span class="text-gray-500 italic">$&</span>')
        .replace(/\b\d+\b/g,
                '<span class="text-orange-600">$&</span>');

      return (
        <div key={index} className="flex">
          <span className="select-none text-gray-400 text-right pr-4 w-8 flex-shrink-0">
            {index + 1}
          </span>
          <span
            className="flex-1 code-syntax"
            dangerouslySetInnerHTML={{ __html: formattedLine || '&nbsp;' }}
          />
        </div>
      );
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-code-bg rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 text-white text-sm">
          <span className="font-medium">Python Code</span>
          <div className="flex items-center gap-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1 px-2 py-1 hover:bg-gray-700 rounded text-xs transition-colors"
            >
              {copied ? (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
        <div className="p-4 text-sm text-white overflow-x-auto">
          <div className="font-mono whitespace-pre">
            {formatCode(code)}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={executeCode}
          disabled={isExecuting || !pyodide?.isReady}
          className="flex items-center gap-2 bg-success-green text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {isExecuting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Running...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6-4h8m-4 8v6m-4-6v6" />
              </svg>
              Run Python Code
            </>
          )}
        </button>

        {!pyodide?.isReady && (
          <div className="flex items-center text-sm text-gray-500">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-marketing-blue rounded-full animate-spin mr-2" />
            Loading Python environment...
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-success-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Output
          </h4>
          <pre className="text-sm text-gray-700 font-mono whitespace-pre-wrap bg-white p-3 rounded border">
            {result}
          </pre>
        </div>
      )}

      {/* Errors */}
      {error && (
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <h4 className="font-medium text-red-900 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Error
          </h4>
          <pre className="text-sm text-red-700 font-mono whitespace-pre-wrap">
            {error}
          </pre>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;