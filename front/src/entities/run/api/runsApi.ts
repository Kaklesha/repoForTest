import type { Run } from '@/entities/run/model/types';

export const mockRuns: Run[] = [
  {
    id: 'run_9f8e7d6c',
    name: 'Deploy to Production',
    repository: 'acme-corp/web-frontend',
    branch: 'main',
    status: 'succeeded',
    createdAt: '2026-12-19T10:15:00Z',
    durationSeconds: 142,
    logs: [
      '[10:15:02] Cloning repository acme-corp/web-frontend (branch: main)...',
      '[10:15:08] Installing dependencies with pnpm...',
      '[10:15:45] Running build script: vite build',
      '[10:16:30] Uploading assets to CDN...',
      '[10:17:24] Deployment successful!',
    ],
    result: 'https://acme-corp.com (v2.14.0)',
  },
  {
    id: 'run_5a4b3c2d',
    name: 'E2E Integration Tests',
    repository: 'acme-corp/api-gateway',
    branch: 'feat/oauth-provider',
    status: 'running',
    createdAt: '2026-12-19T11:28:10Z',
    logs: [
      '[11:28:12] Starting Docker containers (postgres, redis)...',
      '[11:28:25] Database migrations applied.',
      '[11:28:30] Running Playwright test suite (14/38 passed)...',
    ],
  },
  {
    id: 'run_1e2f3a4b',
    name: 'Lint And Typecheck',
    repository: 'acme-corp/shared-ui',
    branch: 'fix/button-focus-ring',
    status: 'failed',
    createdAt: '2026-12-19T09:40:00Z',
    durationSeconds: 34,
    logs: [
      '[09:40:03] Checking code formatting with Prettier...',
      '[09:40:12] Running ESLint...',
      '[09:40:28] Running tsc --noEmit...',
      '[09:40:34] ERROR: src/components/Button.tsx(42,15): Property variant does not exist on type ButtonProps.',
      '[09:40:34] Process exited with code 1.',
    ],
    result: 'Typecheck failed with 1 error',
  },
  {
    id: 'run_7c8d9e0f',
    name: 'Nightly Database Backup',
    repository: 'acme-corp/infra-scripts',
    branch: 'main',
    status: 'queued',
    createdAt: '2026-12-19T11:32:50Z',
    logs: [
      '[11:32:50] Run queued. Waiting for an available runner...',
    ],
  },
  {
    id: 'run_3b4c5d6e',
    name: 'Build Docker Image',
    repository: 'acme-corp/billing-worker',
    branch: 'release/v1.8',
    status: 'succeeded',
    createdAt: '2026-12-18T22:10:00Z',
    durationSeconds: 315,
    logs: [
      '[22:10:05] Building multi-arch image (linux/amd64, linux/arm64)...',
      '[22:14:50] Pushing image to registry.acme.internal/billing-worker:1.8.0...',
      '[22:15:15] Digest: sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    ],
    result: 'registry.acme.internal/billing-worker:1.8.0',
  },
  {
    id: 'run_8d9e0f1a',
    name: 'Security Vulnerability Scan',
    repository: 'acme-corp/auth-service',
    branch: 'chore/bump-dependencies',
    status: 'failed',
    createdAt: '2026-12-19T08:05:00Z',
    durationSeconds: 58,
    logs: [
      '[08:05:04] Fetching dependency tree...',
      '[08:05:22] Running Trivy & npm audit...',
      '[08:05:56] CRITICAL: CVE-2026-4192 found in package jsonwebtoken@8.5.1.',
      '[08:05:58] Security gate blocked pipeline. Exit code 1.',
    ],
    result: 'Blocked by 1 critical vulnerability',
  },
  {
    id: 'run_2c3d4e5f',
    name: 'Terraform Staging Plan',
    repository: 'acme-corp/cloud-infrastructure',
    branch: 'feat/rds-read-replica',
    status: 'running',
    createdAt: '2026-12-19T11:31:00Z',
    logs: [
      '[11:31:03] Initializing Terraform backend (s3://acme-tf-state)...',
      '[11:31:18] Acquiring state lock...',
      '[11:31:24] Refreshing AWS resource state (42/67 resources checked)...',
    ],
  },
]


export function fetchRunsApiMock(): Promise<Run[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockRuns);
    }, 3000);
  });
}
