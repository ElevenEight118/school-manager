import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';
const MAX_PARTICIPANTS = 20;
const MAX_COURSES_PER_TRAINEE = 5;

export function isValidDate(dateString) {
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

  for (let i = 0; i < dateString.length; i++) {
    const char = dateString[i];
    const isDash = i === 4 || i === 7;
    if (!isDash && !'0123456789'.includes(char)) {
      return false;
    }
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  if (isLeapYear) {
    daysInMonth[1] = 29;
  }
  if (day > daysInMonth[month - 1]) {
    return false;
  }
  return true;
}

export function findCourseById(courses, id) {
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
  if (!courses) {
    return;
  }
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
  if (!courses) {
    return;
  }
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
  if (!courses) {
    return;
  }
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

function joinCourse(courseId, traineeId) {
  if (!courseId || !traineeId) {
    console.log('ERROR: Must provide course ID and trainee ID');
    return;
  }

  const courses = loadCourseData();
  if (!courses) {
    return;
  }
  const course = findCourseById(courses, courseId);
  if (!course) {
    console.log(`ERROR: Course with ID ${courseId} does not exist`);
    return;
  }

  const trainees = loadTraineeData();
  if (!trainees) {
    return;
  }
  const trainee = trainees.find((person) => person.id === Number(traineeId));
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${traineeId} does not exist`);
    return;
  }

  if (course.participants.includes(trainee.id)) {
    console.log('ERROR: The Trainee has already joined this course');
    return;
  }

  if (course.participants.length >= MAX_PARTICIPANTS) {
    console.log('ERROR: The course is full.');
    return;
  }

  const traineeCourses = courses.filter((existingCourse) =>
    existingCourse.participants.includes(trainee.id)
  );
  if (traineeCourses.length >= MAX_COURSES_PER_TRAINEE) {
    console.log('ERROR: A trainee is not allowed to join more than 5 courses.');
    return;
  }

  course.participants.push(trainee.id);

  if (!saveCourseData(courses)) {
    return;
  }

  console.log(`${trainee.firstName} ${trainee.lastName} Joined ${course.name}`);
}

function leaveCourse(courseId, traineeId) {
  if (!courseId || !traineeId) {
    console.log('ERROR: Must provide course ID and trainee ID');
    return;
  }

  const courses = loadCourseData();
  if (!courses) {
    return;
  }
  const course = findCourseById(courses, courseId);
  if (!course) {
    console.log(`ERROR: Course with ID ${courseId} does not exist`);
    return;
  }

  const trainees = loadTraineeData();
  if (!trainees) {
    return;
  }
  const trainee = trainees.find((person) => person.id === Number(traineeId));
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${traineeId} does not exist`);
    return;
  }

  if (!course.participants.includes(trainee.id)) {
    console.log('ERROR: The Trainee did not join the course');
    return;
  }

  course.participants = course.participants.filter(
    (participantId) => participantId !== trainee.id
  );

  if (!saveCourseData(courses)) {
    return;
  }

  console.log(`${trainee.firstName} ${trainee.lastName} Left ${course.name}`);
}

function getCourse(id) {
  const courses = loadCourseData();
  if (!courses) {
    return;
  }
  const course = findCourseById(courses, id);

  if (!course) {
    console.log(`ERROR: Course with ID ${id} does not exist`);
    return;
  }

  const trainees = loadTraineeData();
  if (!trainees) {
    return;
  }

  console.log(`${course.id} ${course.name} ${course.startDate}`);
  const participants = trainees.filter((trainee) =>
    course.participants.includes(trainee.id)
  );

  console.log(`Participants (${participants.length}):`);

  participants.forEach((participant) => {
    console.log(
      `- ${participant.id} ${participant.firstName} ${participant.lastName}`
    );
  });
}

function getAllCourses() {
  const courses = loadCourseData();
  if (!courses) {
    return;
  }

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
  if (subcommand === 'ADD') {
    addCourse(args[0], args[1]);
  } else if (subcommand === 'UPDATE') {
    updateCourse(args[0], args[1], args[2]);
  } else if (subcommand === 'DELETE') {
    deleteCourse(args[0]);
  } else if (subcommand === 'JOIN') {
    joinCourse(args[0], args[1]);
  } else if (subcommand === 'LEAVE') {
    leaveCourse(args[0], args[1]);
  } else if (subcommand === 'GET') {
    getCourse(args[0]);
  } else if (subcommand === 'GETALL') {
    getAllCourses();
  } else {
    console.log('ERROR: Unknown command');
  }
}
