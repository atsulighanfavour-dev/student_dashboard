# student_dashboard
This is my first structured practical project where i would be programming advance javaScript. 

# SDU Student Data Dashboard

A student management dashboard built with **HTML, CSS, and Vanilla JavaScript** for Southern Delta University (SDU), Ozoro.

## Project Overview

The SDU Student Data Dashboard is a beginner-friendly frontend development project designed to organize and manage student information.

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

**Project:** SDU Student Data Dashboard  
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

The next development phase will introduce:

1. Student registration form.
2. Student full-name input.
3. Registration number input.
4. Department selection.
5. Academic level selection.
6. Form validation.
7. JavaScript form handling.

The objective is to move from a static dashboard interface toward an interactive student management application.

---

**Development Record:** Day 30 completed.  
**Next milestone:** Day 31 — Student Registration Interface.
