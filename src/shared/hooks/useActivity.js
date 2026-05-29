import { useState, useCallback, useEffect, useRef } from 'react';

export function useActivity(config) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userInputs, setUserInputs] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const timerRef = useRef(null);

  const totalSteps = config?.procedure?.length || 0;

  // Timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (isComplete && timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [isComplete]);

  const nextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
  }, [totalSteps]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback((step) => {
    setCurrentStep(Math.max(0, Math.min(step, totalSteps - 1)));
  }, [totalSteps]);

  const setInput = useCallback((key, value) => {
    setUserInputs(prev => ({ ...prev, [key]: value }));
  }, []);

  const showFeedback = useCallback((message, type = 'info') => {
    setFeedback({ message, type });
    if (type !== 'error') {
      setTimeout(() => setFeedback(null), 4000);
    }
  }, []);

  const completeActivity = useCallback(() => {
    setIsComplete(true);
    clearInterval(timerRef.current);
  }, []);

  const resetActivity = useCallback(() => {
    setCurrentStep(0);
    setUserInputs({});
    setFeedback(null);
    setIsComplete(false);
    setAttempts(prev => prev + 1);
    setTimeSpent(0);
    timerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
  }, []);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return {
    currentStep,
    totalSteps,
    userInputs,
    feedback,
    isComplete,
    attempts,
    timeSpent,
    formattedTime: formatTime(timeSpent),
    nextStep,
    prevStep,
    goToStep,
    setInput,
    showFeedback,
    completeActivity,
    resetActivity,
  };
}
