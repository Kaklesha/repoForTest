import { describe, expect, it } from 'vitest';
import { createRun } from '@/test/fixtures';
import { filterRuns, STATUS_FILTERS } from './filters';

const runs = [
  createRun({
    id: 'run_1',
    name: 'Deploy to Production',
    repository: 'acme-corp/web-frontend',
    status: 'succeeded',
  }),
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

describe('filterRuns', () => {
  it('returns all runs with default filters', () => {
    expect(filterRuns(runs, { status: 'all', query: '' })).toHaveLength(3);
  });

  it('filters by status', () => {
    const result = filterRuns(runs, { status: 'running', query: '' });

    expect(result.map((run) => run.id)).toEqual(['run_2']);
  });

  it('filters by name case-insensitively', () => {
    const result = filterRuns(runs, { status: 'all', query: 'DEPLOY' });

    expect(result.map((run) => run.id)).toEqual(['run_1']);
  });

  it('filters by repository', () => {
    const result = filterRuns(runs, { status: 'all', query: 'shared-ui' });

    expect(result.map((run) => run.id)).toEqual(['run_3']);
  });

  it('trims the query before matching', () => {
    expect(filterRuns(runs, { status: 'all', query: '   api-gateway   ' })).toHaveLength(1);
    expect(filterRuns(runs, { status: 'all', query: '   ' })).toHaveLength(3);
  });

  it('combines status and query filters', () => {
    expect(filterRuns(runs, { status: 'succeeded', query: 'deploy' })).toHaveLength(1);
    expect(filterRuns(runs, { status: 'failed', query: 'deploy' })).toHaveLength(0);
  });

  it('does not mutate the source array', () => {
    const snapshot = [...runs];
    filterRuns(runs, { status: 'failed', query: '' });

    expect(runs).toEqual(snapshot);
  });
});

describe('STATUS_FILTERS', () => {
  it('exposes all filter options in order', () => {
    expect(STATUS_FILTERS.map((filter) => filter.value)).toEqual([
      'all',
      'queued',
      'running',
      'succeeded',
      'failed',
    ]);
  });
});
