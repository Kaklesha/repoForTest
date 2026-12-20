import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StatePanel } from './StatePanel';

describe('StatePanel', () => {
  it('renders eyebrow, title and description with polite status role', () => {
    render(
      <StatePanel
        eyebrow="No results"
        title="Nothing here"
        description="Adjust your filters."
      />,
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('No results')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nothing here' })).toBeInTheDocument();
    expect(screen.getByText('Adjust your filters.')).toBeInTheDocument();
  });

  it('renders an assertive alert for errors', () => {
    render(
      <StatePanel
        tone="error"
        title="Could not load runs"
        description="Network down"
        actionLabel="Retry request"
        onAction={vi.fn()}
      />,
    );

    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
    expect(screen.queryByText('No results')).not.toBeInTheDocument();
  });

  it('calls the action handler', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <StatePanel title="Empty" actionLabel="Refresh runs" onAction={onAction} />,
    );

    await user.click(screen.getByRole('button', { name: 'Refresh runs' }));

    expect(onAction).toHaveBeenCalledOnce();
  });

  it('omits the action button without a handler', () => {
    render(<StatePanel title="Empty" actionLabel="Refresh runs" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
