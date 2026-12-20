import { describe, expect, it } from 'vitest';
import { formatDate, formatDuration } from './format';

describe('formatDuration', () => {
  it('returns null when duration is undefined', () => {
    expect(formatDuration()).toBeNull();
    expect(formatDuration(undefined)).toBeNull();
  });

  it('formats seconds only', () => {
    expect(formatDuration(0)).toBe('0s');
    expect(formatDuration(45)).toBe('45s');
    expect(formatDuration(59)).toBe('59s');
  });

  it('formats minutes and seconds', () => {
    expect(formatDuration(60)).toBe('1m 0s');
    expect(formatDuration(142)).toBe('2m 22s');
    expect(formatDuration(315)).toBe('5m 15s');
  });
});

describe('formatDate', () => {
  it('formats an ISO date in a readable en-US form', () => {
    const formatted = formatDate('2026-12-19T10:15:00Z');

    expect(formatted).toContain('2026');
    expect(formatted).toMatch(/Dec/);
    expect(formatted).toMatch(/19|20/);
  });

  it('produces a non-empty string for invalid input fallback', () => {
    expect(formatDate('not-a-date')).toBe('Invalid Date');
  });
});
