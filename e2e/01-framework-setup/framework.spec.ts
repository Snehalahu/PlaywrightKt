import { test, expect } from '@playwright/test';
import { env } from '../../config/env';

test('Verify environment configuration', () => {
  expect(env.baseURL).toMatch(/^https?:\/\//);
  expect(Boolean(env.email)).toBe(true);
  expect(Boolean(env.password)).toBe(true);
  expect(Boolean(env.assignment1Token)).toBe(true);
});