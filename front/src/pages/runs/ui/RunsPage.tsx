import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRuns, type Run } from '@/entities/run';
import { RunsToolbar, filterRuns, type FilterStatus } from '@/features/filter-runs';
import { RunDetailsModal } from '@/features/view-run-details';
import { StatePanel } from '@/shared/ui/state-panel';
import { RunList, RunListSkeleton } from '@/widgets/runs-list';
import styles from './RunsPage.module.css';

export function RunsPage() {
  const { runs, isLoading, error, reload } = useRuns();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedRun(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleReset = useCallback(() => {
    setStatusFilter('all');
    setSearchQuery('');
  }, []);

  const filteredRuns = useMemo(
    () => filterRuns(runs, { status: statusFilter, query: searchQuery }),
    [runs, statusFilter, searchQuery],
  );

  const hasActiveFilters = statusFilter !== 'all' || searchQuery.length > 0;

  return (
    <main className={styles.main}>
      <section className={styles.heading}>
        <p className={styles.eyebrow}>Observability</p>
        <h1 className={styles.title}>Inspect every run.</h1>
        <p className={styles.subtitle}>
          One run, one isolated environment, one inspectable execution trace.
        </p>
      </section>

      <div className={styles.content}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionLabel}>Execution history</p>
            <h2 className={styles.sectionTitle}>Runs</h2>
          </div>
          <span className={styles.countBadge}>
            {isLoading
              ? '—'
              : `${filteredRuns.length} ${filteredRuns.length === 1 ? 'run' : 'runs'}`}
          </span>
        </div>

        <RunsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />

        <div className={styles.results}>
          {isLoading && <RunListSkeleton />}

          {!isLoading && error && (
            <StatePanel
              tone="error"
              eyebrow="Request failed"
              title="Could not load runs"
              description={error}
              actionLabel="Retry request"
              onAction={reload}
            />
          )}

          {!isLoading && !error && filteredRuns.length === 0 && (
            <StatePanel
              eyebrow="No results"
              title={hasActiveFilters ? 'No runs match your filters' : 'No runs yet'}
              description={
                hasActiveFilters
                  ? 'Try a different status or search query.'
                  : 'Runs will appear here once the first execution starts.'
              }
              actionLabel={hasActiveFilters ? 'Reset filters' : 'Refresh runs'}
              onAction={hasActiveFilters ? handleReset : reload}
            />
          )}

          {!isLoading && !error && filteredRuns.length > 0 && (
            <RunList runs={filteredRuns} onSelect={setSelectedRun} />
          )}
        </div>
      </div>

      {selectedRun && (
        <RunDetailsModal run={selectedRun} onClose={() => setSelectedRun(null)} />
      )}
    </main>
  );
}
