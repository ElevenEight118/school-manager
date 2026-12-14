import { test, expect, vi } from 'vitest';
import { deleteTrainee } from '../src/traineeCommands.js';
import * as storage from '../src/storage.js';

vi.mock('../src/storage.js', () => ({
  loadTraineeData: vi.fn(),
  saveTraineeData: vi.fn(),
  loadCourseData: vi.fn(),
  saveCourseData: vi.fn(),
}));

test('should not delete a trainee when course participants are invalid', () => {
  const mockTrainees = [{ id: 123, firstName: 'Jane', lastName: 'Smith' }];
  const mockCourses = [
    { id: 1, name: 'Course 1', participants: 'invalid' }, // Invalid participants data
  ];

  storage.loadTraineeData.mockReturnValue(mockTrainees);
  storage.loadCourseData.mockReturnValue(mockCourses);

  const consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  deleteTrainee(['123']);

  expect(consoleLogSpy).toHaveBeenCalledWith(
    'ERROR: Invalid course participants data'
  );
  expect(storage.saveTraineeData).not.toHaveBeenCalled();
  expect(storage.saveCourseData).not.toHaveBeenCalled();

  consoleLogSpy.mockRestore();
});

test('should remove a deleted trainee from all enrolled courses', () => {
  vi.clearAllMocks();
  const mockTrainees = [
    { id: 123, firstName: 'Jane', lastName: 'Smith' },
    { id: 456, firstName: 'John', lastName: 'Doe' },
  ];
  const mockCourses = [
    { id: 1, name: 'Course 1', participants: [123, 456] },
    { id: 2, name: 'Course 2', participants: [123] },
  ];

  storage.loadTraineeData.mockReturnValue(mockTrainees);
  storage.loadCourseData.mockReturnValue(mockCourses);
  storage.saveTraineeData.mockReturnValue(true);
  storage.saveCourseData.mockReturnValue(true);
  const consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  deleteTrainee(['123']);

  expect(consoleLogSpy).toHaveBeenCalledWith('DELETED: 123 Jane Smith');
  expect(storage.saveTraineeData).toHaveBeenCalledWith(
    mockTrainees.filter((t) => t.id !== 123)
  );
  expect(storage.saveCourseData).toHaveBeenCalledWith([
    { id: 1, name: 'Course 1', participants: [456] },
    { id: 2, name: 'Course 2', participants: [] },
  ]);

  consoleLogSpy.mockRestore();
});

test('should restore trainee data when saving courses fails', () => {
  vi.clearAllMocks();
  const mockTrainees = [{ id: 123, firstName: 'Jane', lastName: 'Smith' }];
  const mockCourses = [{ id: 1, name: 'Course 1', participants: [123] }];

  storage.loadTraineeData.mockReturnValue(mockTrainees);
  storage.loadCourseData.mockReturnValue(mockCourses);
  storage.saveTraineeData.mockReturnValue(true);
  storage.saveCourseData.mockReturnValue(false);
  const consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  deleteTrainee(['123']);

  expect(storage.saveTraineeData).toHaveBeenNthCalledWith(1, []);
  expect(storage.saveCourseData).toHaveBeenCalledWith([
    { id: 1, name: 'Course 1', participants: [] },
  ]);
  expect(consoleLogSpy).not.toHaveBeenCalledWith('DELETED: 123 Jane Smith');
  consoleLogSpy.mockRestore();
});

test('should not delete a trainee when course data cannot be loaded', () => {
  vi.clearAllMocks();
  const mockTrainees = [{ id: 123, firstName: 'Jane', lastName: 'Smith' }];

  storage.loadTraineeData.mockReturnValue(mockTrainees);
  storage.loadCourseData.mockReturnValue(null);
  storage.saveTraineeData.mockReturnValue(true);
  storage.saveCourseData.mockReturnValue(false);
  const consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  deleteTrainee(['123']);

  expect(storage.saveTraineeData).not.toHaveBeenCalled();
  expect(storage.saveCourseData).not.toHaveBeenCalled();
  expect(consoleLogSpy).not.toHaveBeenCalledWith('DELETED: 123 Jane Smith');
  consoleLogSpy.mockRestore();
});
