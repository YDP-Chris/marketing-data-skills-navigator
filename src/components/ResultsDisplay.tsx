import React, { useEffect, useRef } from 'react';

interface ResultsDisplayProps {
  result: any;
  chartType?: 'line' | 'bar' | 'pie' | 'table';
  expectedOutput?: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, chartType, expectedOutput }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // For now, we'll display the text output
  // In a full implementation, you'd parse the result and create charts using Chart.js

  const formatResult = (result: any): string => {
    if (typeof result === 'string') {
      return result;
    }

    if (typeof result === 'object') {
      try {
        return JSON.stringify(result, null, 2);
      } catch (error) {
        return String(result);
      }
    }

    return String(result);
  };

  const renderTableFromOutput = (output: string) => {
    // Simple table parsing for pandas DataFrame output
    const lines = output.split('\n').filter(line => line.trim());

    // Look for table-like structure (headers with data rows)
    const headerLine = lines.find(line => line.includes('|') || line.match(/\s{2,}/));
    if (!headerLine) return null;

    const headerIndex = lines.indexOf(headerLine);
    if (headerIndex < 0 || headerIndex + 1 >= lines.length) return null;

    // Parse header
    const headers = headerLine.split(/\s{2,}|\|/).map(h => h.trim()).filter(h => h);
    if (headers.length < 2) return null;

    // Parse data rows
    const dataRows = lines.slice(headerIndex + 1)
      .filter(line => !line.match(/^[-\s|]+$/)) // Skip separator lines
      .slice(0, 10) // Limit to first 10 rows
      .map(line => {
        const cells = line.split(/\s{2,}|\|/).map(c => c.trim()).filter(c => c);
        return cells.length >= headers.length ? cells : null;
      })
      .filter(row => row !== null);

    if (dataRows.length === 0) return null;

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {dataRows.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                {row!.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="px-3 py-2 text-sm text-gray-900 whitespace-nowrap"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const formattedResult = formatResult(result);
  const tableOutput = renderTableFromOutput(formattedResult);

  return (
    <div className="space-y-4">
      <h4 className="font-medium text-gray-900 flex items-center gap-2">
        <svg className="w-4 h-4 text-success-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
        </svg>
        Results
        {chartType && (
          <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
            {chartType} visualization
          </span>
        )}
      </h4>

      {expectedOutput && (
        <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded border-l-4 border-blue-400">
          <strong>Expected:</strong> {expectedOutput}
        </div>
      )}

      {/* Display table if parsed successfully */}
      {tableOutput ? (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {tableOutput}
        </div>
      ) : (
        /* Fallback to raw text output */
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <pre className="text-sm text-gray-800 font-mono whitespace-pre-wrap overflow-x-auto">
            {formattedResult}
          </pre>
        </div>
      )}

      {/* Chart placeholder */}
      {chartType && chartType !== 'table' && (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div className="text-gray-500">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
            </svg>
            <div className="text-sm font-medium">📊 {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart</div>
            <div className="text-xs mt-1">Interactive visualization would appear here</div>
            <div className="text-xs text-gray-400 mt-1">
              In a full implementation, this would show a beautiful {chartType} chart using Chart.js
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;