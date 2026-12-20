import type { Run } from '@/entities/run';
import { RunCard } from '@/entities/run';
import styles from './RunList.module.css';

type Props = {
  runs: Run[];
  onSelect: (run: Run) => void;
};

export function RunList({ runs, onSelect }: Props) {
  return (
    <ul className={styles.list} aria-label="Runs list">
      {runs.map((run) => (
        <RunCard key={run.id} run={run} onSelect={onSelect} />
      ))}
    </ul>
  );
}
