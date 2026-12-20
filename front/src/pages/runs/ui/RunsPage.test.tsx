import { act } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Run } from '@/entities/run/model/types';
import { fetchRunsApiMock } from '@/entities/run/api/runsApi';
import { createRun } from '@/test/fixtures';
import { RunsPage } from './RunsPage';

vi.mock('@/entities/run/api/runsApi', () => ({
  fetchRunsApiMock: vi.fn(),
}));

const mockedFetch = vi.mocked(fetchRunsApiMock);

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const runs: Run[] = [
  createRun({ id: 'run_1', name: 'Deploy to Production', status: 'succeeded' }),
  createRun({
    id: 'run_2',
    name: 'E2E Integration Tests',
    repository: 'acme-corp/api-gateway',
    status: 'running',
  }),
  createRun({
    id: 'run_3',
    name: 'Lint & Typecheck',
    repository: 'acme-corp/shared-ui',
    status: 'failed',
  }),
];

describe('RunsPage', () => {
  beforeEach(() => {
    mockedFetch.mockReset();
  });

  it('shows a skeleton while loading, then the runs', async () => {
    const request = deferred<Run[]>();
    mockedFetch.mockReturnValue(request.promise);

    const { container } = render(<RunsPage />);

    expect(screen.getByText('—')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();

    await act(async () => {
      request.resolve(runs);
    });

    expect(await screen.findByText('Deploy to Production')).toBeInTheDocument();
    expect(screen.getByText('3 runs')).toBeInTheDocument();
    expect(screen.queryByText('—')).not.toBeInTheDocument();
  });

  it('filters by search query and status and resets filters', async () => {
    const user = userEvent.setup();
    mockedFetch.mockResolvedValue(runs);

    render(<RunsPage />);
    await screen.findByText('Deploy to Production');

    const search = screen.getByRole('searchbox', { name: /search runs/i });
    await user.type(search, 'deploy');

    expect(screen.getByText('Deploy to Production')).toBeInTheDocument();
    expect(screen.queryByText('E2E Integration Tests')).not.toBeInTheDocument();
    expect(screen.getByText('1 run')).toBeInTheDocument();

    await user.clear(search);
    await user.click(screen.getByRole('button', { name: 'Failed' }));

    expect(screen.getByText('Lint & Typecheck')).toBeInTheDocument();
    expect(screen.queryByText('Deploy to Production')).not.toBeInTheDocument();

    await user.type(search, 'zzz');
    expect(
      screen.getByRole('heading', { name: 'No runs match your filters' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset filters' }));

    expect(search).toHaveValue('');
    expect(screen.getByText('Deploy to Production')).toBeInTheDocument();
    expect(screen.getByText('E2E Integration Tests')).toBeInTheDocument();
    expect(screen.getByText('Lint & Typecheck')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('opens run details and closes them with Escape', async () => {
    const user = userEvent.setup();
    mockedFetch.mockResolvedValue(runs);

    render(<RunsPage />);
    await screen.findByText('Deploy to Production');

    await user.click(
      screen.getByRole('button', { name: /open run details for deploy/i }),
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('https://acme-corp.com (v2.14.0)')).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows an error and retries the request', async () => {
    const user = userEvent.setup();
    mockedFetch
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(runs);

    render(<RunsPage />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Could not load runs');
    expect(alert).toHaveTextContent('Network down');

    await user.click(screen.getByRole('button', { name: 'Retry request' }));

    expect(await screen.findByText('Deploy to Production')).toBeInTheDocument();
    expect(mockedFetch).toHaveBeenCalledTimes(2);
  });

  it('falls back to a generic error message for non-Error rejections', async () => {
    mockedFetch.mockRejectedValueOnce('boom');

    render(<RunsPage />);

    expect(
      await screen.findByText('Unable to load runs. Please try again.'),
    ).toBeInTheDocument();
  });

  it('shows the empty state and can refresh', async () => {
    const user = userEvent.setup();
    mockedFetch.mockResolvedValue([]);

    render(<RunsPage />);

    expect(await screen.findByText('No runs yet')).toBeInTheDocument();
    expect(screen.getByText('0 runs')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Refresh runs' }));

    await waitFor(() => expect(mockedFetch).toHaveBeenCalledTimes(2));
  });
});
