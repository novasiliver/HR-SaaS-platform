// DEMO FILE - NOT FUNCTIONAL
// Mock fetch implementation for testing

export const mockFetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    status: 200,
    statusText: 'OK',
    headers: new Headers({
      'content-type': 'text/html',
    }),
    text: () => Promise.resolve('<html><body>Mock HTML</body></html>'),
    body: null,
  } as Response)
);

global.fetch = mockFetch as any;

