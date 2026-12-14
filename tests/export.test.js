import { test, expect } from 'vitest';
import { isHtmlFileName } from '../src/exportCommands.js';

test('accepts a file name ending with .html', () => {
  expect(isHtmlFileName('report.html')).toBe(true);
});

test('rejects the course data file', () => {
  expect(isHtmlFileName('data/courses.json')).toBe(false);
});

test('rejects the trainee data file', () => {
  expect(isHtmlFileName('data/trainees.json')).toBe(false);
});
