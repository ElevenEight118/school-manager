import { test, expect } from 'vitest';
import { isValidDate, findCourseById } from '../src/courseCommands.js';

test('returns true for a valid date', () => {
  expect(isValidDate('2027-03-01')).toBe(true);
});

test('returns false for a wrong format', () => {
  expect(isValidDate('01-03-2027')).toBe(false);
});

test('returns false when the length is wrong', () => {
  expect(isValidDate('2027-3-1')).toBe(false);
});

test('returns false for an invalid month', () => {
  expect(isValidDate('2027-13-01')).toBe(false);
});

test('returns false for an invalid day', () => {
  expect(isValidDate('2027-03-32')).toBe(false);
});

test('returns false when it contains letters', () => {
  expect(isValidDate('abcd-ef-gh')).toBe(false);
});

const testCourses = [
  { id: 1, name: 'JavaScript', startDate: '2027-01-01', participants: [] },
  { id: 2, name: 'React', startDate: '2027-02-01', participants: [] },
];

test('finds a course by its ID', () => {
  expect(findCourseById(testCourses, 2).name).toBe('React');
});

test('finds a course when the ID is a string', () => {
  expect(findCourseById(testCourses, '1').name).toBe('JavaScript');
});

test('returns undefined when the course does not exist', () => {
  expect(findCourseById(testCourses, 999)).toBe(undefined);
});

test('returns false for Feb 29 in a non-leap year', () => {
  expect(isValidDate('2027-02-29')).toBe(false);
});

test('returns true for Feb 29 in a leap year', () => {
  expect(isValidDate('2028-02-29')).toBe(true);
});

test('returns false for April 31', () => {
  expect(isValidDate('2027-04-31')).toBe(false);
});

test('returns false when the month has a plus sign', () => {
  expect(isValidDate('2027-+1-01')).toBe(false);
});

test('returns false when the day has a space', () => {
  expect(isValidDate('2027-01- 1')).toBe(false);
});
