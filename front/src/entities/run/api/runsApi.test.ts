import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchRunsApiMock, mockRuns } from './runsApi';

describe('runsApi', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('resolves with the mock runs after a 3 second delay', async () => {
    const request = fetchRunsApiMock();
    let settled = false;
    void request.then(() => {
      settled = true;
    });

    await vi.advanceTimersByTimeAsync(2999);
    expect(settled).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    await expect(request).resolves.toEqual(mockRuns);
  });

  it('contains runs with unique ids and all statuses', () => {
    const ids = new Set(mockRuns.map((run) => run.id));
    const statuses = new Set(mockRuns.map((run) => run.status));

    expect(ids.size).toBe(mockRuns.length);
    expect(statuses).toEqual(new Set(['queued', 'running', 'succeeded', 'failed']));
  });
});
