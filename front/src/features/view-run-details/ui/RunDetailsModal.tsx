import { useEffect, useRef } from 'react';
import { StatusBadge, formatDate, formatDuration, type Run } from '@/entities/run';
import styles from './RunDetailsModal.module.css';

type Props = {
  run: Run;
  onClose: () => void;
};

export function RunDetailsModal({ run, onClose }: Props) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const duration = formatDuration(run.durationSeconds);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="run-details-title"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topBar}>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.backBtn}
            onClick={onClose}
          >
            <span aria-hidden="true">←</span> Back to runs
          </button>
          <StatusBadge status={run.status} />
        </div>

        <div className={styles.header}>
          <p className={styles.eyebrow}>Run details</p>
          <h2 id="run-details-title" className={styles.title}>
            {run.name}
          </h2>
          <p className={styles.repoLine}>
            <span className={styles.repo}>{run.repository}</span>
            <span className={styles.separator} aria-hidden="true">/</span>
            <span className={styles.branch}>{run.branch}</span>
          </p>
        </div>

        <dl className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <dt>Run ID</dt>
            <dd className={styles.mono}>{run.id}</dd>
          </div>
          <div className={styles.detailItem}>
            <dt>Created</dt>
            <dd>{formatDate(run.createdAt)}</dd>
          </div>
          <div className={styles.detailItem}>
            <dt>Duration</dt>
            <dd>{duration ?? 'In progress / not available'}</dd>
          </div>
          <div className={styles.detailItem}>
            <dt>Status</dt>
            <dd>{run.status}</dd>
          </div>
        </dl>

        {run.result && (
          <div className={styles.resultBlock}>
            <p className={styles.blockLabel}>Result</p>
            <p className={styles.resultValue}>{run.result}</p>
          </div>
        )}

        <div className={styles.logsBlock}>
          <div className={styles.logsHeader}>
            <p className={styles.blockLabel}>Execution log</p>
            <span className={styles.logCount}>{run.logs.length} lines</span>
          </div>
          <pre className={styles.logs} tabIndex={0} aria-label="Execution logs">
            {run.logs.length > 0 ? run.logs.join('\n') : 'No logs available yet.'}
          </pre>
        </div>
      </div>
    </div>
  );
}
