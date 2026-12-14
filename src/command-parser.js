export function parseCommand(userInput) {
  const parts = userInput.trim().split(/\s+/);
  const command = parts[0];
  const subcommand = parts[1];
  const args = parts.slice(2);
  return { command, subcommand, args };
}
