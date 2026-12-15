import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { handleTraineeCommand } from '../src/traineeCommands.js';
import * as storage from '../src/storage.js';

vi.mock('../src/storage.js', () => ({
  loadTraineeData: vi.fn(),
  saveTraineeData: vi.fn(),
  loadCourseData: vi.fn(),
  saveCourseData: vi.fn(),
}));

describe('trainee commands', () => {
  let consoleLogSpy;

  beforeEach(() => {
    vi.clearAllMocks();
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('ADD', () => {
    test('requires both names', () => {
      handleTraineeCommand('ADD', ['Jane']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        'ERROR: Must provide first and last name'
      );
      expect(storage.loadTraineeData).not.toHaveBeenCalled();
    });

    test('creates a trainee with a unique ID', () => {
      vi.spyOn(Math, 'random')
        .mockReturnValueOnce(0.12345)
        .mockReturnValueOnce(0.54321);
      storage.loadTraineeData.mockReturnValue([
        { id: 12345, firstName: 'Existing', lastName: 'Trainee' },
      ]);
      storage.saveTraineeData.mockReturnValue(true);

      handleTraineeCommand('ADD', ['Jane', 'Smith']);

      expect(storage.saveTraineeData).toHaveBeenCalledWith([
        { id: 12345, firstName: 'Existing', lastName: 'Trainee' },
        { id: 54321, firstName: 'Jane', lastName: 'Smith' },
      ]);
      expect(consoleLogSpy).toHaveBeenCalledWith('CREATED: 54321 Jane Smith');
    });

    test('does not save when trainee data cannot be loaded', () => {
      storage.loadTraineeData.mockReturnValue(null);

      handleTraineeCommand('ADD', ['Jane', 'Smith']);

      expect(storage.saveTraineeData).not.toHaveBeenCalled();
    });
  });

  describe('UPDATE', () => {
    test('validates ID and both names', () => {
      handleTraineeCommand('UPDATE', ['123', '', 'Smith']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        'ERROR: Must provide ID, first name and last name'
      );
    });

    test('rejects invalid trainee IDs', () => {
      handleTraineeCommand('UPDATE', ['abc', 'Jane', 'Smith']);

      expect(consoleLogSpy).toHaveBeenCalledWith('ERROR: Invalid trainee ID');
      expect(storage.loadTraineeData).not.toHaveBeenCalled();
    });

    test('reports when the trainee does not exist', () => {
      storage.loadTraineeData.mockReturnValue([]);

      handleTraineeCommand('UPDATE', ['123', 'Jane', 'Smith']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        'ERROR: Trainee with ID 123 does not exist'
      );
    });

    test('updates and saves a trainee', () => {
      const trainees = [{ id: 123, firstName: 'Old', lastName: 'Name' }];
      storage.loadTraineeData.mockReturnValue(trainees);
      storage.saveTraineeData.mockReturnValue(true);

      handleTraineeCommand('UPDATE', ['123', 'Jane', 'Smith']);

      expect(storage.saveTraineeData).toHaveBeenCalledWith([
        { id: 123, firstName: 'Jane', lastName: 'Smith' },
      ]);
      expect(consoleLogSpy).toHaveBeenCalledWith('UPDATED: 123 Jane Smith');
    });
  });

  describe('DELETE', () => {
    test('validates the trainee ID', () => {
      handleTraineeCommand('DELETE', ['-1']);

      expect(consoleLogSpy).toHaveBeenCalledWith('ERROR: Invalid trainee ID');
      expect(storage.loadTraineeData).not.toHaveBeenCalled();
    });

    test('deletes an existing trainee and saves the trainee list', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 123, firstName: 'Jane', lastName: 'Smith' },
        { id: 456, firstName: 'John', lastName: 'Doe' },
      ]);
      storage.loadCourseData.mockReturnValue([]);
      storage.saveTraineeData.mockReturnValue(true);
      storage.saveCourseData.mockReturnValue(true);

      handleTraineeCommand('DELETE', ['123']);

      expect(storage.saveTraineeData).toHaveBeenCalledWith([
        { id: 456, firstName: 'John', lastName: 'Doe' },
      ]);
      expect(consoleLogSpy).toHaveBeenCalledWith('DELETED: 123 Jane Smith');
    });

    test('reports when the trainee does not exist', () => {
      storage.loadTraineeData.mockReturnValue([]);
      storage.loadCourseData.mockReturnValue([]);

      handleTraineeCommand('DELETE', ['123']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        'ERROR: Trainee with ID 123 does not exist'
      );
      expect(storage.saveTraineeData).not.toHaveBeenCalled();
    });
  });

  describe('GET', () => {
    test('shows a trainee with no enrolled courses', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 123, firstName: 'Jane', lastName: 'Smith' },
      ]);
      storage.loadCourseData.mockReturnValue([]);

      handleTraineeCommand('GET', ['123']);

      expect(consoleLogSpy).toHaveBeenCalledWith('123 Jane Smith');
      expect(consoleLogSpy).toHaveBeenCalledWith('Courses: None');
    });

    test('shows courses containing the trainee', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 123, firstName: 'Jane', lastName: 'Smith' },
      ]);
      storage.loadCourseData.mockReturnValue([
        { id: 1, name: 'JavaScript', participants: [123] },
        { id: 2, name: 'React', participants: [456] },
      ]);

      handleTraineeCommand('GET', ['123']);

      expect(consoleLogSpy).toHaveBeenCalledWith('Courses: JavaScript');
      expect(consoleLogSpy).not.toHaveBeenCalledWith('Courses: React');
    });

    test('rejects invalid trainee IDs', () => {
      handleTraineeCommand('GET', ['']);

      expect(consoleLogSpy).toHaveBeenCalledWith('ERROR: Invalid trainee ID');
      expect(storage.loadTraineeData).not.toHaveBeenCalled();
    });

    test('reports when the trainee does not exist', () => {
      storage.loadTraineeData.mockReturnValue([]);
      storage.loadCourseData.mockReturnValue([]);

      handleTraineeCommand('GET', ['123']);

      expect(consoleLogSpy).toHaveBeenCalledWith(
        'ERROR: Trainee with ID 123 does not exist'
      );
    });
  });

  describe('GETALL', () => {
    test('sorts trainees by last name and prints the total', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 1, firstName: 'John', lastName: 'Zulu' },
        { id: 2, firstName: 'Jane', lastName: 'Alpha' },
      ]);

      handleTraineeCommand('GETALL', []);

      expect(consoleLogSpy).toHaveBeenNthCalledWith(1, 'Trainees:');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(2, '2 Jane Alpha');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(3, '1 John Zulu');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(4);
      expect(consoleLogSpy).toHaveBeenNthCalledWith(5, 'Total: 2');
    });
  });

  describe('SEARCH', () => {
    test('finds partial first names ignoring case', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 1, firstName: 'John', lastName: 'Doe' },
        { id: 2, firstName: 'Jane', lastName: 'Smith' },
      ]);

      handleTraineeCommand('SEARCH', ['JO']);

      expect(consoleLogSpy).toHaveBeenNthCalledWith(1, 'Results:');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(2, '1 John Doe');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(3);
      expect(consoleLogSpy).toHaveBeenNthCalledWith(4, 'Total: 1');
    });

    test('finds partial last names ignoring case', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 1, firstName: 'John', lastName: 'Doe' },
        { id: 2, firstName: 'Jane', lastName: 'Smith' },
      ]);

      handleTraineeCommand('SEARCH', ['SMI']);

      expect(consoleLogSpy).toHaveBeenCalledWith('2 Jane Smith');
      expect(consoleLogSpy).toHaveBeenCalledWith('Total: 1');
    });

    test('returns zero results when no trainees match', () => {
      storage.loadTraineeData.mockReturnValue([
        { id: 1, firstName: 'John', lastName: 'Doe' },
      ]);

      handleTraineeCommand('SEARCH', ['xyz']);

      expect(consoleLogSpy).toHaveBeenNthCalledWith(1, 'Results:');
      expect(consoleLogSpy).toHaveBeenNthCalledWith(2);
      expect(consoleLogSpy).toHaveBeenNthCalledWith(3, 'Total: 0');
    });

    test('requires a search query', () => {
      handleTraineeCommand('SEARCH', []);

      expect(consoleLogSpy).toHaveBeenCalledWith('ERROR: Must provide a query');
    });

    test('handles trainee storage errors safely', () => {
      storage.loadTraineeData.mockReturnValue(null);

      handleTraineeCommand('SEARCH', ['John']);

      expect(consoleLogSpy).not.toHaveBeenCalled();
    });
  });

  test('reports unknown trainee subcommands', () => {
    handleTraineeCommand('UNKNOWN', []);

    expect(consoleLogSpy).toHaveBeenCalledWith(
      'ERROR: Unknown subcommand UNKNOWN'
    );
  });
});
