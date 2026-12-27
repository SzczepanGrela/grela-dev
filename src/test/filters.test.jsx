import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { ProjectList } from '../components/sections/ProjectList';

function renderWithProvider(ui) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe('Project filtering and faceted search', () => {
  it('renders the featured projects initially', () => {
    renderWithProvider(
      <ProjectList />
    );

    expect(screen.getByRole('heading', { name: /MovieRAG/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /NetFilmx/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Smakosz' })).toBeInTheDocument();
  });

  it('filters projects by text query', () => {
    renderWithProvider(
      <ProjectList />
    );

    const input = screen.getByPlaceholderText(/Search projects/i);
    fireEvent.change(input, { target: { value: 'NetFilmx' } });

    expect(screen.getByRole('heading', { name: /NetFilmx/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /MovieRAG/i })).not.toBeInTheDocument();

    // Clear search
    const clearBtn = screen.getByText(/Clear filters/i);
    fireEvent.click(clearBtn);

    expect(screen.getByRole('heading', { name: /MovieRAG/i })).toBeInTheDocument();
  });

  it('shows no results message when search query has no match', () => {
    renderWithProvider(
      <ProjectList />
    );

    const input = screen.getByPlaceholderText(/Search projects/i);
    fireEvent.change(input, { target: { value: 'xyznonexistent123' } });

    expect(screen.getByText(/No projects match these filters./i)).toBeInTheDocument();
  });
});
