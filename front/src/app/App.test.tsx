import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchRunsApiMock } from '@/entities/run/api/runsApi';
import { createRun } from '@/test/fixtures';
import { App } from './App';

vi.mock('@/entities/run/api/runsApi', () => ({
  fetchRunsApiMock: vi.fn(),
}));

const mockedFetch = vi.mocked(fetchRunsApiMock);

describe('App', () => {
  beforeEach(() => {
    mockedFetch.mockReset();
    mockedFetch.mockResolvedValue([createRun()]);
  });

  it('renders the header, runs page and footer', async () => {
    render(<App />);

    expect(screen.getByText('Runforge')).toBeInTheDocument();
    expect(screen.getByText('Control plane online')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Inspect every run.' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Runforge control plane')).toBeInTheDocument();

    expect(await screen.findByText('Deploy to Production')).toBeInTheDocument();
  });
});
