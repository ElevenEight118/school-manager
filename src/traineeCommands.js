import { saveTraineeData, loadTraineeData } from './storage.js';

function addTrainee(args) {
  const firstName = args[0];
  const lastName = args[1];

  if (!firstName || !lastName) {
    console.log('ERROR: Must provide first and last name');
    return;
  }

  const trainees = loadTraineeData();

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
    console.log('ERROR: Failed to save trainee data');
    return;
  }

  console.log(`CREATED: ${id} ${firstName} ${lastName}`);
}

export function updateTrainee(args) {
  const id = Number(args[0]);
  const firstName = args[1];
  const lastName = args[2];

  if (!args[0] || args[0].trim() === '') {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  if (!Number.isInteger(id) || id < 0) {
    console.log('ERROR: Invalid trainee ID');
    return;
  }

  if (
    !firstName ||
    !lastName ||
    firstName.trim() === '' ||
    lastName.trim() === ''
  ) {
    console.log('ERROR: Must provide first and last name');
    return;
  }

  const trainees = loadTraineeData();
  const trainee = trainees.find((t) => t.id === id);
  if (!trainee) {
    console.log(`ERROR: Trainee not found`);
    return;
  }
  trainee.firstName = firstName;
  trainee.lastName = lastName;
  const saved = saveTraineeData(trainees);
  if (!saved) {
    console.log('ERROR: Failed to save trainee data');
    return;
  }

  console.log(`UPDATED: ${id} ${firstName} ${lastName}`);
}

function deleteTrainee(args) {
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
  const traineeExists = trainees.some((t) => t.id === id);

  if (!traineeExists) {
    console.log('ERROR: Trainee not found');
    return;
  }

  const updatedTrainees = trainees.filter((t) => t.id !== id);

  const saved = saveTraineeData(updatedTrainees);

  if (!saved) {
    return;
  }

  console.log(`DELETED: ${id}`);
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
  const trainee = trainees.find((t) => t.id === id);
  if (!trainee) {
    console.log('ERROR: Trainee not found');
    return;
  }

  console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
}

function fetchAllTrainees() {
  // TODO: Implement the logic
}

export function handleTraineeCommand(subcommand, args) {
  // Read the subcommand and call the appropriate function with the arguments
}
