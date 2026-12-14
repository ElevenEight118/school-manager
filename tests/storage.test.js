import { test, expect } from 'vitest';
import { isValidCourseList } from '../src/storage.js';

test('accepts a valid course list', () => {
  const courses = [
    { id: 1, name: 'JavaScript', startDate: '2027-01-01', participants: [] },
  ];
  expect(isValidCourseList(courses)).toBe(true);
});

test('accepts an empty list', () => {
  expect(isValidCourseList([])).toBe(true);
});

test('rejects data that is not an array', () => {
  expect(isValidCourseList({})).toBe(false);
});

test('rejects a course without participants', () => {
  const courses = [{ id: 1, name: 'JavaScript', startDate: '2027-01-01' }];
  expect(isValidCourseList(courses)).toBe(false);
});

test('rejects a course with a wrong name type', () => {
  const courses = [{ id: 1, name: 5, startDate: '2027-01-01', participants: [] }];
  expect(isValidCourseList(courses)).toBe(false);
});

test('rejects null inside the list', () => {
  expect(isValidCourseList([null])).toBe(false);
});