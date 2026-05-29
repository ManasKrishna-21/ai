import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const initialState = {
  selectedGrade: null,
  selectedModule: null,
  selectedActivity: null,
  theme: 'dark',
  sidebarOpen: true,
  completedActivities: [],
  currentView: 'grades', // 'grades' | 'activities' | 'activity'
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_GRADE':
      return { ...state, selectedGrade: action.payload, selectedModule: null, selectedActivity: null, currentView: 'activities' };
    case 'SET_MODULE':
      return { ...state, selectedModule: action.payload };
    case 'SET_ACTIVITY':
      return { ...state, selectedActivity: action.payload, currentView: 'activity' };
    case 'CLEAR_ACTIVITY':
      return { ...state, selectedActivity: null, currentView: 'activities' };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_SIDEBAR':
      return { ...state, sidebarOpen: action.payload };
    case 'COMPLETE_ACTIVITY':
      if (state.completedActivities.includes(action.payload)) return state;
      return { ...state, completedActivities: [...state.completedActivities, action.payload] };
    case 'LOAD_PROGRESS':
      return { ...state, completedActivities: action.payload };
    case 'GO_HOME':
      return { ...state, selectedGrade: null, selectedModule: null, selectedActivity: null, currentView: 'grades' };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Persist theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('weguide-theme', state.theme);
  }, [state.theme]);

  // Load theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('weguide-theme');
    if (savedTheme && savedTheme !== state.theme) {
      dispatch({ type: 'TOGGLE_THEME' });
    }
  }, []);

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem('weguide-progress');
    if (saved) {
      try {
        dispatch({ type: 'LOAD_PROGRESS', payload: JSON.parse(saved) });
      } catch (e) { /* ignore corrupt data */ }
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('weguide-progress', JSON.stringify(state.completedActivities));
  }, [state.completedActivities]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}

export default AppContext;
