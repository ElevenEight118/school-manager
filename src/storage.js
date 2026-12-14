import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  try {
    const data = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf8');
    const trainees = JSON.parse(data);
    if (!Array.isArray(trainees)) {
      console.log('ERROR: Invalid trainee data');
      return null;
    }
    for (const trainee of trainees) {
      if (
        trainee === null ||
        typeof trainee !== 'object' ||
        Array.isArray(trainee)
      ) {
        console.log('ERROR: Invalid trainee object');
        return null;
      }
      if (!Number.isInteger(trainee.id)) {
        console.log('ERROR: Invalid trainee ID');
        return null;
      }
      if (
        typeof trainee.firstName !== 'string' ||
        trainee.firstName.trim() === ''
      ) {
        console.log('ERROR: Invalid trainee first name');
        return null;
      }
      if (
        typeof trainee.lastName !== 'string' ||
        trainee.lastName.trim() === ''
      ) {
        console.log('ERROR: Invalid trainee last name');
        return null;
      }
    }
    return trainees;
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    console.log('ERROR: Could not load trainee data');
    return null;
  }
}

export function saveTraineeData(trainees) {
  try {
    const data = JSON.stringify(trainees, null, 2);
    fs.writeFileSync(TRAINEE_DATA_FILE_PATH, data, 'utf8');
    return true;
  } catch (error) {
    console.error(error.message);
    return false;
  }
}

export function isValidCourseList(courses) {
  if (!Array.isArray(courses)) {
    return false;
  }
  const hasInvalidCourse = courses.some(
    (course) =>
      !course ||
      typeof course.id !== 'number' ||
      typeof course.name !== 'string' ||
      typeof course.startDate !== 'string' ||
      !Array.isArray(course.participants)
  );
  return !hasInvalidCourse;
}

export function loadCourseData() {
  try {
    const data = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf-8');
    const courses = JSON.parse(data);
    if (!isValidCourseList(courses)) {
      console.log('ERROR: Invalid course data');
      return null;
    }
    return courses;
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    console.log('ERROR: Could not load course data');
    return null;
  }
}

export function saveCourseData(courses) {
  try {
    const data = JSON.stringify(courses, null, 2);
    fs.writeFileSync(COURSE_DATA_FILE_PATH, data);
    return true;
  } catch (error) {
    console.log('ERROR: Could not save course data');
    return false;
  }
}
