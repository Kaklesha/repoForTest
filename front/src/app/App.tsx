import { RunsPage } from '@/pages/runs';
import { AppFooter } from '@/widgets/app-footer';
import { AppHeader } from '@/widgets/app-header';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.shell}>
      <AppHeader />
      <RunsPage />
      <AppFooter />
    </div>
  );
}

export default App;
