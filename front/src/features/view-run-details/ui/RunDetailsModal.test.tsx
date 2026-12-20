import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { createRun } from '@/test/fixtures';
import { RunDetailsModal } from './RunDetailsModal';

describe('RunDetailsModal', () => {
  it('renders run details, result and logs', () => {
    const run = createRun();
    render(<RunDetailsModal run={run} onClose={vi.fn()} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: run.name })).toBeInTheDocument();
    expect(screen.getByText(run.id)).toBeInTheDocument();
    expect(screen.getByText(run.repository)).toBeInTheDocument();
    expect(screen.getByText(run.branch)).toBeInTheDocument();
    expect(screen.getByText('2m 22s')).toBeInTheDocument();
    expect(screen.getByText(run.result!)).toBeInTheDocument();
    expect(screen.getByLabelText(/execution logs/i)).toHaveTextContent(
      'Deployment successful!',
    );
    expect(screen.getByText(`${run.logs.length} lines`)).toBeInTheDocument();
  });

  it('shows fallbacks when duration, result and logs are missing', () => {
    const run = createRun({
      durationSeconds: undefined,
      result: undefined,
      logs: [],
    });

    render(<RunDetailsModal run={run} onClose={vi.fn()} />);

    expect(screen.getByText('In progress / not available')).toBeInTheDocument();
    expect(screen.getByText('No logs available yet.')).toBeInTheDocument();
    expect(screen.getByText('0 lines')).toBeInTheDocument();
    expect(screen.queryByText('Result')).not.toBeInTheDocument();
  });

  it('focuses the close button on open', () => {
    render(<RunDetailsModal run={createRun()} onClose={vi.fn()} />);

    expect(screen.getByRole('button', { name: /back to runs/i })).toHaveFocus();
  });

  it('calls onClose from the back button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<RunDetailsModal run={createRun()} onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /back to runs/i }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose on backdrop click but not on content click', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const run = createRun();
    render(<RunDetailsModal run={run} onClose={onClose} />);

    await user.click(screen.getByRole('heading', { name: run.name }));
    expect(onClose).not.toHaveBeenCalled();

    await user.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
