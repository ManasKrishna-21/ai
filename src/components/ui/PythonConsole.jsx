import React, { useState, useEffect, useRef } from 'react';
import LoadingSpinner from './LoadingSpinner';
import styles from './PythonConsole.module.css';

const PYODIDE_JS_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js';
const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/';

export default function PythonConsole({
  initialCode = '',
  preRunCode = '', // Silent Python script run before user code
  expectedOutputs = [], // Strings or regexes to check against stdout
  onVerify = null, // callback(isCorrect, stdout)
  placeholder = '# Write your Python code here...',
  packages = [] // list of package names to load, e.g. ['pandas']
}) {
  const [code, setCode] = useState(initialCode);
  const [stdout, setStdout] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('Starting Python Environment (Pyodide WebAssembly)...');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const pyodideRef = useRef(null);

  useEffect(() => {
    setCode(initialCode);
    setIsVerified(false);
    setStdout('');
    setError('');
  }, [initialCode]);

  useEffect(() => {
    let active = true;

    const initPyodide = async () => {
      // 1. Check if globally loaded already
      let py = window.__pyodide__;

      if (!py) {
        try {
          // 2. Load script tag if not loaded
          if (!document.getElementById('pyodide-script')) {
            const script = document.createElement('script');
            script.id = 'pyodide-script';
            script.src = PYODIDE_JS_URL;
            script.async = true;
            document.body.appendChild(script);

            await new Promise((resolve, reject) => {
              script.onload = resolve;
              script.onerror = reject;
            });
          } else {
            // If script tag exists but loadPyodide is not ready yet, poll
            while (!window.loadPyodide) {
              await new Promise(r => setTimeout(r, 100));
            }
          }

          // 3. Initialize Pyodide
          py = await window.loadPyodide({
            indexURL: PYODIDE_INDEX_URL
          });

          window.__pyodide__ = py;
        } catch (err) {
          if (active) {
            setError('Failed to load Python environment. Check your connection.');
            setIsLoading(false);
            return;
          }
        }
      }

      pyodideRef.current = py;

      // Load packages if any
      if (packages && packages.length > 0) {
        try {
          setLoadingMessage(`Loading library: ${packages.join(', ')}...`);
          await py.loadPackage(packages);
        } catch (err) {
          if (active) {
            setError(`Failed to load packages: ${packages.join(', ')}`);
          }
        }
      }

      if (active) setIsLoading(false);
    };

    initPyodide();

    return () => {
      active = false;
    };
  }, [packages]);

  const handleRun = async () => {
    if (!pyodideRef.current || isRunning) return;

    setIsRunning(true);
    setError('');
    let outputLogs = '';

    try {
      // Redirect standard output to catch prints
      pyodideRef.current.setStdout({
        write: (text) => {
          const chunk = (typeof text === 'string') ? text : new TextDecoder().decode(text);
          outputLogs += chunk;
          return text.length;
        }
      });

      pyodideRef.current.setStderr({
        write: (text) => {
          const chunk = (typeof text === 'string') ? text : new TextDecoder().decode(text);
          outputLogs += chunk;
          return text.length;
        }
      });

      if (preRunCode) {
        await pyodideRef.current.runPythonAsync(preRunCode);
      }

      await pyodideRef.current.runPythonAsync(code);
      setStdout(outputLogs || '(Program ran successfully with no output)');
      
      // Perform verification
      if (expectedOutputs && expectedOutputs.length > 0) {
        const correct = expectedOutputs.every(expected => 
          outputLogs.toLowerCase().includes(expected.toLowerCase())
        );
        setIsVerified(correct);
        if (onVerify) onVerify(correct, outputLogs);
      } else {
        if (onVerify) onVerify(true, outputLogs);
      }
    } catch (err) {
      setError(err.message);
      setStdout(outputLogs);
      if (onVerify) onVerify(false, outputLogs);
    } finally {
      setIsRunning(false);
    }
  };

  const handleKeyDown = (e) => {
    // Basic Tab-key insertion support in textarea
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      // reset cursor position
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 4;
      }, 0);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingBox}>
        <LoadingSpinner message={loadingMessage} />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Code Editor */}
      <div className={styles.editorContainer}>
        <div className={styles.editorHeader}>
          <span>📄 main.py</span>
          <button 
            className={styles.runBtn} 
            onClick={handleRun} 
            disabled={isRunning}
          >
            {isRunning ? 'Running...' : '▶ Run Code'}
          </button>
        </div>
        <textarea
          className={styles.textarea}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          spellCheck="false"
        />
      </div>

      {/* Output Console */}
      <div className={styles.consoleContainer}>
        <div className={styles.consoleHeader}>
          <span>📟 Output Terminal</span>
          {isVerified && <span className={styles.successBadge}>✅ Goal Reached</span>}
        </div>
        <div className={styles.consoleBody}>
          {stdout && <pre className={styles.stdout}>{stdout}</pre>}
          {error && <pre className={styles.stderr}>{error}</pre>}
          {!stdout && !error && <span className={styles.placeholder}>Console output will appear here...</span>}
        </div>
      </div>
    </div>
  );
}
