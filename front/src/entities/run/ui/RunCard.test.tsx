import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { createRun } from '@/test/fixtures';
import { RunCard } from './RunCard';

function renderCard(overrides = {}) {
  const run = createRun(overrides);
  const onSelect = vi.fn();

  render(
    <ul>
      <RunCard run={run} onSelect={onSelect} />
    </ul>,
  );

  return { run, onSelect };
}

describe('RunCard', () => {
  it('renders repository, branch, name, date and duration', () => {
    renderCard();

    expect(screen.getByText('acme-corp/web-frontend')).toBeInTheDocument();
    expect(screen.getByText('main')).toBeInTheDocument();
    expect(screen.getByText('Deploy to Production')).toBeInTheDocument();
    expect(screen.getByText('Duration')).toBeInTheDocument();
    expect(screen.getByText('2m 22s')).toBeInTheDocument();
    expect(screen.getByText('Succeeded')).toBeInTheDocument();
  });

  it('hides duration when it is not provided', () => {
    renderCard({ durationSeconds: undefined });

    expect(screen.queryByText('Duration')).not.toBeInTheDocument();
  });

  it('calls onSelect when clicked', async () => {
    const user = userEvent.setup();
    const { run, onSelect } = renderCard();

    await user.click(screen.getByRole('button', { name: /open run details/i }));

    expect(onSelect).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenCalledWith(run);
  });

  it('supports keyboard activation with Enter', async () => {
    const user = userEvent.setup();
    const { run, onSelect } = renderCard();

    const card = screen.getByRole('button', { name: /open run details/i });
    card.focus();
    await user.keyboard('{Enter}');

    expect(onSelect).toHaveBeenCalledWith(run);
  });

  it('supports keyboard activation with Space', async () => {
    const user = userEvent.setup();
    const { run, onSelect } = renderCard();

    const card = screen.getByRole('button', { name: /open run details/i });
    card.focus();
    await user.keyboard(' ');

    expect(onSelect).toHaveBeenCalledWith(run);
  });

  it('ignores unrelated keys', async () => {
    const user = userEvent.setup();
    const { onSelect } = renderCard();

    const card = screen.getByRole('button', { name: /open run details/i });
    card.focus();
    await user.keyboard('a');

    expect(onSelect).not.toHaveBeenCalled();
  });
});
