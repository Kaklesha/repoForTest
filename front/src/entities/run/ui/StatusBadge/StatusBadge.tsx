import type { RunStatus } from '@/entities/run/model/types';
import { STATUS_CONFIG } from '@/entities/run/model/status';
import styles from './StatusBadge.module.css';

type Props = {
  status: RunStatus;
  className?: string;
};

export function StatusBadge({ status, className }: Props) {
  const info = STATUS_CONFIG[status];
  const classes = [styles.badge, styles[info.tone], className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <span className={styles.icon} aria-hidden="true">
        {info.icon}
      </span>
      {info.label}
    </span>
  );
}
