import { saveTraineeData, loadTraineeData } from './storage.js';

function addTrainee(args) {
  const firstName = args[0];
  const lastName = args[1];

  if (!firstName || !lastName) {
    console.error('ERROR: Must provide first and last name');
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
    console.error('ERROR: Failed to save trainee data');
    return;
  }

  console.log(`CREATED: ${id} ${firstName} ${lastName}`);
}

function updateTrainee() {
  // TODO: Implement the logic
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
