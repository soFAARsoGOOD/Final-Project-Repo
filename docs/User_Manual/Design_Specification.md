# Quarterly Employee Evaluation App — Design Specification

## 1. Purpose

The application is a browser-based prototype for recording quarterly employee
evaluations. An administrator can calculate and save an evaluation. An employee can
view the score and comments associated with their account for the current and
previous three quarters.

## 2. Scope and users

### Administrator

- Opens the evaluation form.
- Selects an employee, quarter, and evaluation date.
- Enters a score from 1 to 5 for each evaluation criterion.
- Enters optional comments and calculates the average score.
- Opens the history page and selects an employee to review quarterly results.

### Employee

- Signs in using the employee's name as the username.
- Views quarterly scores and comments associated with that employee.
- Cannot select another employee in the normal page interface.

### Prototype limitation

Sign-in and role routing are implemented entirely in client-side JavaScript.
Passwords are not checked, and browser storage can be read or changed by the user.
Page redirects and hidden controls are interface behavior, not security boundaries.
This prototype must not be used for real authentication or confidential personnel
data.

## 3. Application structure

The application is static HTML, CSS, and JavaScript; it has no server, API, database,
build system, or external runtime dependencies.

| File | Responsibility |
| --- | --- |
| `login.html` / `login.js` | Collect a username and non-empty password, then route the prototype user by role. |
| `auth.js` | Store the current prototype user in `sessionStorage`, check page roles, and sign out. |
| `index.html` / `script.js` | Render the administrator evaluation form, calculate scores, and save records. |
| `history.html` / `history.js` | Render the last four quarters for an administrator-selected employee or the signed-in employee. |
| `style.css` | Shared layout, form, table, and responsive styles. |

## 4. Main flows

### Sign-in

1. The user enters `admin` or an employee name as the username and a non-empty
   password.
2. The prototype assigns the administrator role to `admin`; recognized employee
   names receive the employee role.
3. The current username and role are written to `sessionStorage`.
4. Administrators are routed to the evaluation page. Employees are routed to the
   history page.
5. Signing out clears the session value and returns to the sign-in page.

Passwords are not validated or retained. This flow demonstrates the intended
navigation only.

### Evaluation

1. The administrator selects an employee, quarter, and date.
2. Each criterion must have a numeric value from 1 through 5.
3. The application calculates the arithmetic mean and displays it to two decimal
   places.
4. The record, including comments and a save timestamp, is appended to browser
   `localStorage`.
5. The selected employee's most recently saved score is refreshed on the form.

### History

The history page computes the current quarter from the browser's local date and
shows it along with the prior three quarters. For each quarter, it displays the
latest saved matching record, its evaluation date, score, and comments. Empty
quarters are shown with a no-evaluation message.

## 5. Data design

### Evaluation record

Records are JSON objects stored in the `employeeQuarterlyScores` localStorage array:

| Field | Type | Description |
| --- | --- | --- |
| `employee` | string | Employee name selected on the evaluation form. |
| `quarter` | string | Quarter identifier (`Q1` through `Q4`). |
| `year` | number | Year taken from the evaluation date. |
| `evaluatedOn` | string | Evaluation date in `YYYY-MM-DD` form. |
| `score` | number | Arithmetic mean of the criteria scores. |
| `comments` | string | Trimmed comments entered by the administrator. |
| `savedAt` | string | ISO timestamp used to determine the latest saved record. |

Older records without a `comments` field display “No comment provided.”

### Prototype session

`sessionStorage` stores the current prototype user's username and role under
`employeeScoreDemoUser`. This data controls client-side page routing only; it is
not an authentication credential.

## 6. Evaluation criteria

The evaluation form includes ten criteria:

1. Positive Attitude
2. Productive Teamwork
3. Professional Language & Demeanor
4. Calm Under Pressure
5. Sense of Urgency
6. Accuracy of Work
7. Effective Communication
8. Productivity
9. Quality of Work
10. Dependability

Each criterion is scored from 1 to 5. The displayed overall score is the sum of
valid criterion scores divided by the number of criteria, rounded for display to
two decimal places.

## 7. Data handling and security limitations

- Evaluation records are stored in browser `localStorage`, not on a server.
- Anyone with access to the browser profile can inspect, modify, or remove records.
- Client-side role checks can be bypassed and do not provide authorization.
- The password field does not verify the supplied password.
- Data is not encrypted, backed up, synchronized, or centrally managed.
- Moving beyond a classroom/demo prototype requires server-side authentication,
  server-enforced authorization, protected storage, and an appropriate deployment
  environment.

## 8. Constraints and assumptions

- The application is intended to run in a modern browser with JavaScript enabled.
- The evaluation date determines the record's year; the quarter is selected
  separately on the form.
- History is based on the browser's current date and displays four calendar
  quarters, including the current quarter.
- Users on different browsers or devices do not share stored evaluations.
