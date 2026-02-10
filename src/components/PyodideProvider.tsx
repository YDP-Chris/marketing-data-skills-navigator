import React, { createContext, useEffect, useState, ReactNode } from 'react';
import { PyodideContext as PyodideContextType } from '../types';

interface PyodideInterface {
  runPython: (code: string) => any;
  loadPackage: (packages: string | string[]) => Promise<void>;
}

const PyodideContext = createContext<PyodideContextType | null>(null);

interface PyodideProviderProps {
  children: ReactNode;
}

const PyodideProvider: React.FC<PyodideProviderProps> = ({ children }) => {
  const [pyodide, setPyodide] = useState<PyodideInterface | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPyodide = async () => {
      try {
        // Load Pyodide from CDN
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
        script.async = true;

        script.onload = async () => {
          try {
            // @ts-ignore - Pyodide is loaded globally
            const pyodideInstance = await window.loadPyodide({
              indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
            });

            // Load required packages
            await pyodideInstance.loadPackage(['pandas', 'numpy', 'matplotlib']);

            // Set up basic imports and configurations
            pyodideInstance.runPython(`
              import pandas as pd
              import numpy as np
              import json
              from datetime import datetime, timedelta
              import matplotlib.pyplot as plt
              import warnings
              warnings.filterwarnings('ignore')

              # Configure pandas display options
              pd.set_option('display.max_columns', None)
              pd.set_option('display.width', None)
              pd.set_option('display.max_colwidth', 50)
            `);

            setPyodide(pyodideInstance);
            setIsReady(true);
          } catch (error) {
            console.error('Failed to initialize Pyodide:', error);
          } finally {
            setIsLoading(false);
          }
        };

        script.onerror = () => {
          console.error('Failed to load Pyodide script');
          setIsLoading(false);
        };

        document.head.appendChild(script);

        return () => {
          document.head.removeChild(script);
        };
      } catch (error) {
        console.error('Error setting up Pyodide:', error);
        setIsLoading(false);
      }
    };

    loadPyodide();
  }, []);

  const contextValue: PyodideContextType = {
    runPython: (code: string) => {
      if (!pyodide || !isReady) {
        throw new Error('Pyodide is not ready');
      }
      return pyodide.runPython(code);
    },
    globals: new Map(),
    isReady: isReady && !isLoading
  };

  return (
    <PyodideContext.Provider value={contextValue}>
      {children}

      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4 text-center">
            <div className="w-12 h-12 border-4 border-marketing-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Loading Python Environment
            </h3>
            <p className="text-sm text-gray-600">
              Setting up Pyodide with pandas, numpy, and matplotlib...
              <br />
              This may take 10-30 seconds on first load.
            </p>
          </div>
        </div>
      )}
    </PyodideContext.Provider>
  );
};

export default PyodideProvider;
export { PyodideContext };