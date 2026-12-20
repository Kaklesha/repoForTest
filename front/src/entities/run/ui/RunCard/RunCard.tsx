import type { Run } from '@/entities/run/model/types';
import { formatDate, formatDuration } from '@/entities/run/lib/format';
import { StatusBadge } from '@/entities/run/ui/StatusBadge/StatusBadge';
import styles from './RunCard.module.css';

type Props = {
  run: Run;
  onSelect: (run: Run) => void;
};

export function RunCard({ run, onSelect }: Props) {
  const duration = formatDuration(run.durationSeconds);

  return (
    <li className={styles.item}>
      <article
        className={styles.card}
        onClick={() => onSelect(run)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(run);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Open run details for ${run.name}`}
      >
        <div className={styles.main}>
          <div className={styles.topline}>
            <span className={styles.repo}>{run.repository}</span>
            <span className={styles.branch}>{run.branch}</span>
          </div>
          <h3 className={styles.title}>{run.name}</h3>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <span className={styles.metaLabel}>Created</span>
              {formatDate(run.createdAt)}
            </span>
            {duration && (
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>Duration</span>
                {duration}
              </span>
            )}
          </div>
        </div>

        <div className={styles.side}>
          <StatusBadge status={run.status} />
          <span className={styles.openHint} aria-hidden="true">
            View details →
          </span>
        </div>
      </article>
    </li>
  );
}
