import { test, expect } from 'vitest';
import { isHtmlFileName, escapeHtml } from '../src/exportCommands.js';

test('accepts a file name ending with .html', () => {
  expect(isHtmlFileName('report.html')).toBe(true);
});

test('rejects the course data file', () => {
  expect(isHtmlFileName('data/courses.json')).toBe(false);
});

test('rejects the trainee data file', () => {
  expect(isHtmlFileName('data/trainees.json')).toBe(false);
});

test('escapes < and >', () => {
  expect(escapeHtml('<em>Ali</em>')).toBe('&lt;em&gt;Ali&lt;/em&gt;');
});

test('escapes &', () => {
  expect(escapeHtml('R&D')).toBe('R&amp;D');
});

test('keeps normal text the same', () => {
  expect(escapeHtml('Jane')).toBe('Jane');
});

test('works with numbers', () => {
  expect(escapeHtml(12345)).toBe('12345');
});
