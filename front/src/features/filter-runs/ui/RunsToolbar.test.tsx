import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { FilterStatus } from '@/features/filter-runs/model/filters';
import { RunsToolbar } from './RunsToolbar';

type HarnessProps = {
  onStatusChange?: (value: FilterStatus) => void;
};

function Harness({ onStatusChange }: HarnessProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<FilterStatus>('all');

  return (
    <RunsToolbar
      searchQuery={query}
      onSearchChange={setQuery}
      statusFilter={status}
      onStatusChange={(value) => {
        setStatus(value);
        onStatusChange?.(value);
      }}
    />
  );
}

describe('RunsToolbar', () => {
  it('updates the search field as the user types', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const input = screen.getByRole('searchbox', { name: /search runs/i });
    await user.type(input, 'deploy');

    expect(input).toHaveValue('deploy');
  });

  it('marks the current status filter as pressed', () => {
    render(<Harness />);

    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Running' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('notifies about status changes and moves aria-pressed', async () => {
    const user = userEvent.setup();
    const onStatusChange = vi.fn();
    render(<Harness onStatusChange={onStatusChange} />);

    await user.click(screen.getByRole('button', { name: 'Failed' }));

    expect(onStatusChange).toHaveBeenCalledWith('failed');
    expect(screen.getByRole('button', { name: 'Failed' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('renders a labelled filter group', () => {
    render(<Harness />);

    expect(
      screen.getByRole('group', { name: /filter by status/i }),
    ).toBeInTheDocument();
  });
});
