import React from 'react';
import Sidebar from './Sidebar';
import { useApp } from '../context/AppContext';
import Dashboard from '../pages/Dashboard';
import CodeEditorPage from '../pages/CodeEditorPage';
import ProfilePage from '../pages/ProfilePage';

export default function AppShell() {
  const { page } = useApp();
  return (
    <div className="d-flex">
      <Sidebar />
      <main className="main-content flex-grow-1">
        {page === 'dashboard' && <Dashboard />}
        {page === 'editor'    && <CodeEditorPage />}
        {page === 'profile'   && <ProfilePage />}
      </main>
    </div>
  );
}
