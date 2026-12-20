import type { RunStatus } from './types';

export type StatusTone = 'neutral' | 'running' | 'success' | 'danger';

export const STATUS_CONFIG: Record<
  RunStatus,
  { label: string; icon: string; tone: StatusTone }
> = {
  queued: { label: 'Queued', icon: '○', tone: 'neutral' },
  running: { label: 'Running', icon: '◔', tone: 'running' },
  succeeded: { label: 'Succeeded', icon: '●', tone: 'success' },
  failed: { label: 'Failed', icon: '×', tone: 'danger' },
};

export const RUN_STATUSES: RunStatus[] = ['queued', 'running', 'succeeded', 'failed'];
