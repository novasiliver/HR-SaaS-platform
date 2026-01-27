// DEMO FILE - NOT FUNCTIONAL
// Jest setup file for demo purposes only.

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Global test setup
beforeEach(() => {
  // Reset mocks before each test
  jest.clearAllMocks();
});

