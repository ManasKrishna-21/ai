import React from 'react';
import { AppProvider, useAppContext } from './shared/context/AppContext';
import MainShell from './components/layout/MainShell';
import GradeContainer from './components/core/GradeContainer';
import ActivityLoader from './components/core/ActivityLoader';
import ActivityWrapper from './components/core/ActivityWrapper';
import Login from './components/core/Login';
import curriculum from './activities/curriculum.json';
import {
  Sparkles,
  GraduationCap,
  BookOpen,
  Rocket,
  Star,
} from 'lucide-react';
import './styles/global.css';
import './styles/responsive.css';
import './App.css';

/* ============================================
   Home Page — Grade Selection Grid
   ============================================ */
function HomePage() {
  const { dispatch } = useAppContext();
  const grades = Object.entries(curriculum.grades);

  return (
    <div className="home">
      {/* Hero */}
      <div className="home__hero">
        <div className="home__hero-badge">
          <Sparkles size={14} />
          <span>{curriculum.totalActivities}+ Interactive Activities</span>
        </div>
        <h1 className="home__hero-title">
          Explore the World of
          <span className="home__hero-gradient"> Artificial Intelligence</span>
        </h1>
        <p className="home__hero-desc">
          A comprehensive AI curriculum for Grades 1-10. Learn algorithms, coding,
          machine learning, and more through fun, hands-on activities.
        </p>
        <div className="home__hero-stats">
          <div className="home__stat">
            <GraduationCap size={20} />
            <div>
              <strong>10</strong>
              <span>Grades</span>
            </div>
          </div>
          <div className="home__stat">
            <BookOpen size={20} />
            <div>
              <strong>{curriculum.totalActivities}</strong>
              <span>Activities</span>
            </div>
          </div>
          <div className="home__stat">
            <Rocket size={20} />
            <div>
              <strong>4</strong>
              <span>Levels</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grade Grid */}
      <div className="home__grid">
        {grades.map(([num, grade]) => (
          <button
            key={num}
            className="home__grade-card"
            onClick={() => dispatch({ type: 'SET_GRADE', payload: parseInt(num, 10) })}
            style={{ '--card-accent': grade.color }}
          >
            <div className="home__grade-accent" style={{ background: grade.color }} />
            <div className="home__grade-number" style={{ background: grade.color }}>
              {num}
            </div>
            <h3 className="home__grade-name">{grade.gradeName}</h3>
            <p className="home__grade-desc">{grade.description}</p>
            <div className="home__grade-footer">
              <span className="home__grade-level">{grade.level}</span>
              <span className="home__grade-count">
                <Star size={12} /> {grade.totalActivities} activities
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================
   Activity View — Loads individual activity
   ============================================ */
function ActivityView() {
  const { state } = useAppContext();
  const { selectedGrade, selectedActivity } = state;

  // Try to load the activity-specific config
  const [activityConfig, setActivityConfig] = React.useState(null);

  React.useEffect(() => {
    if (!selectedGrade || !selectedActivity) return;

    const configPath = selectedActivity.configPath;
    if (configPath) {
      const configName = configPath.replace('./', '').replace('.json', '');
      import(`./activities/grade${selectedGrade}/${configName}.json`)
        .then((module) => setActivityConfig(module.default || module))
        .catch(() => setActivityConfig(null));
    }
  }, [selectedGrade, selectedActivity]);

  return (
    <ActivityWrapper config={activityConfig}>
      <ActivityLoader
        gradeNumber={selectedGrade}
        activity={selectedActivity}
      />
    </ActivityWrapper>
  );
}

/* ============================================
   Main App Router
   ============================================ */
function AppContent() {
  const { state } = useAppContext();
  const { currentView } = state;

  return (
    <MainShell>
      {currentView === 'grades' && <HomePage />}
      {currentView === 'activities' && <GradeContainer />}
      {currentView === 'activity' && <ActivityView />}
    </MainShell>
  );
}

function AppContentWithAuth() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(
    () => sessionStorage.getItem('weguide_auth') === 'true'
  );

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return <AppContent />;
}

export default function App() {
  return (
    <AppProvider>
      <AppContentWithAuth />
    </AppProvider>
  );
}
