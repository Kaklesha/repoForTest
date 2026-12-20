import { STATUS_FILTERS, type FilterStatus } from '@/features/filter-runs/model/filters';
import styles from './RunsToolbar.module.css';

type Props = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: FilterStatus;
  onStatusChange: (value: FilterStatus) => void;
};

export function RunsToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: Props) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.searchWrap}>
        <span className={styles.searchLabel}>Search</span>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search by name or repository..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search runs"
        />
      </label>

      <div className={styles.filters} role="group" aria-label="Filter by status">
        <span className={styles.filterLabel}>Status</span>
        <div className={styles.filterButtons}>
          {STATUS_FILTERS.map((filter) => {
            const isActive = statusFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                aria-pressed={isActive}
                onClick={() => onStatusChange(filter.value)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
