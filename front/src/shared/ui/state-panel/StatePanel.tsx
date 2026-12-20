import styles from './StatePanel.module.css';

type StatePanelProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'default' | 'error';
  actionLabel?: string;
  onAction?: () => void;
};

export function StatePanel({
  eyebrow,
  title,
  description,
  tone = 'default',
  actionLabel,
  onAction,
}: StatePanelProps) {
  return (
    <div
      className={`${styles.panel} ${tone === 'error' ? styles.error : ''}`}
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
    >
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {actionLabel && onAction && (
        <button type="button" className={styles.action} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
