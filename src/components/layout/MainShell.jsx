import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAppContext } from '../../shared/context/AppContext';
import './MainShell.css';

export default function MainShell({ children }) {
  const { state } = useAppContext();
  const { sidebarOpen } = state;

  return (
    <div className="shell">
      <Header />
      <Sidebar />
      <main className={`shell__content ${sidebarOpen ? 'shell__content--shifted' : ''}`}>
        <div className="shell__inner">
          {children}
        </div>
      </main>
    </div>
  );
}
