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

- [User Manual (LaTeX)](./docs/User_Manual/User_Manual.tex)
- [Design Specification (LaTeX)](./docs/User_Manual/Design_Specification.tex)
- [Design Specification (Markdown)](./docs/User_Manual/Design_Specification.md)
- [Software Design Document (SDD)](./docs/Software_Design_Document/group7_SDD.tex)
- [Software Requirements Specification (SRS)](./docs/Software_Requirement_Specification/group7_SRS.tex)
- [Snapshot Objectives](./docs/Snapshot_Objectives/Snapshot_Objectives.tex)
- [Workflow Diagrams](./docs/User_Manual/Group7_Workflow_Diagrams.pdf)
- [TestRail Reports](./TestRail/)

## Project Management

[Jira Board – Quarterly Evaluation App](https://calstatela-group-7.atlassian.net/jira/software/projects/QEA/boards/71)

## Final Project Presentation

[Watch our final project presentation on YouTube](https://youtu.be/VRcGy_gaFW0)
