import styles from './RunListSkeleton.module.css';

const SKELETON_ITEMS = 4;

export function RunListSkeleton() {
  return (
    <div className={styles.list} aria-hidden="true">
      {Array.from({ length: SKELETON_ITEMS }, (_, index) => (
        <div key={index} className={styles.card}>
          <div className={styles.main}>
            <div className={`${styles.line} ${styles.lineMeta}`} />
            <div className={`${styles.line} ${styles.lineTitle}`} />
            <div className={`${styles.line} ${styles.lineSub}`} />
          </div>
          <div className={`${styles.line} ${styles.lineBadge}`} />
        </div>
      ))}
    </div>
  );
}
