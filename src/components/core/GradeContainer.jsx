import React, { useMemo } from 'react';
import { useAppContext } from '../../shared/context/AppContext';
import curriculum from '../../activities/curriculum.json';
import {
  Clock,
  Zap,
  Monitor,
  HandMetal,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import './GradeContainer.css';

export default function GradeContainer() {
  const { state, dispatch } = useAppContext();
  const { selectedGrade, completedActivities } = state;

  const gradeData = curriculum.grades[selectedGrade];

  // Dynamically load the grade config
  const [gradeConfig, setGradeConfig] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!selectedGrade) return;
    setLoading(true);

    // Dynamic import of grade config
    import(`../../activities/grade${selectedGrade}/config.json`)
      .then((module) => {
        setGradeConfig(module.default || module);
        setLoading(false);
      })
      .catch(() => {
        setGradeConfig(null);
        setLoading(false);
      });
  }, [selectedGrade]);

  const activities = useMemo(() => {
    if (!gradeConfig?.modules) return [];
    return gradeConfig.modules.flatMap(m => m.activities || []);
  }, [gradeConfig]);

  if (!gradeData) {
    return (
      <div className="grade-container__empty">
        <Sparkles size={48} />
        <h2>Select a Grade</h2>
        <p>Choose a grade from the sidebar to explore activities.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grade-container__loading">
        <div className="grade-container__spinner" />
        <span>Loading Grade {selectedGrade}...</span>
      </div>
    );
  }

  const completedCount = activities.filter(a =>
    completedActivities.includes(a.id)
  ).length;

  return (
    <div className="grade-container">
      {/* Grade Hero */}
      <div
        className="grade-hero"
        style={{ '--grade-accent': gradeData.color }}
      >
        <div className="grade-hero__content">
          <div className="grade-hero__badge" style={{ background: gradeData.color }}>
            Grade {selectedGrade}
          </div>
          <h2 className="grade-hero__title">{gradeData.gradeName}</h2>
          <p className="grade-hero__desc">{gradeData.description}</p>
          <div className="grade-hero__stats">
            <div className="grade-hero__stat">
              <Zap size={16} />
              <span>{gradeData.totalActivities} Activities</span>
            </div>
            <div className="grade-hero__stat">
              <CheckCircle2 size={16} />
              <span>{completedCount} Completed</span>
            </div>
            <div className="grade-hero__stat">
              <span className="grade-hero__level">{gradeData.level}</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="grade-hero__progress">
            <div
              className="grade-hero__progress-fill"
              style={{
                width: `${gradeData.totalActivities > 0 ? (completedCount / gradeData.totalActivities) * 100 : 0}%`,
                background: gradeData.color,
              }}
            />
          </div>
        </div>
        <div
          className="grade-hero__glow"
          style={{ background: gradeData.color }}
        />
      </div>

      {/* Modules */}
      {gradeConfig?.modules?.map((mod) => (
        <div key={mod.moduleId} className="grade-module">
          <h3 className="grade-module__title">{mod.moduleName}</h3>
          {mod.description && (
            <p className="grade-module__desc">{mod.description}</p>
          )}

          <div className="grade-activities-grid">
            {(mod.activities || []).map((activity) => {
              const isCompleted = completedActivities.includes(activity.id);
              return (
                <button
                  key={activity.id}
                  className={`activity-card ${isCompleted ? 'activity-card--completed' : ''}`}
                  onClick={() => dispatch({ type: 'SET_ACTIVITY', payload: activity })}
                  style={{ '--grade-accent': gradeData.color }}
                >
                  <div className="activity-card__number" style={{ background: gradeData.color }}>
                    {activity.number}
                  </div>
                  <div className="activity-card__body">
                    <h4 className="activity-card__title">{activity.title}</h4>
                    <div className="activity-card__meta">
                      <span className="activity-card__concept">
                        <Zap size={12} />
                        {activity.concept}
                      </span>
                      <span className="activity-card__duration">
                        <Clock size={12} />
                        {activity.duration}
                      </span>
                    </div>
                    <div className="activity-card__tags">
                      <span className={`activity-card__tag activity-card__tag--${activity.category}`}>
                        {activity.category === 'unplugged' ? (
                          <><HandMetal size={11} /> Unplugged</>
                        ) : (
                          <><Monitor size={11} /> Computer</>
                        )}
                      </span>
                      <span className="activity-card__tag">{activity.difficulty}</span>
                    </div>
                  </div>
                  <div className="activity-card__arrow">
                    {isCompleted ? (
                      <CheckCircle2 size={20} className="activity-card__check" />
                    ) : (
                      <ArrowRight size={18} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {activities.length === 0 && !loading && (
        <div className="grade-container__coming-soon">
          <Sparkles size={40} />
          <h3>Coming Soon</h3>
          <p>Activities for Grade {selectedGrade} are being prepared. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
