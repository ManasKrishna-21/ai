import React from 'react';
import { useAppContext } from '../../shared/context/AppContext';
import { useProgress } from '../../shared/hooks/useProgress';
import curriculum from '../../activities/curriculum.json';
import {
  ArrowLeft,
  RotateCcw,
  Lightbulb,
  CheckCircle,
  Clock,
  Zap,
  Target,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import './ActivityWrapper.css';

/**
 * ActivityWrapper
 * 
 * Standard chrome/layout wrapping every activity.
 * Provides: header (title, concept, duration), controls (back, reset, hint, complete),
 * and a bottom section showing the programming concept highlight.
 */
export default function ActivityWrapper({ children, config }) {
  const { state, dispatch } = useAppContext();
  const { selectedGrade, selectedActivity } = state;
  const { progress, markComplete, resetProgress, recordHint } = useProgress(config?.id);

  const gradeData = curriculum.grades[selectedGrade];
  const [showHint, setShowHint] = React.useState(false);
  const [currentHintIndex, setCurrentHintIndex] = React.useState(0);

  const hints = config?.hints || [];

  const handleShowHint = () => {
    setShowHint(true);
    recordHint(currentHintIndex);
  };

  const handleNextHint = () => {
    const next = Math.min(currentHintIndex + 1, hints.length - 1);
    setCurrentHintIndex(next);
    recordHint(next);
  };

  const handlePrevHint = () => {
    setCurrentHintIndex(prev => Math.max(prev - 1, 0));
  };

  const handleComplete = () => {
    markComplete();
  };

  const handleReset = () => {
    resetProgress();
    setShowHint(false);
    setCurrentHintIndex(0);
  };

  const isComplete = progress?.isComplete;

  return (
    <div className="activity-wrapper">
      {/* ---------- Top Bar ---------- */}
      <div className="aw-topbar">
        <button
          className="aw-back-btn"
          onClick={() => dispatch({ type: 'CLEAR_ACTIVITY' })}
        >
          <ArrowLeft size={18} />
          <span>Back to Activities</span>
        </button>
      </div>

      {/* ---------- Header ---------- */}
      <div
        className="aw-header"
        style={{ '--grade-accent': gradeData?.color || '#6366f1' }}
      >
        <div className="aw-header__left">
          <div className="aw-header__badge" style={{ background: gradeData?.color }}>
            Activity {config?.activityNumber || selectedActivity?.number}
          </div>
          <h2 className="aw-header__title">
            {config?.title || selectedActivity?.title}
          </h2>
          {config?.objective && (
            <p className="aw-header__objective">
              <Target size={14} />
              {config.objective}
            </p>
          )}
        </div>
        <div className="aw-header__right">
          <div className="aw-header__meta-item">
            <Clock size={15} />
            <span>{config?.duration || selectedActivity?.duration}</span>
          </div>
          <div className="aw-header__meta-item aw-header__meta-item--concept">
            <Zap size={15} />
            <span>{config?.programmingConcept || selectedActivity?.concept}</span>
          </div>
          {isComplete && (
            <div className="aw-header__complete-badge">
              <Trophy size={15} />
              <span>Completed!</span>
            </div>
          )}
        </div>
      </div>

      {/* ---------- Materials ---------- */}
      {config?.propsRequired && config.propsRequired.length > 0 && (
        <div className="aw-materials">
          <h4 className="aw-materials__title">📦 Materials Needed</h4>
          <div className="aw-materials__list">
            {config.propsRequired.map((item, i) => (
              <span key={i} className="aw-materials__item">{item}</span>
            ))}
          </div>
        </div>
      )}

      {/* ---------- Activity Content ---------- */}
      <div className="aw-content">
        {children}
      </div>

      {/* ---------- Hint Panel ---------- */}
      {hints.length > 0 && showHint && (
        <div className="aw-hint-panel">
          <div className="aw-hint-panel__header">
            <Lightbulb size={16} />
            <span>Hint {currentHintIndex + 1} of {hints.length}</span>
          </div>
          <p className="aw-hint-panel__text">{hints[currentHintIndex]}</p>
          <div className="aw-hint-panel__nav">
            <button
              onClick={handlePrevHint}
              disabled={currentHintIndex === 0}
              className="aw-hint-nav-btn"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <button
              onClick={handleNextHint}
              disabled={currentHintIndex === hints.length - 1}
              className="aw-hint-nav-btn"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ---------- Controls ---------- */}
      <div className="aw-controls">
        <button className="aw-ctrl-btn aw-ctrl-btn--secondary" onClick={handleReset}>
          <RotateCcw size={16} />
          Reset
        </button>

        {hints.length > 0 && !showHint && (
          <button className="aw-ctrl-btn aw-ctrl-btn--hint" onClick={handleShowHint}>
            <Lightbulb size={16} />
            Need a Hint?
          </button>
        )}

        {!isComplete && (
          <button className="aw-ctrl-btn aw-ctrl-btn--primary" onClick={handleComplete}>
            <CheckCircle size={16} />
            Mark Complete
          </button>
        )}
      </div>

      {/* ---------- Concept Highlight ---------- */}
      {config?.programmingConcept && (
        <div className="aw-concept">
          <div className="aw-concept__icon">💡</div>
          <div className="aw-concept__body">
            <h4 className="aw-concept__title">Programming Concept: {config.programmingConcept}</h4>
            <p className="aw-concept__desc">
              {config.programmingConcept === 'Algorithm & Precision'
                ? 'An algorithm is a set of step-by-step instructions to complete a task. Just like making a sandwich, computers need every step to be clear and in the right order. If a step is missing, the result may be wrong!'
                : `This activity teaches the concept of "${config.programmingConcept}" through hands-on practice.`
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
