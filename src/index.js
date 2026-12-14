import { parseCommand } from './command-parser.js';
import readline from 'node:readline';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
import { handleExportCommand } from './exportCommands.js';

// This is the entry point of your application.
// Ask user for input, parse the command, and call the appropriate function from courseCommands.js or traineeCommands.js based on the command.

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askCommand() {
  rl.question('Enter command: ', (command) => {
    const parsed = parseCommand(command);

    if (parsed.command === 'QUIT' || parsed.command === 'q') {
      console.log('Goodbye!');
      rl.close();
      return;
    }
    if (parsed.command === 'TRAINEE') {
      handleTraineeCommand(parsed.subcommand, parsed.args);
    } else if (parsed.command === 'COURSE') {
      handleCourseCommand(parsed.subcommand, parsed.args);
    } else if (parsed.command === 'EXPORT') {
      handleExportCommand(parsed.subcommand, parsed.args);
    } else {
      console.log(`Unknown command ${parsed.command}`);
    }
    askCommand();
  });
}
askCommand();
