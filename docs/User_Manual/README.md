# Quarterly Employee Evaluation App

This folder contains project documentation for the Quarterly Employee Evaluation App.
The app lets an administrator record employee evaluations and lets each employee view
their own quarterly score history and comments.

## Run the app

Open `login.html` in a modern browser. This is a static, browser-only prototype and
does not require a build step or package installation.

The prototype accepts `admin` as the administrator username and the employee names
shown in the evaluation dropdown as employee usernames. A non-empty password is
required by the form, but passwords are not validated. This is not real
authentication; do not enter real credentials or use the app to protect confidential
employee information.

## Main files

- `login.html`, `login.js`, `auth.js` — prototype sign-in and role-based page routing.
- `index.html`, `script.js` — evaluation form, average score calculation, and saving.
- `history.html`, `history.js` — quarterly score and comment history.
- `style.css` — shared page styles.

## Data behavior

Evaluations are stored in the browser's `localStorage` under
`employeeQuarterlyScores`. Each record includes the employee, quarter, year,
evaluation date, calculated score, comments, and save timestamp. The most recent
four quarters are shown in the history view. Data is local to the browser and is not
shared with other users or synchronized to a server.

## Documentation

- [Design specification](./Design_Specification.md) describes the current app
  structure, behavior, data model, and limitations.
- The [formal Software Design Document](./Software_Design_Document/SDD_final.docx)
  contains the project's existing design-document deliverable.
- The [formal Software Requirements Specification](./Software_Requirement_Specification/SRS_final.docx)
  contains the project's existing requirements-document deliverable.
