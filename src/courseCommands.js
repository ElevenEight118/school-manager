import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';
const MAX_PARTICIPANTS = 20;

function isValidDate(dateString) {
  if (
    dateString.length !== 10 ||
    dateString[4] !== '-' ||
    dateString[7] !== '-'
  ) {
    return false;
  }
  const year = Number(dateString.substring(0, 4));
  const month = Number(dateString.substring(5, 7));
  const day = Number(dateString.substring(8, 10));

  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    return false;
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  return true;
}

function findCourseById(courses, id) {
  return courses.find((course) => course.id === Number(id));
}

function addCourse(name, startDate) {
  if (!name || !startDate) {
    console.log('ERROR: Must provide course name and start date');
    return;
  }
  if (!isValidDate(startDate)) {
    console.log('ERROR: Invalid start date. Must be in yyyy-MM-dd format');
    return;
  }
  const courses = loadCourseData();
  let id = Math.floor(Math.random() * 100000);
  while (courses.some((course) => course.id === id)) {
    id = Math.floor(Math.random() * 100000);
  }
  const newCourse = { id, name, startDate, participants: [] };

  courses.push(newCourse);
  if (!saveCourseData(courses)) {
    return;
  }

  console.log(`CREATED: ${id} ${name} ${startDate}`);
}

function updateCourse(id, name, startDate) {
  if (!id || !name || !startDate) {
    console.log('ERROR: Must provide ID, name and start date.');
    return;
  }

  const courses = loadCourseData();
  const courseToUpdate = findCourseById(courses, id);
  if (!courseToUpdate) {
    console.log(`ERROR: Course with ID ${id} does not exist`);
    return;
  }

  if (!isValidDate(startDate)) {
    console.log('ERROR: Invalid start date. Must be in yyyy-MM-dd format');
    return;
  }

  courseToUpdate.name = name;
  courseToUpdate.startDate = startDate;

  if (!saveCourseData(courses)) {
    return;
  }

  console.log(`UPDATED: ${courseToUpdate.id} ${name} ${startDate}`);
}

function deleteCourse(id) {
  const courses = loadCourseData();
  const courseToDelete = findCourseById(courses, id);
  if (!courseToDelete) {
    console.log(`ERROR: Course with ID ${id} does not exist`);
    return;
  }

  const remainingCourses = courses.filter((course) => course.id !== Number(id));

  if (!saveCourseData(remainingCourses)) {
    return;
  }

  console.log(`DELETED: ${courseToDelete.id} ${courseToDelete.name}`);
}

function joinCourse() {
  // TODO: Implement logic
}

function leaveCourse() {
  // TODO: Implement logic
}

function getCourse(id) {
  const courses = loadCourseData();
  const course = findCourseById(courses, id);

  if (!course) {
    console.log(`ERROR: Course with ID ${id} does not exist`);
    return;
  }

  const trainees = loadTraineeData();

  console.log(`${course.id} ${course.name} ${course.startDate}`);
  console.log(`Participants (${course.participants.length}):`);

  course.participants.forEach((traineeId) => {
    const participant = trainees.find((trainee) => trainee.id === traineeId);
    if (participant) {
      console.log(
        `- ${participant.id} ${participant.firstName} ${participant.lastName}`
      );
    }
  });
}

function getAllCourses() {
  const courses = loadCourseData();

  courses.sort((a, b) => {
    if (a.startDate < b.startDate) {
      return -1;
    }
    if (a.startDate > b.startDate) {
      return 1;
    }
    return 0;
  });

  console.log('Courses:');

  courses.forEach((course) => {
    const count = course.participants.length;
    const fullLabel = count >= MAX_PARTICIPANTS ? ' FULL' : '';
    console.log(
      `${course.id} ${course.name} ${course.startDate} ${count}${fullLabel}`
    );
  });

  console.log('');
  console.log(`Total: ${courses.length}`);
}

export function handleCourseCommand(subcommand, args) {
  // Read the subcommand and call the appropriate function with the arguments
}
