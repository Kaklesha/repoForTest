import type { Run, RunStatus } from '@/entities/run';

export type FilterStatus = 'all' | RunStatus;

export type RunFilters = {
  status: FilterStatus;
  query: string;
};

export const STATUS_FILTERS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'queued', label: 'Queued' },
  { value: 'running', label: 'Running' },
  { value: 'succeeded', label: 'Succeeded' },
  { value: 'failed', label: 'Failed' },
];

export function filterRuns(
  runs: readonly Run[],
  { status, query }: RunFilters,
): Run[] {
  const normalizedQuery = query.trim().toLowerCase();

  return runs.filter((run) => {
    const matchesStatus = status === 'all' || run.status === status;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      run.name.toLowerCase().includes(normalizedQuery) ||
      run.repository.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });
}
