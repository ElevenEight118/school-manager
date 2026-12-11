import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  try {
    const data = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf8');
    const trainees = JSON.parse(data);
    return trainees;
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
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

export function loadCourseData() {
  // TODO: Implement
}

export function saveCourseData() {
  // TODO: Implement
}
