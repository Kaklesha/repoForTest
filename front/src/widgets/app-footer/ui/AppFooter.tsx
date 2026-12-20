import styles from './AppFooter.module.css';

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <span>Runforge control plane</span>
      <span>Isolated · persistent · observable</span>
    </footer>
  );
}
