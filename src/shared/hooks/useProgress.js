import { useState, useCallback, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

// Storage adapter - swap this with API calls for backend integration
const storageAdapter = {
  async getProgress(activityId) {
    const data = localStorage.getItem(`weguide-activity-${activityId}`);
    return data ? JSON.parse(data) : null;
  },
  async saveProgress(activityId, progressData) {
    localStorage.setItem(`weguide-activity-${activityId}`, JSON.stringify({
      ...progressData,
      lastUpdated: new Date().toISOString()
    }));
  },
  async clearProgress(activityId) {
    localStorage.removeItem(`weguide-activity-${activityId}`);
  },
  async getAllProgress() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('weguide-activity-'));
    const progress = {};
    keys.forEach(key => {
      const id = key.replace('weguide-activity-', '');
      try { progress[id] = JSON.parse(localStorage.getItem(key)); } catch(e) {}
    });
    return progress;
  }
};

export function useProgress(activityId) {
  const { dispatch } = useAppContext();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!activityId) return;
    setLoading(true);
    storageAdapter.getProgress(activityId).then(data => {
      setProgress(data || { currentStep: 0, score: 0, attempts: 0, isComplete: false, hintsUsed: [] });
      setLoading(false);
    });
  }, [activityId]);

  const updateProgress = useCallback(async (updates) => {
    const newProgress = { ...progress, ...updates };
    setProgress(newProgress);
    await storageAdapter.saveProgress(activityId, newProgress);
  }, [activityId, progress]);

  const markComplete = useCallback(async () => {
    await updateProgress({ isComplete: true, completedAt: new Date().toISOString() });
    dispatch({ type: 'COMPLETE_ACTIVITY', payload: activityId });
  }, [activityId, updateProgress, dispatch]);

  const resetProgress = useCallback(async () => {
    const fresh = { currentStep: 0, score: 0, attempts: 0, isComplete: false, hintsUsed: [] };
    setProgress(fresh);
    await storageAdapter.clearProgress(activityId);
  }, [activityId]);

  const recordHint = useCallback(async (hintIndex) => {
    const hintsUsed = [...(progress?.hintsUsed || [])];
    if (!hintsUsed.includes(hintIndex)) {
      hintsUsed.push(hintIndex);
      await updateProgress({ hintsUsed });
    }
  }, [progress, updateProgress]);

  return { progress, loading, updateProgress, markComplete, resetProgress, recordHint };
}

export { storageAdapter };
