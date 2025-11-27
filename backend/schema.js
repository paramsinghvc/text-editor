export const emptyDocument = (overrides = {}) => ({
  id: null,
  title: 'Untitled',
  text: '',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  ...overrides,
});
