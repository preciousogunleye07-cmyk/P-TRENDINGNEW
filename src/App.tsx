import React, { useState, useEffect } from 'react';
import Toast from './components/Toast';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import CursorFollower from './components/CursorFollower';
import EditorPanel from './components/EditorPanel';
import BlogCaseStudy from './components/BlogCaseStudy';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { ToastMessage, Project } from './types';
import { getStoredProjects, subscribeToProjectUpdates } from './lib/projectStorage';

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const p = window.location.pathname;
    const h = window.location.hash.replace('#', '');
    if (h.startsWith('/')) return h;
    return p || '/';
  });
  const [projects, setProjects] = useState<Project[]>(getStoredProjects);

  // Sync with browser URL changes (back / forward / direct URL)
  useEffect(() => {
    const handleLocationChange = () => {
      const p = window.location.pathname;
      const h = window.location.hash.replace('#', '');
      const path = h.startsWith('/') ? h : (p || '/');
      setCurrentPath(path);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // Subscribe to live project storage updates
    const unsubscribe = subscribeToProjectUpdates((updated) => {
      setProjects(updated);
    });

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
      unsubscribe();
    };
  }, []);

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toast Queue manager
  const addToast = (text: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);

    // Self destruct toast after 4000ms
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  // Determine active project if on a case study route like /work/:id
  const isCaseStudyRoute = currentPath.startsWith('/work/') && currentPath.length > 6;
  const activeProjectId = isCaseStudyRoute ? currentPath.replace('/work/', '').split('?')[0] : null;
  const activeCaseStudyProject = activeProjectId ? projects.find((p) => p.id === activeProjectId) : null;

  return (
    <div className="bg-[#0C0C0C] text-[#FAF6F0] font-sans antialiased min-h-screen relative overflow-x-hidden selection:bg-white selection:text-stone-950 flex flex-col justify-between">
      {/* Custom elegant cursor follower loop */}
      <CursorFollower />

      {/* Dynamic corner alert notices */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* If route is /editor (Private, hidden from public nav, protected by passcode) */}
      {currentPath === '/editor' ? (
        <EditorPanel
          projects={projects}
          onBackToSite={() => navigateTo('/')}
          onOpenToast={addToast}
          onProjectsChanged={() => setProjects(getStoredProjects())}
        />
      ) : (
        <>
          {/* Header Masthead Navigation with Multi-Page routing */}
          <Header
            currentPath={currentPath}
            onNavigate={navigateTo}
            onOpenToast={addToast}
          />

          {/* Main Multi-Page Route Render */}
          <main className="flex-grow">
            {currentPath === '/' && (
              <HomePage
                projects={projects}
                onNavigate={navigateTo}
                onOpenToast={addToast}
              />
            )}

            {currentPath === '/work' && (
              <WorkPage
                projects={projects}
                onNavigate={navigateTo}
                onOpenToast={addToast}
              />
            )}

            {currentPath === '/about' && (
              <AboutPage onNavigate={navigateTo} />
            )}

            {currentPath === '/contact' && (
              <ContactPage onOpenToast={addToast} />
            )}

            {/* Fallback for unrecognized routes */}
            {currentPath !== '/' &&
              currentPath !== '/work' &&
              currentPath !== '/about' &&
              currentPath !== '/contact' &&
              !isCaseStudyRoute && (
                <HomePage
                  projects={projects}
                  onNavigate={navigateTo}
                  onOpenToast={addToast}
                />
              )}
          </main>

          {/* Full-Page Editorial Blog Case Study Modal / Route */}
          {activeCaseStudyProject && (
            <BlogCaseStudy
              project={activeCaseStudyProject}
              allProjects={projects}
              onClose={() => navigateTo('/work')}
              onSelectProject={(p) => navigateTo(`/work/${p.id}`)}
              onOpenToast={addToast}
              onOpenConsultation={() => navigateTo('/contact')}
            />
          )}

          {/* Global Credentials, copyright & ticking Operations Timezone details */}
          <Footer />
        </>
      )}
    </div>
  );
}
