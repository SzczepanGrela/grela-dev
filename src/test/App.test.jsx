import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { App } from '../App';

describe('App component', () => {
  beforeEach(() => {
    window.location.hash = '';
    localStorage.clear();
  });

  it('renders landing page with hero, navigation, projects, and skills', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Szczepan Grela' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Backend in Python and C#' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /MovieRAG/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
  });

  it('toggles language between English and Polish', () => {
    render(<App />);

    // Default is English
    expect(screen.getByRole('button', { name: /switch language to english/i })).toBeInTheDocument();

    // Switch to Polish
    const plBtn = screen.getByRole('button', { name: /przełącz język na polski/i });
    fireEvent.click(plBtn);

    // Polish content should appear
    expect(screen.getByRole('heading', { name: 'Backend w Pythonie i C#' })).toBeInTheDocument();

    // Switch back to English
    const enBtn = screen.getByRole('button', { name: /switch language to english/i });
    fireEvent.click(enBtn);
    expect(screen.getByRole('heading', { name: 'Backend in Python and C#' })).toBeInTheDocument();
  });

  it('toggles theme between dark and light mode', () => {
    render(<App />);

    const lightBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(lightBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.body.getAttribute('data-theme')).toBe('light');

    const darkBtn = screen.getByRole('button', { name: /switch to dark theme/i });
    fireEvent.click(darkBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');
  });

  it('navigates to project detail via hash change and returns to home', async () => {
    render(<App />);

    // Trigger hashchange to project detail
    act(() => {
      window.location.hash = '#project-movie-rag';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    const matches = await screen.findAllByText(/My contribution/i);
    expect(matches.length).toBeGreaterThan(0);
    const backLink = screen.getByRole('link', { name: 'Back to projects' });
    expect(backLink).toHaveAttribute('href', '#work');

    act(() => {
      window.location.hash = '#work';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('heading', { name: 'Selected work' })).toHaveFocus();
  });

  it('renders 404 not-found view when navigating to an unknown project hash', async () => {
    render(<App />);

    act(() => {
      window.location.hash = '#project-nonexistent-project';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(await screen.findByRole('heading', { name: 'Project not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to projects' })).toHaveAttribute('href', '#work');
  });
});
