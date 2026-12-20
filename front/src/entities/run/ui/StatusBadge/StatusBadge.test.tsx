import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { RunStatus } from '@/entities/run/model/types';
import { STATUS_CONFIG } from '@/entities/run/model/status';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  const cases: [RunStatus, string, string][] = [
    ['queued', 'Queued', '○'],
    ['running', 'Running', '◔'],
    ['succeeded', 'Succeeded', '●'],
    ['failed', 'Failed', '×'],
  ];

  it.each(cases)('renders %s status with label and icon', (status, label, icon) => {
    render(<StatusBadge status={status} />);

    const badge = screen.getByText(label);
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent(icon);
    expect(badge.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(badge).toHaveClass(
      new RegExp(`_${STATUS_CONFIG[status].tone}_[\\w-]+`),
    );
  });

  it('accepts an extra className', () => {
    render(<StatusBadge status="failed" className="custom" />);

    expect(screen.getByText('Failed')).toHaveClass('custom');
  });
});
