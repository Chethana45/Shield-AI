import { describe, it, expect } from 'vitest';
import App from '../src/App';

describe('App Shell', () => {
  it('defines App component properly', () => {
    expect(App).toBeDefined();
    expect(typeof App).toBe('function');
  });
});
