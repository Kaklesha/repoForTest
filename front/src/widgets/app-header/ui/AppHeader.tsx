import styles from './AppHeader.module.css';

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true">
          R
        </span>
        <span className={styles.brandName}>Runforge</span>
        <span className={styles.brandDivider} aria-hidden="true">
          /
        </span>
        <span className={styles.brandSection}>Runs</span>
      </div>
      <span className={styles.statusPill}>
        <span className={styles.statusDot} aria-hidden="true" />
        Control plane online
      </span>
    </header>
  );
}
