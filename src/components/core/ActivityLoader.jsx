import React, { Suspense } from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

/**
 * ActivityLoader
 * 
 * Dynamically imports and renders an activity component based on grade number
 * and the component path from the activity config.
 * 
 * Uses React.lazy with Suspense for code-splitting — each activity is loaded
 * only when needed, keeping the initial bundle size small.
 */

// Cache for lazily-loaded components to prevent re-creation on re-renders
const componentCache = new Map();

function getActivityComponent(gradeNumber, componentName) {
  const cacheKey = `grade${gradeNumber}/${componentName}`;
  
  if (!componentCache.has(cacheKey)) {
    const LazyComponent = React.lazy(() => {
      // Vite dynamic import — resolves to the correct grade folder
      return import(`../../activities/grade${gradeNumber}/${componentName}.jsx`);
    });
    componentCache.set(cacheKey, LazyComponent);
  }

  return componentCache.get(cacheKey);
}

export default function ActivityLoader({ gradeNumber, activity }) {
  if (!gradeNumber || !activity) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
        <p>No activity selected.</p>
      </div>
    );
  }

  // Extract component name from componentPath (e.g., "./Activity1" -> "Activity1")
  const componentName = activity.componentPath
    ? activity.componentPath.replace('./', '').replace('.jsx', '')
    : `Activity${activity.number}`;

  const ActivityComponent = getActivityComponent(gradeNumber, componentName);

  return (
    <Suspense fallback={<LoadingSpinner message={`Loading ${activity.title}...`} />}>
      <ActivityComponent />
    </Suspense>
  );
}
