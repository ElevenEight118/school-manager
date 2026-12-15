import {
  saveTraineeData,
  loadTraineeData,
  saveCourseData,
  loadCourseData,
} from './storage.js';

function addTrainee(args) {
  const firstName = args[0];
  const lastName = args[1];

  if (!firstName || !lastName) {
    console.log('ERROR: Must provide first and last name');
    return;
  }

  const trainees = loadTraineeData();
  if (trainees === null) {
    return;
  }

  let id = Math.floor(Math.random() * 100000);
  while (trainees.some((trainee) => trainee.id === id)) {
    id = Math.floor(Math.random() * 100000);
  }

  const newTrainee = {
    id,
    firstName,
    lastName,
  };

  trainees.push(newTrainee);
  const saved = saveTraineeData(trainees);
  if (!saved) {
    return;
  }

  console.log(`CREATED: ${id} ${firstName} ${lastName}`);
}

export function updateTrainee(args) {
  const id = Number(args[0]);
  const firstName = args[1];
  const lastName = args[2];
  if (
    !args[1] ||
    args[1].trim() === '' ||
    !args[2] ||
    args[2].trim() === '' ||
    !args[0] ||
    args[0].trim() === ''
  ) {
    console.log('ERROR: Must provide ID, first name and last name');
    return;
  }

  if (!Number.isInteger(id) || id < 0) {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  const trainees = loadTraineeData();
  if (trainees === null) {
    return;
  }
  const trainee = trainees.find((t) => t.id === id);
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }
  trainee.firstName = firstName;
  trainee.lastName = lastName;
  const saved = saveTraineeData(trainees);
  if (!saved) {
    return;
  }

  console.log(`UPDATED: ${id} ${firstName} ${lastName}`);
}

export function deleteTrainee(args) {
  const id = Number(args[0]);

  if (!args[0] || args[0].trim() === '') {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  if (!Number.isInteger(id) || id < 0) {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  const trainees = loadTraineeData();
  if (trainees === null) {
    return;
  }
  const courses = loadCourseData();
  if (courses === null) {
    return;
  }
  const trainee = trainees.find((t) => t.id === id);

  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }

  for (const course of courses) {
    if (!Array.isArray(course.participants)) {
      console.log(`ERROR: Invalid course participants data`);
      return;
    }
  }
  const updatedTrainees = trainees.filter((t) => t.id !== id);
  for (const course of courses) {
    course.participants = course.participants.filter((t) => t !== id);
  }
  const saved = saveTraineeData(updatedTrainees);
  if (!saved) {
    return;
  }

  const coursesSaved = saveCourseData(courses);
  if (!coursesSaved) {
    const restored = saveTraineeData(trainees);
    if (!restored) {
      console.log('ERROR: Could not restore trainee data');
      return;
    }
    return;
  }

  console.log(`DELETED: ${id} ${trainee.firstName} ${trainee.lastName}`);
}

function fetchTrainee(args) {
  const id = Number(args[0]);

  if (!args[0] || args[0].trim() === '') {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  if (!Number.isInteger(id) || id < 0) {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  const trainees = loadTraineeData();
  if (trainees === null) {
    return;
  }

  const courses = loadCourseData();
  if (courses === null) {
    return;
  }
  const trainee = trainees.find((t) => t.id === id);
  if (!trainee) {
    console.log(`ERROR: Trainee with ID ${id} does not exist`);
    return;
  }

  const enrolledCourses = courses.filter((course) =>
    course.participants.includes(id)
  );
  console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  if (enrolledCourses.length <= 0) {
    console.log(`Courses: None`);
  } else {
    const courseNames = enrolledCourses.map((course) => course.name);
    console.log(`Courses: ${courseNames.join(', ')}`);
  }
}

function fetchAllTrainees() {
  const trainees = loadTraineeData();

  if (trainees === null) {
    return;
  }

  trainees.sort((a, b) => a.lastName.localeCompare(b.lastName));

  console.log('Trainees:');

  for (const trainee of trainees) {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  }

  console.log();
  console.log(`Total: ${trainees.length}`);
}

function searchTrainees(args) {
  const query = args[0];

  if (!query) {
    console.log('ERROR: Must provide a query');
    return;
  }

  const trainees = loadTraineeData();

  if (trainees === null) {
    return;
  }

  const searchQuery = query.toLowerCase();

  const results = trainees.filter((trainee) => {
    return (
      trainee.firstName.toLowerCase().includes(searchQuery) ||
      trainee.lastName.toLowerCase().includes(searchQuery)
    );
  });

  console.log('Results:');

  for (const trainee of results) {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  }

  console.log();
  console.log(`Total: ${results.length}`);
}
export function handleTraineeCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      addTrainee(args);
      break;
    case 'UPDATE':
      updateTrainee(args);
      break;
    case 'DELETE':
      deleteTrainee(args);
      break;
    case 'GET':
      fetchTrainee(args);
      break;
    case 'GETALL':
      fetchAllTrainees();
      break;
    case 'SEARCH':
      searchTrainees(args);
      break;
    default:
      console.log(`ERROR: Unknown subcommand ${subcommand}`);
  }
}
