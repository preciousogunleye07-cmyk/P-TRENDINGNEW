import { Project } from '../types';
import { portfolioProjects } from '../data';

const STORAGE_KEY = 'p_trending_portfolio_projects_v7';
const LEGACY_KEYS = [
  'p_trending_portfolio_projects',
  'p_trending_portfolio_projects_v2',
  'p_trending_portfolio_projects_v3',
  'p_trending_portfolio_projects_v4',
  'p_trending_portfolio_projects_v5',
  'p_trending_portfolio_projects_v6',
];
const EVENT_NAME = 'portfolio-projects-updated';

const clearLegacyStorage = () => {
  try {
    for (const key of LEGACY_KEYS) {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access restrictions
  }
};

export const getStoredProjects = (): Project[] => {
  try {
    clearLegacyStorage();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return portfolioProjects;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return portfolioProjects;
  } catch {
    return portfolioProjects;
  }
};

export const saveProjects = (projects: Project[]): void => {
  try {
    clearLegacyStorage();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: projects }));
  } catch (err) {
    console.error('Error saving projects to storage:', err);
  }
};

export const addProject = (projectData: Omit<Project, 'id'> & { id?: string }): Project => {
  const current = getStoredProjects();
  const id = projectData.id && projectData.id.trim()
    ? projectData.id.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-')
    : `project-${Date.now()}`;

  const newProject: Project = {
    ...projectData,
    id,
    deliverables: projectData.deliverables?.length ? projectData.deliverables : [],
    metrics: projectData.metrics?.length ? projectData.metrics : undefined,
    client: projectData.client || 'Personal product',
    year: projectData.year || `${new Date().getFullYear()}`,
  };

  const updated = [newProject, ...current];
  saveProjects(updated);
  return newProject;
};

export const updateProject = (id: string, updatedFields: Partial<Project>): Project | null => {
  const current = getStoredProjects();
  const index = current.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const updatedProject: Project = {
    ...current[index],
    ...updatedFields,
    id, // Keep ID stable
  };

  current[index] = updatedProject;
  saveProjects([...current]);
  return updatedProject;
};

export const deleteProject = (id: string): boolean => {
  const current = getStoredProjects();
  const filtered = current.filter((p) => p.id !== id);
  if (filtered.length === current.length) return false;
  saveProjects(filtered);
  return true;
};

export const resetToDefaults = (): Project[] => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioProjects));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: portfolioProjects }));
    return portfolioProjects;
  } catch (err) {
    console.error('Error resetting projects:', err);
    return portfolioProjects;
  }
};

export const subscribeToProjectUpdates = (callback: (projects: Project[]) => void) => {
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<Project[]>;
    if (customEvent.detail) {
      callback(customEvent.detail);
    } else {
      callback(getStoredProjects());
    }
  };

  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
};
