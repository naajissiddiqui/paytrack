/* eslint-env jest */
// Intentionally minimal Jest setup. Native mocks live in __mocks__/.
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    status: 200,
    headers: { get: () => 'application/json' },
    json: () => Promise.resolve({ success: true, data: [] }),
    text: () => Promise.resolve(JSON.stringify({ success: true, data: [] })),
    clone: function clone() {
      return this;
    },
  }),
);
