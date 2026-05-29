import React from 'react';
import { useAppContext } from '../../shared/context/AppContext';
import {
  Sun,
  Moon,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
  Home,
} from 'lucide-react';
import './Header.css';

export default function Header() {
  const { state, dispatch } = useAppContext();
  const { theme, sidebarOpen, selectedGrade, selectedActivity, currentView } = state;

  return (
    <header className="header">
      <div className="header__left">
        <div className="header__brand" onClick={() => dispatch({ type: 'GO_HOME' })}>
          <img src="/logo.png" alt="We Guide Logo" className="header__brand-logo-img" />
        </div>

        <button
          className="header__menu-btn"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="header__breadcrumb">
        {selectedGrade && (
          <>
            <button
              className="header__breadcrumb-item"
              onClick={() => dispatch({ type: 'GO_HOME' })}
            >
              <Home size={14} />
              <span>Home</span>
            </button>
            <ChevronRight size={14} className="header__breadcrumb-sep" />
            <button
              className="header__breadcrumb-item header__breadcrumb-item--active"
              onClick={() => dispatch({ type: 'CLEAR_ACTIVITY' })}
            >
              Grade {selectedGrade}
            </button>
            {selectedActivity && (
              <>
                <ChevronRight size={14} className="header__breadcrumb-sep" />
                <span className="header__breadcrumb-item header__breadcrumb-item--current">
                  {selectedActivity.title}
                </span>
              </>
            )}
          </>
        )}
      </div>

      <div className="header__right">
        <div className="header__progress-pill">
          <span className="header__progress-count">
            {state.completedActivities.length}
          </span>
          <span className="header__progress-label">completed</span>
        </div>

        <button
          className="header__theme-btn"
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
