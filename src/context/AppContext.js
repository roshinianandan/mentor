import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export const CONCEPTS = [
  { key: 'arrays',        label: 'Arrays',        color: 'var(--accent)'  },
  { key: 'recursion',     label: 'Recursion',      color: 'var(--orange)'  },
  { key: 'binary_search', label: 'Binary Search',  color: 'var(--purple)'  },
  { key: 'dp',            label: 'Dynamic Prog.',  color: 'var(--green)'   },
];

const INITIAL_KNOWLEDGE = {
  arrays:        0.70,
  recursion:     0.40,
  binary_search: 0.50,
  dp:            0.30,
};

export function AppProvider({ children }) {
  const [user,        setUser]        = useState(null);
  const [page,        setPage]        = useState('dashboard');
  const [knowledge,   setKnowledge]   = useState(INITIAL_KNOWLEDGE);
  const [submissions, setSubmissions] = useState([]);
  const [toast,       setToast]       = useState(null);

  const showToast = useCallback((msg, icon = '✓') => {
    setToast({ msg, icon });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const login = useCallback((email) => {
    setUser({ email, name: email.split('@')[0] });
    setPage('dashboard');
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setPage('dashboard');
  }, []);

  const updateKnowledge = useCallback((conceptKey, delta) => {
    setKnowledge(prev => ({
      ...prev,
      [conceptKey]: Math.min(1, Math.max(0, (prev[conceptKey] ?? 0) + delta)),
    }));
  }, []);

  const addSubmission = useCallback((sub) => {
    setSubmissions(prev => [sub, ...prev].slice(0, 30));
  }, []);

  return (
    <AppContext.Provider value={{
      user, login, logout,
      page, setPage,
      knowledge, updateKnowledge,
      submissions, addSubmission,
      toast, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
