import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Mock Next.js navigation for component tests if needed
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));
