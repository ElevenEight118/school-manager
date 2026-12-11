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

function updateTrainee(args) {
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

function deleteTrainee() {
  // TODO: Implement the logic
}

function fetchTrainee() {
  // TODO: Implement the logic
}

function fetchAllTrainees() {
  // TODO: Implement the logic
}

export function handleTraineeCommand(subcommand, args) {
  // Read the subcommand and call the appropriate function with the arguments
}
