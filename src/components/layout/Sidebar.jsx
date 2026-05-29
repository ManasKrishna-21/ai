import React, { useMemo } from 'react';
import { useAppContext } from '../../shared/context/AppContext';
import curriculum from '../../activities/curriculum.json';
import {
  Blocks,
  Binary,
  Bot,
  Cpu,
  TreePine,
  Code,
  BarChart3,
  Eye,
  Wifi,
  Brain,
  ChevronRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import './Sidebar.css';

const iconMap = {
  Blocks, Binary, Bot, Cpu, TreePine,
  Code, BarChart3, Eye, Wifi, Brain,
};

export default function Sidebar() {
  const { state, dispatch } = useAppContext();
  const { sidebarOpen, selectedGrade, completedActivities } = state;

  const grades = useMemo(() => {
    return Object.entries(curriculum.grades).map(([num, data]) => ({
      number: parseInt(num, 10),
      ...data,
    }));
  }, []);

  const getCompletedCount = (gradeNum) => {
    return completedActivities.filter(id => id.startsWith(`grade${gradeNum}_`)).length;
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => dispatch({ type: 'SET_SIDEBAR', payload: false })}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar--open' : 'sidebar--collapsed'}`}>
        <div className="sidebar__header">
          <BookOpen size={18} />
          <span className="sidebar__label">Curriculum</span>
          <span className="sidebar__badge sidebar__label">{curriculum.totalActivities} Activities</span>
        </div>

        <nav className="sidebar__nav">
          {grades.map((grade) => {
            const IconComponent = iconMap[grade.icon] || BookOpen;
            const completedCount = getCompletedCount(grade.number);
            const isSelected = selectedGrade === grade.number;
            const progress = grade.totalActivities > 0
              ? Math.round((completedCount / grade.totalActivities) * 100)
              : 0;

            return (
              <button
                key={grade.number}
                className={`sidebar__grade-btn ${isSelected ? 'sidebar__grade-btn--active' : ''}`}
                onClick={() => dispatch({ type: 'SET_GRADE', payload: grade.number })}
                style={{ '--grade-color': grade.color }}
              >
                <div className="sidebar__grade-icon" style={{ background: grade.color }}>
                  <IconComponent size={18} />
                </div>

                <div className="sidebar__grade-info sidebar__label">
                  <div className="sidebar__grade-name">
                    {grade.gradeName}
                    {completedCount === grade.totalActivities && grade.totalActivities > 0 && (
                      <CheckCircle2 size={14} className="sidebar__check" />
                    )}
                  </div>
                  <div className="sidebar__grade-meta">
                    <span>{grade.level}</span>
                    <span className="sidebar__dot">·</span>
                    <span>{grade.totalActivities} activities</span>
                  </div>
                  {completedCount > 0 && (
                    <div className="sidebar__progress-bar">
                      <div
                        className="sidebar__progress-fill"
                        style={{ width: `${progress}%`, background: grade.color }}
                      />
                    </div>
                  )}
                </div>

                <ChevronRight size={16} className="sidebar__chevron sidebar__label" />
              </button>
            );
          })}
        </nav>

        <div className="sidebar__footer sidebar__label">
          <div className="sidebar__footer-text">
            <span className="sidebar__footer-version">v{curriculum.version}</span>
            <span>© SAR Eduventures</span>
          </div>
        </div>
      </aside>
    </>
  );
}
