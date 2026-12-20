import type { Run, RunStatus } from '@/entities/run/model/types';

export function createRun(overrides: Partial<Run> = {}): Run {
  return {
    id: 'run_test_1',
    name: 'Deploy to Production',
    repository: 'acme-corp/web-frontend',
    branch: 'main',
    status: 'succeeded',
    createdAt: '2026-12-19T10:15:00Z',
    durationSeconds: 142,
    logs: [
      '[10:15:02] Cloning repository...',
      '[10:17:24] Deployment successful!',
    ],
    result: 'https://acme-corp.com (v2.14.0)',
    ...overrides,
  };
}

export function createRunsByStatus(): Run[] {
  const statuses: RunStatus[] = ['queued', 'running', 'succeeded', 'failed'];
  return statuses.map((status) =>
    createRun({
      id: `run_${status}`,
      name: `${status} run`,
      repository: `acme-corp/${status}`,
      status,
      durationSeconds: undefined,
      result: undefined,
    }),
  );
}
