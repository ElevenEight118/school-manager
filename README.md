# School Management CLI

A command-line application for managing trainees, courses and course enrolments.
Built as the Week 7 group project of the HackYourFuture Core Program.

**Team:** Shamisa Ahmadi ([@chamisaw](https://github.com/chamisaw)) and Hassan Alkhalaf ([@ElevenEight118](https://github.com/ElevenEight118))

## Getting started

You need Node.js and npm.

```
git clone https://github.com/ElevenEight118/school-manager.git
cd school-manager
npm install
npm start
```

Type a command and press Enter. Type `QUIT` to exit.

## Commands

### Trainees

| Command | Example | Output |
|---|---|---|
| `TRAINEE ADD <firstName> <lastName>` | `TRAINEE ADD John Doe` | `CREATED: 12345 John Doe` |
| `TRAINEE UPDATE <ID> <firstName> <lastName>` | `TRAINEE UPDATE 12345 Jane Doe` | `UPDATED: 12345 Jane Doe` |
| `TRAINEE DELETE <ID>` | `TRAINEE DELETE 12345` | `DELETED: 12345 Jane Doe` |
| `TRAINEE GET <ID>` | `TRAINEE GET 12345` | The trainee and the courses they joined |
| `TRAINEE GETALL` | `TRAINEE GETALL` | All trainees sorted by last name, and the total |
| `TRAINEE SEARCH <query>` | `TRAINEE SEARCH jo` | Trainees whose first or last name matches (not case sensitive) |

### Courses

| Command | Example | Output |
|---|---|---|
| `COURSE ADD <name> <startDate>` | `COURSE ADD JavaScript 2027-02-01` | `CREATED: 87421 JavaScript 2027-02-01` |
| `COURSE UPDATE <ID> <name> <startDate>` | `COURSE UPDATE 87421 React 2027-03-01` | `UPDATED: 87421 React 2027-03-01` |
| `COURSE DELETE <ID>` | `COURSE DELETE 87421` | `DELETED: 87421 React` |
| `COURSE JOIN <courseID> <traineeID>` | `COURSE JOIN 87421 12345` | `John Doe Joined JavaScript` |
| `COURSE LEAVE <courseID> <traineeID>` | `COURSE LEAVE 87421 12345` | `John Doe Left JavaScript` |
| `COURSE GET <ID>` | `COURSE GET 87421` | The course and its participants |
| `COURSE GETALL` | `COURSE GETALL` | All courses sorted by start date, and the total |

Dates use the `yyyy-MM-dd` format. The IDs above are examples: every trainee and course gets a random unique ID between 0 and 99999.

### HTML report

| Command | Example | Output |
|---|---|---|
| `EXPORT HTML <fileName>` | `EXPORT HTML report.html` | `SAVED report.html` |

This creates an HTML report with all trainees and courses, including the participants of each course. Open the file in a browser to see it. The file name must end with `.html`.

## Rules

- A course can have at most 20 participants. When it is full, `COURSE GETALL` shows `FULL`.
- A trainee can join at most 5 courses.
- A trainee can't join the same course twice.
- When a trainee is deleted, they are also removed from all their courses.
- Every error message follows the project specification, for example `ERROR: Course with ID 99 does not exist`.

## Data

The data is saved in two JSON files, so it is still there after the app closes:

- `data/trainees.json`
- `data/courses.json`

The app protects this data:

- If a data file is missing, the app starts with an empty list and creates the file on the next save.
- If a data file is broken (invalid JSON or invalid course objects), the app prints an error and stops the command, so the file is never overwritten.
- A success message is only printed when the data was really saved.

## Tests

```
npx vitest run
```

The tests cover:

- date validation, including leap years (`isValidDate`)
- finding a course by ID (`findCourseById`)
- checking course data (`isValidCourseList`)
- EXPORT HTML file names and escaping of `&`, `<` and `>`
- deleting a trainee and cleaning up their courses

## Project structure

```
src/
  index.js            Starts the app and reads the user's commands
  command-parser.js   Splits a command into command, subcommand and arguments
  traineeCommands.js  Trainee commands
  courseCommands.js   Course commands
  exportCommands.js   EXPORT HTML
  storage.js          Reads and writes the JSON data files
tests/                Vitest tests
data/                 trainees.json and courses.json
```

![Diagram of the architecture](./assets/architecture-chart.png)

## How we worked

We split the work: Shamisa built the course commands, the data storage, EXPORT HTML and the data protection, and Hassan built the trainee commands, the command parser, the CLI and TRAINEE SEARCH. Every feature was made on its own branch and merged through a pull request after a code review.

The project specification is on the [HackYourFuture Hub](https://hub.hackyourfuture.nl/core-program-week-7).
