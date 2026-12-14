import fs from 'node:fs';
import { loadCourseData, loadTraineeData } from './storage.js';

export function isHtmlFileName(fileName) {
  return fileName.substring(fileName.length - 5) === '.html';
}

export function escapeHtml(text) {
  const value = `${text}`;
  let result = '';
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if (char === '&') {
      result += '&amp;';
    } else if (char === '<') {
      result += '&lt;';
    } else if (char === '>') {
      result += '&gt;';
    } else {
      result += char;
    }
  }
  return result;
}

function exportHtml(fileName) {
  if (!fileName) {
    console.log('ERROR: Must provide a file name');
    return;
  }

  if (!isHtmlFileName(fileName)) {
    console.log('ERROR: File name must end with .html');
    return;
  }

  const courses = loadCourseData();
  if (!courses) {
    return;
  }

  const trainees = loadTraineeData();
  if (!trainees) {
    return;
  }

  let traineeRows = '';
  trainees.forEach((trainee) => {
    traineeRows += `<tr><td>${escapeHtml(trainee.id)}</td><td>${escapeHtml(trainee.firstName)}</td><td>${escapeHtml(trainee.lastName)}</td></tr>`;
  });

  let courseRows = '';
  courses.forEach((course) => {
    const full = course.participants.length >= 20 ? 'FULL' : '';
    let names = '';
    course.participants.forEach((participantId) => {
      const trainee = trainees.find((t) => t.id === participantId);
      if (trainee) {
        if (names !== '') {
          names += ', ';
        }
        names += `${escapeHtml(trainee.firstName)} ${escapeHtml(trainee.lastName)}`;
      }
    });
    courseRows += `<tr><td>${course.id}</td><td>${escapeHtml(course.name)}</td><td>${escapeHtml(course.startDate)}</td><td>${course.participants.length}</td><td>${names}</td><td>${full}</td></tr>`;
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>School Report</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #eef5fc;
      color: #2f4a6d;
      margin: 0;
      padding: 40px;
    }
    h1 {
      text-align: center;
      color: #2f4a6d;
    }
    h2 {
      color: #4a6f99;
      margin-top: 40px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(47, 74, 109, 0.1);
    }
    th {
      background-color: #a7c7e7;
      color: #2f4a6d;
      text-align: left;
      padding: 12px;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #dbe8f5;
    }
    tr:nth-child(even) td {
      background-color: #f5f9fe;
    }
    .courses td:last-child {
      color: #3b6ea5;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>School Report</h1>

  <h2>Trainees (${trainees.length})</h2>
  <table>
    <tr><th>ID</th><th>First name</th><th>Last name</th></tr>
    ${traineeRows}
  </table>

  <h2>Courses (${courses.length})</h2>
  <table class="courses">
    <tr><th>ID</th><th>Name</th><th>Start date</th><th>Participants</th><th>Names</th><th>Status</th></tr>
    ${courseRows}
  </table>
</body>
</html>`;

  try {
    fs.writeFileSync(fileName, html);
  } catch (error) {
    console.log('ERROR: Could not save the file');
    return;
  }

  console.log(`SAVED ${fileName}`);
}

export function handleExportCommand(subcommand, args) {
  if (subcommand === 'HTML') {
    exportHtml(args[0]);
  } else {
    console.log('ERROR: Unknown command');
  }
}
