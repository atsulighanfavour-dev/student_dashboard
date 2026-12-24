# student_dashboard
This is my first structured practical project where i would be programming advance javaScript. 

# SDU Computing Student Data Dashboard

A student management dashboard built with **HTML, CSS, and Vanilla JavaScript** for Southern Delta University (SDU), Ozoro.

## Project Overview

The SDU Computing Student Data Dashboard is a beginner-friendly frontend development project designed to organize and manage student information.

The project focuses on applying fundamental JavaScript concepts to a practical student management system.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Git
- GitHub

## Planned Features

- Dashboard overview and student statistics
- Add student records
- Display student records
- Search and filter students
- Save student information using Local Storage

## Project Structure

```text
student_dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Development Progress

### Project Foundation

- Created the project directory.
- Created the HTML, CSS, and JavaScript files.
- Initialized a local Git repository.
- Created the first Git commit.
- Created and connected a GitHub repository.
- Synchronized the local and remote repositories.
- Uploaded the project to GitHub.
- Built the initial semantic HTML structure.

# PROFESSIONAL DEVELOPMENT WORKFLOW

The following workflow will guide subsequent development stages:

1. Plan the feature.
2. Implement the code.
3. Test the implementation.
4. Correct identified errors.
5. Update project documentation.
6. Stage relevant files.
7. Create a meaningful Git commit.
8. Push changes to GitHub.
9. Verify the remote repository.


## Learning Objectives

Through this project, I aim to improve my understanding of:

- Semantic HTML
- CSS layouts and styling
- JavaScript DOM manipulation
- DOM events
- Array methods
- Local Storage
- Git and GitHub workflows

## Project Status

**In Development**

This project is being developed incrementally as part of my frontend engineering learning journey.

## Development Documentation

**Project:** SDU Computing Student Data Dashboard  
**Institution:** Southern Delta University (SDU), Ozoro  
**Development Approach:** Frontend Development  
**Status:** In Development

---

# STAGE 1: PROJECT FOUNDATION

### Objective
Establish the project environment and organize its source files.

### Activities Completed
- Created the project directory: `student_dashboard`.
- Opened the project in Visual Studio Code.
- Created three source files:
  - `index.html`
  - `style.css`
  - `script.js`
- Established a separation of concerns between HTML, CSS, and JavaScript.

### Technical Understanding
- HTML defines the structure.
- CSS controls presentation.
- JavaScript implements functionality.

---

# STAGE 2: LOCAL VERSION CONTROL

### Objective
Establish Git version control for tracking project changes.

### Commands Used

```bash
git init
git status
```

### Activities Completed
- Initialized a local Git repository.
- Checked the repository status.
- Identified the three project files as untracked files.

### Technical Understanding
A repository stores project files and tracks their development history.

Git is a distributed version control system that helps developers manage changes to source code.

---

# STAGE 3: STAGING AND INITIAL COMMIT

### Objective
Record the initial project structure in Git.

### Commands Used

```bash
git add .
git status
```

```bash
git commit -m "Initial commit: student dashboard setup"
```

### Activities Completed
- Added project files to the staging area.
- Verified the staged changes.
- Created the initial commit.
- Verified the commit using:

```bash
git log --oneline
```

### Technical Understanding
- Staging selects changes for the next commit.
- A commit records a snapshot of the project.
- Commit messages describe the changes being recorded.

---

# STAGE 4: GITHUB REPOSITORY CREATION

### Objective
Create an online repository for hosting the project.

### Repository Details

**Repository name:** `student_dashboard`

**GitHub account:** `atsulighanfavour-dev`

**Repository URL:**

https://github.com/atsulighanfavour-dev/student_dashboard

### Activities Completed
- Created a public GitHub repository.
- Enabled the README option during repository creation.
- Prepared the remote repository for synchronization.

---

# STAGE 5: CONNECTING LOCAL AND REMOTE REPOSITORIES

### Objective
Connect the local Git repository to GitHub.

### Command Used

```bash
git remote add origin https://github.com/atsulighanfavour-dev/student_dashboard.git
```

### Verification Command

```bash
git remote -v
```

### Activities Completed
- Added GitHub as the remote repository.
- Verified the remote URL.
- Confirmed the fetch and push connections.

### Technical Understanding

- `remote`: manages connections to remote repositories.
- `origin`: conventional name for the primary remote.
- `fetch`: retrieves information from the remote repository.
- `push`: uploads local commits to the remote repository.

---

# STAGE 6: REPOSITORY SYNCHRONIZATION

### Objective
Synchronize the local and remote repository histories.

### Challenge Encountered
The GitHub repository contained a README commit, while the local repository already had an independent initial commit.

### Command Used

```bash
git pull origin main --allow-unrelated-histories
```

Git opened Vim to request confirmation of the merge commit message.

### Resolution

Used the following Vim command:

```text
:wq
```

This saved the merge message and exited the editor.

### Technical Understanding
A merge combines changes and histories from different branches or repository histories.

The `--allow-unrelated-histories` option allows Git to merge histories that do not share a common ancestor.

---

# STAGE 7: BRANCH MANAGEMENT AND FIRST PUSH

### Objective
Align the local branch with the GitHub branch and upload the project.

### Challenge Encountered
The local branch was named `master`, while the GitHub branch was named `main`.

### Verification Command

```bash
git branch
```

### Resolution

Renamed the local branch:

```bash
git branch -M main
```

Uploaded the project:

```bash
git push -u origin main
```

### Activities Completed
- Identified the branch naming difference.
- Renamed the local branch to `main`.
- Successfully pushed the project to GitHub.

### Technical Understanding
A branch provides an independent line of development.

The `-u` option establishes an upstream tracking relationship between the local branch and its remote counterpart.

---

# STAGE 8: HTML DASHBOARD STRUCTURE

### Objective
Build the initial semantic HTML structure of the dashboard.

### Technologies
HTML5

### Structure Implemented

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SDU Student Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header>
        <h1>SDU Student Dashboard</h1>
        <p>Student Management System</p>
    </header>

    <main>

        <section class="dashboard-header">
            <h2>Dashboard Overview</h2>
            <p>Welcome to the SDU Student Management Dashboard.</p>
        </section>

        <section class="statistics">

            <div class="stat-card">
                <h3>Total Students</h3>
                <p id="totalStudents">0</p>
            </div>

            <div class="stat-card">
                <h3>Departments</h3>
                <p id="totalDepartments">0</p>
            </div>

            <div class="stat-card">
                <h3>Academic Levels</h3>
                <p id="totalLevels">0</p>
            </div>

        </section>

    </main>

    <script src="script.js"></script>
</body>
</html>
```

### Components Implemented

1. Header section.
2. Dashboard overview section.
3. Statistics section.
4. Total Students card.
5. Departments card.
6. Academic Levels card.
7. CSS and JavaScript file connections.

### Technical Understanding

- Semantic HTML communicates the meaning of webpage elements.
- `<header>` defines introductory content.
- `<main>` identifies the main content.
- `<section>` groups related content.
- `<div>` groups elements for styling and layout.
- `class` provides a reusable styling selector.
- `id` provides a unique identifier for an element.

---

# STAGE 9: CSS STYLING AND RESPONSIVE DESIGN

### Objective
Transform the basic HTML structure into a visually organized dashboard that adapts to different screen sizes.

### Technologies
CSS3

### General Styling Implemented

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f1f5f9;
    color: #1e293b;
}
```

### Header Styling

```css
header {
    background-color: #0f172a;
    color: white;
    padding: 25px;
}

header h1 {
    margin-bottom: 8px;
}
```

### Main Content Styling

```css
main {
    padding: 30px;
}

.dashboard-header {
    margin-bottom: 25px;
}

.dashboard-header h2 {
    margin-bottom: 8px;
}
```

### Statistics Grid

```css
.statistics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

### Statistics Cards

```css
.stat-card {
    background-color: white;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.stat-card h3 {
    margin-bottom: 15px;
    color: #64748b;
}

.stat-card p {
    font-size: 30px;
    font-weight: bold;
    color: #2563eb;
}
```

### Responsive Design

```css
@media (max-width: 768px) {
    .statistics {
        grid-template-columns: 1fr;
    }

    main {
        padding: 20px;
    }

    header {
        padding: 20px;
    }
}
```

### Technical Understanding

- CSS Grid organizes content into rows and columns.
- `repeat(3, 1fr)` creates three equal-width columns.
- `gap` controls spacing between grid items.
- `border-radius` creates rounded corners.
- `box-shadow` creates depth around elements.
- Media queries allow layouts to adapt to screen sizes.
- `grid-template-columns: 1fr` creates a single-column layout.

**Testing status:** Responsive CSS has been added. Final browser and mobile viewport verification is pending confirmation.

---


### Stage 10 — Dashboard Testing and Responsive Verification

- Verified dashboard display on desktop.
- Confirmed three statistic cards display horizontally.
- Tested mobile responsiveness.
- Confirmed statistic cards stack vertically on mobile.
- Verified text readability.
- Confirmed no unwanted horizontal scrolling.
- Reviewed the overall dashboard layout.

**Testing Result:** All five layout checks passed.

# SDU STUDENT DATA DASHBOARD
## Day 30 — Stage 11 and Stage 12 Documentation

---

# STAGE 11: DOCUMENTATION, VERSION CONTROL AND GITHUB DEPLOYMENT

### Objective
Document the completed dashboard foundation, record the development milestone in Git, and synchronize the project with GitHub.

### Activities Completed

- Updated `README.md` with the development progress.
- Documented the responsive dashboard implementation.
- Recorded the results of the five layout tests.
- Staged the relevant project files.
- Created a meaningful Git commit.
- Successfully pushed the changes to GitHub.

### Git Commands Used

**1. Stage project files**

```bash
git add index.html style.css README.md
```

**2. Create commit**

```bash
git commit -m "feat: build responsive student dashboard foundation"
```

**3. Push changes**

```bash
git push
```

**4. Verify repository status**

```bash
git status
```

### Professional Concepts Learned

**Git staging:** Selecting changes for the next commit.

**Git commit:** Recording a snapshot of project changes.

**Git push:** Uploading local commits to the remote repository.

**Commit convention:** Using meaningful messages to describe project changes.

### Development Outcome

The responsive dashboard foundation and its documentation were successfully pushed to GitHub.

---

# STAGE 12: FINAL PROJECT FOUNDATION REVIEW

### Objective
Review the completed project foundation and establish readiness for the next development phase.

### Project Components Reviewed

| Component | Implementation |
|---|---|
| Project structure | HTML, CSS and JavaScript files |
| HTML | Semantic dashboard structure |
| CSS | Initial dashboard styling |
| CSS Grid | Three-column statistics layout |
| Responsive design | Desktop and mobile layouts |
| Git | Local version control |
| GitHub | Remote repository |
| README | Project documentation |

### Testing Results

The dashboard was evaluated against five initial interface requirements.

| Test | Result |
|---|---|
| Three statistic cards on desktop | Passed |
| Vertical card arrangement on mobile | Passed |
| Text readability | Passed |
| No unwanted horizontal scrolling | Passed |
| Organized dashboard appearance | Passed |

**Overall result:** All five layout checks passed.

### Technical Knowledge Acquired

By completing the first 12 stages, the developer practised:

- Project initialization and organization.
- Git repository management.
- GitHub remote repository configuration.
- Branch management.
- Repository synchronization and merging.
- Semantic HTML development.
- CSS styling and layout.
- CSS Grid.
- Responsive design using media queries.
- Interface testing.
- Technical documentation.
- Conventional commit messages.

### Final Development Status

**Day:** 30

**Stages completed:** 12 of 12

**Project:** SDU Student Data Dashboard

**Technology stack:** HTML5, CSS3 and Vanilla JavaScript

**Version control:** Git and GitHub

**Project status:** Foundation completed; application functionality still under development.

---

# NEXT DEVELOPMENT PHASE

## DAY 31 — STUDENT REGISTRATION INTERFACE

The objective is to move from a static dashboard interface toward an interactive student management application.

### 1. Day 31 Learning Objectives

The objectives for Day 31 were to:

1. Understand HTML forms and input elements.
2. Build a student registration interface.
3. Style form elements using CSS.
4. Handle form submission using JavaScript.
5. Collect student information from HTML inputs.
6. Create JavaScript objects representing student records.
7. Display student records dynamically.
8. Manage multiple student records using arrays.

### 2. HTML Form Development

A registration form was created with the following fields:

- Full Name
- Registration Number
- Department
- Academic Level

A submit button was added to initiate registration.

**Important HTML elements learned:**

| Element | Purpose |
|---|---|
| `<form>` | Groups fields for submission |
| `<input>` | Collects user information |
| `<label>` | Describes an input field |
| `<select>` | Creates a dropdown menu |
| `<option>` | Defines dropdown choices |
| `<button>` | Provides an action |

### 3. CSS Form Styling

The registration interface was styled to match the existing dashboard.

CSS concepts practised:

- Background colours
- Padding and margins
- Borders and border radius
- Box shadows
- Input field styling
- Button styling
- CSS class selectors

The Registered Students section and individual student cards were also styled.

### 4. JavaScript Form Submission

The form was connected to JavaScript using DOM selection and event listeners.

```javascript
const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Form submitted successfully!");
});
```

**Key concept:** `event.preventDefault()` prevents the browser's default form submission behaviour, including the page refresh in this implementation.

### 5. Collecting Student Information

JavaScript variables were created to select the four form controls.

```javascript
const fullNameInput = document.getElementById("fullName");
const registrationNumberInput = document.getElementById("registrationNumber");
const departmentInput = document.getElementById("department");
const academicLevelInput = document.getElementById("academicLevel");
```

The `.value` property was used to retrieve information entered or selected by users.

### 6. Creating Student Objects

A JavaScript object was created to represent each student.

```javascript
const student = {
    fullName: fullNameInput.value,
    registrationNumber: registrationNumberInput.value,
    department: departmentInput.value,
    academicLevel: academicLevelInput.value
};
```

**Technical concepts:**
- Object literals
- Properties
- Key-value pairs
- Data modelling

### 7. Dynamic UI Rendering

A Registered Students section was created in HTML.

JavaScript accessed the section through:

```javascript
const studentList = document.getElementById("studentList");
```

The student's information was displayed dynamically using `innerHTML` and template literals.

```javascript
studentList.innerHTML = `
    <div class="student-card">
        <h3>${student.fullName}</h3>
        <p>Registration Number: ${student.registrationNumber}</p>
        <p>Department: ${student.department}</p>
        <p>Academic Level: ${student.academicLevel}</p>
    </div>
`;
```

### 8. Managing Multiple Student Records

A JavaScript array was introduced:

```javascript
let students = [];
```

Each new student object was added using:

```javascript
students.push(student);
```

The `.map()` method generated a card for every student, while `.join("")` combined the generated HTML strings.

```javascript
studentList.innerHTML = students.map(function(student) {
    return `
        <div class="student-card">
            <h3>${student.fullName}</h3>
            <p>Registration Number: ${student.registrationNumber}</p>
            <p>Department: ${student.department}</p>
            <p>Academic Level: ${student.academicLevel}</p>
        </div>
    `;
}).join("");
```

This resolved the earlier problem where registering a new student replaced the previous student's card.

### 9. Resetting the Registration Form

The following method was introduced:

```javascript
studentForm.reset();
```

It clears the form fields after submission while preserving the student objects in the array and their displayed cards.

### 10. Practical Testing and Results

Three fictional student records were registered during the final test.

| Test | Expected result | Actual result |
|---|---|---|
| Submit student details | Student record created | Passed |
| Display student information | Student card appears | Passed |
| Register multiple students | All cards remain visible | Passed |
| Reset registration form | Fields clear automatically | Passed |
| Maintain array records | Three objects appear in array | Passed |
| Prevent page refresh | Page remains in place | Passed |

**Overall testing result: Successful.**

### 11. Technical Knowledge Acquired

By completing Day 31, the following concepts were practised:

1. HTML form structure
2. DOM element selection
3. JavaScript variables
4. Event listeners
5. Event handling
6. `event.preventDefault()`
7. Input value retrieval
8. JavaScript objects
9. JavaScript arrays
10. Array `.push()`
11. Array `.map()`
12. `.join()`
13. DOM manipulation using `innerHTML`
14. JavaScript template literals
15. Form resetting

### 12. Current Project Limitations

Although the registration interface works, two important limitations remain:

- **No permanent storage:** Student records currently exist only in the JavaScript array. Refreshing the page clears them.
- **No form validation:** The application does not yet properly prevent incomplete or invalid submissions.

These will be addressed in subsequent learning stages.

### 13. Day 31 Completion Summary

The SDU Student Dashboard now has a functional student registration interface.

Users can enter student information, submit the form, and see multiple student records displayed dynamically.

The project has progressed from a static dashboard into an interactive frontend application.

**Day 31 Status: COMPLETED**

### 14. Next Learning Milestone

**Day 32 — Form Validation and Submission**

Planned topics:
- Required fields
- Input validation
- Empty-field detection
- Registration number validation
- Error messages
- Successful submission feedback


## Day 32: Form Validation

### Objective
Implement Form validation to ensure students provide valid data during registration.

### Concepts Learned
- JavaScript Regular Expressions (Regex).
- `.test()` method.
- Conditional statements.
- Form validation.
- Using `return` to prevent invalid submissions.

### Implementation
Created a validation process that checks whether the entered data matches the required format and summited no input is ommited.

### Validation Results
- Valid registration numbers were accepted.
- Invalid registration numbers were rejected.
- Invalid submissions were prevented.

### Outcome
Successfully implemented and tested phone number validation in the Student Dashboard.

---

## Day 33: Email Feature And Validation

### Objective
Implement email feature And validation to ensure students provide properly formatted email addresses before registration.

### Concepts Learned
- HTML Form, Label and input
- JavaScript Regular Expressions.
- Creating reusable validation functions.
- `.test()` method.
- Boolean values (`true` and `false`).
- Input validation.
- `trim()` for removing unnecessary whitespace.
- Conditional statements and error handling.

### Implementation

Created a reusable email validation function:

```javascript
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}
```

Connected the email input to JavaScript:

```javascript
const emailInput = document.getElementById("email");
```

Integrated email validation into the form submission process:

```javascript
if (!isValidEmail(emailInput.value.trim())) {
    alert("Please enter a valid email address.");
    return;
}
```

### Validation Results

| Test Case | Expected Result | Status |
|---|---|---|
| favour@gmail.com | Accepted | Passed |
| favourgmail.com | Rejected | Passed |
| favour@ | Rejected | Passed |
| @gmail.com | Rejected | Passed |
| Empty email | Rejected | Passed |

### Outcome
Successfully integrated email validation into the Student Dashboard.

Valid email addresses were accepted, while invalid email addresses were rejected before student registration.

---

## Overall Progress

By completing Days 32 and 33, I strengthened my understanding of:

- Form validation.
- Regular expressions.
- Reusable JavaScript functions.
- Input handling.
- Conditional logic.
- Error handling.
- Preventing invalid form submissions.

**Next: Day 33 – Preventing Duplicate Student Registrations using JavaScript's `find()` method.**

## Day 33: Preventing Duplicate Student Registrations

### Objective
Implement duplicate registration prevention in the Student Dashboard to ensure that a registration number can only be used once.

### Concepts Learned
- JavaScript Array `.find()` method.
- Searching arrays of objects.
- Understanding `undefined`.
- Conditional statements.
- Duplicate record prevention.
- Using `.trim()` to remove unnecessary whitespace.

### Implementation

Used the `.find()` method to check whether a registration number already exists in the students array.

```javascript
const existingStudent = students.find(function(student) {
    return student.registrationNumber === registrationNumberInput.value.trim();
});
```

Added a condition to prevent duplicate registrations:

```javascript
if (existingStudent) {
    alert("This registration number is already registered.");
    return;
}
```

Stored the trimmed registration number in the student object:

```javascript
registrationNumber: registrationNumberInput.value.trim(),
```

### How It Works
- `.find()` searches the students array for a matching registration number.
- If a match exists, it returns the matching student object.
- If no match exists, it returns `undefined`.
- When an existing registration number is detected, an alert is displayed and the registration process stops.
- New registration numbers are accepted.

### Practical Testing

| Test Case | Expected Result | Status |
|---|---|---|
| Register a new student | Accepted | Passed |
| Register another student with the same registration number | Rejected | Passed |
| Preserve the original student card | Remains visible | Passed |

### Outcome
Successfully implemented and tested duplicate registration prevention. The Student Dashboard now prevents multiple student records from being created with the same registration number.

### Key Takeaway
The `.find()` method is useful for searching arrays of objects when checking whether a particular record already exists.

**Next: Day 34 – Persistent Data Storage Using localStorage.**

## Day 34 – Persistent Data Storage Using localStorage

### Objective
To make student records remain available after refreshing or reopening the Student Dashboard.

### Concepts Learned
- `localStorage`
- `localStorage.setItem()`
- `localStorage.getItem()`
- `JSON.stringify()`
- `JSON.parse()`
- Persistent data storage
- Reusable rendering functions

### Implementation

**1. Retrieve previously saved student records**

```javascript
let students = JSON.parse(localStorage.getItem("students")) || [];
```

This retrieves saved student records from localStorage and converts them back into a JavaScript array. If no records exist, it creates an empty array.

**2. Save newly registered students**

```javascript
students.push(student);

localStorage.setItem("students", JSON.stringify(students));
```

This adds a new student to the array and saves the updated array in localStorage.

**3. Create a reusable rendering function**

```javascript
function renderStudents() {
    studentList.innerHTML = students.map(function(student) {
        return `
            <div class="student-card">
                <h3>${student.fullName}</h3>
                <p>Email: ${student.email}</p>
                <p>Registration Number: ${student.registrationNumber}</p>
                <p>Department: ${student.department}</p>
                <p>Academic Level: ${student.academicLevel}</p>
            </div>
        `;
    }).join("");
}
```

This function displays all student records as cards.

**4. Render saved students when the page loads**

```javascript
renderStudents();
```

This ensures previously saved student records appear automatically when the dashboard opens.

### Testing and Results

| Test | Result |
|---|---|
| Register a new student | Passed |
| Save student records in localStorage | Passed |
| Refresh the webpage | Passed |
| Previously registered cards remain visible | Passed |
| Confirm `students` key in Local Storage | Passed |

### What I Learned

I learned how to store and retrieve student records using browser localStorage. I also learned how JSON.stringify() and JSON.parse() help convert between JavaScript data and JSON strings.

I created a reusable `renderStudents()` function to display student records both after registration and when the webpage loads.

### Day 34 Status
**Completed successfully.**

### Next Lesson
Day 35 – Continue improving the Student Dashboard using Search and Filter.


# DAY 35 – STUDENT DASHBOARD: LIVE SEARCH


## 1. Learning Objectives

The objectives were to:

1. Understand search and filtering.
2. Create a search input in HTML.
3. Style the search input using CSS.
4. Connect the search input to JavaScript.
5. Search student records dynamically.
6. Display a message when no matching record exists.

## 2. HTML Implementation

Added a search field above the student records container.

```html
<div class="search-container">
    <input
        type="text"
        id="searchInput"
        placeholder="Search students by name..."
    >
</div>
```

**Technical concepts:**
- `div`: Groups related HTML elements.
- `input`: Accepts user input.
- `id`: Identifies an element for JavaScript.
- `placeholder`: Provides guidance to users.

## 3. CSS Implementation

Added styling to `style.css`.

```css
.search-container {
    margin-bottom: 20px;
}

.search-container input {
    width: 100%;
    max-width: 400px;
    padding: 12px 15px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 16px;
    outline: none;
}

.search-container input:focus {
    border-color: #2563eb;
}

.search-container input::placeholder {
    color: #94a3b8;
}
```

**Technical concepts:**
- `padding`: Creates internal spacing.
- `border-radius`: Rounds the input corners.
- `:focus`: Styles an element when focused.
- `::placeholder`: Styles placeholder text.
- `max-width`: Limits the maximum width.

## 4. JavaScript Implementation

### A. DOM selection

```javascript
const searchInput = document.getElementById("searchInput");
```

This selects the search input from the HTML document.

### B. Search event listener

```javascript
searchInput.addEventListener("input", function() {
    renderStudents();
});
```

This listens for changes in the search field and calls the rendering function whenever the user types.

### C. Updated rendering function

```javascript
function renderStudents() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(function(student) {
        return student.fullName.toLowerCase().includes(searchTerm);
    });

    studentList.innerHTML = filteredStudents.map(function(student) {
        return `
            <div class="student-card">
                <h3>${student.fullName}</h3>
                <p>Email: ${student.email}</p>
                <p>Registration Number: ${student.registrationNumber}</p>
                <p>Department: ${student.department}</p>
                <p>Academic Level: ${student.academicLevel}</p>
            </div>
        `;
    }).join("");

    if (filteredStudents.length === 0) {
        studentList.innerHTML = "<p>No students found.</p>";
    }
}
```

## 5. Technical Concepts Learned

| JavaScript concept | Explanation |
|---|---|
| `addEventListener()` | Listens for user interactions. |
| `input` event | Detects changes as users type. |
| `filter()` | Selects records matching a condition. |
| `includes()` | Checks whether text contains another string. |
| `toLowerCase()` | Converts text to lowercase. |
| `trim()` | Removes surrounding whitespace. |
| `length` | Returns the number of elements in an array. |
| `map()` | Transforms array elements into displayed HTML. |
| `join("")` | Combines the generated HTML strings. |

**Important professional terminology:**

- DOM manipulation
- Event handling
- Array filtering
- Dynamic rendering
- Case-insensitive search
- Conditional rendering

## 6. Practical Testing

The following tests were performed.

| Test | Expected result | Outcome |
|---|---|---|
| Search a student's full name | Matching student appears | Passed |
| Search part of a name | Matching students appear | Passed |
| Search using lowercase | Matching student appears | Passed |
| Clear search field | All students reappear | Passed |
| Search for nonexistent name | No students found | Passed |

## 7. Project Integration

The live-search feature works with the existing student data array.

```javascript
let students = JSON.parse(localStorage.getItem("students")) || [];
```

This retrieves previously saved student records from Local Storage.

The search feature filters the existing array for display. It does not delete or modify the original student records.

## 8. Current Project Status

**Completed:**
- Student registration interface.
- Form validation.
- Email validation.
- Registration number validation.
- Duplicate registration prevention.
- Student record rendering.
- Local Storage integration.
- Live search by student name.
- Empty search-results message.

**Not yet implemented:**
- Department filtering.
- Academic-level filtering.

## 9. Day 35 Learning Outcome

By completing this exercise, I gained practical experience building a live-search feature using vanilla JavaScript.

I learned how to connect HTML input elements to JavaScript event listeners, filter an array of student objects, and dynamically update the DOM without refreshing the webpage.

## 10. Next Learning Milestone

Continue developing the SDU Student Dashboard by implementing additional JavaScript functionality, improving data management, and following professional development practices.


# DAY 36 – STUDENT DASHBOARD: COMBINED FILTERING

**Project:** Southern Delta University (SDU) Student Dashboard  
**Technology:** HTML, CSS and Vanilla JavaScript  
**Topic:** Array Filtering and Data Management

## 1. Learning Objectives

The objectives were to:

1. Understand JavaScript array filtering.
2. Filter students by department.
3. Filter students by academic level.
4. Combine multiple filtering conditions.
5. Integrate filtering with live search.
6. Update displayed records dynamically.

## 2. HTML Implementation

Added a department dropdown:

```html
<select id="departmentFilter">
    <option value="">All Departments</option>
    <option value="Information Systems">Information Systems</option>
    <option value="Computer Science">Computer Science</option>
    <option value="Mathematics">Mathematics</option>
</select>
```

Added an academic-level dropdown:

```html
<select id="levelFilter">
    <option value="">All Levels</option>
    <option value="100">100 Level</option>
    <option value="200">200 Level</option>
    <option value="300">300 Level</option>
    <option value="400">400 Level</option>
</select>
```

## 3. CSS Implementation

Styled the dropdown controls using:

```css

.search-container input select {
    width: 100%;
    max-width: 400px;
    padding: 12px 15px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 16px;
    background-color: white;
    color: #1e293b;
    outline: none;
}

.search-container select {
    cursor: pointer;
    margin-top: 10px;
}

.search-container select:focus {
    border-color: #2563eb;
}
```

## 4. JavaScript Implementation

### A. DOM Selection

Selected the department and academic-level dropdowns:

```javascript
const departmentFilter = document.getElementById("departmentFilter");
const levelFilter = document.getElementById("levelFilter");
```

### B. Retrieve Selected Values

Inside the `renderStudents()` function:

```javascript
const selectedDepartment = departmentFilter.value;
const selectedLevel = levelFilter.value;
```

### C. Combined Filtering

The filtering logic uses the existing student array:

```javascript
const filteredStudents = students.filter(function(student) {
    const

**Development workflow:**


**Development principle:** Plan → Code → Test → Document → Commit → Push → Verify.
---


