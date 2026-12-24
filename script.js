const studentForm = document.getElementById("studentForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const registrationNumberInput = document.getElementById("registrationNumber");
const departmentInput = document.getElementById("department");
const academicLevelInput = document.getElementById("academicLevel");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const levelFilter = document.getElementById("levelFilter");

searchInput.addEventListener("input", function() {
    renderStudents();
});

departmentFilter.addEventListener("change", function() {
    renderStudents();
});

levelFilter.addEventListener("change", function() {
    renderStudents();
});

let students = JSON.parse(localStorage.getItem("students")) || [];

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (fullNameInput.value === "") {
        alert("Please enter the student's full name.");
        return;
    }

    if (emailInput.value === "") {
        alert("Please enter the student's email.");
        return;
    }

    if (registrationNumberInput.value === "") {
        alert("Please enter the student's registration number.");
        return;
    }

    if (departmentInput.value === "") {
        alert("Please enter the student's department.");
        return;
    }

    if (academicLevelInput.value === "") {
        alert("Please enter the student's academic level.");
        return;
    }

    if (!isValidEmail(emailInput.value.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    const registrationPattern = /^FOC\/\d{2}\/\d{6}$/;

    if (!registrationPattern.test(registrationNumberInput.value.trim())) {
        alert("Please enter a valid registration number (e.g. FOC/26/000021).");
        return;
    }
    
    const existingStudent = students.find(function(student) {
        return student.registrationNumber === registrationNumberInput.value.trim();
    });

    if (existingStudent) {
        alert("This registration number is already registered.");
        return;
    }

  

    const student = {
        fullName: fullNameInput.value,
        email: emailInput.value.trim(),
        registrationNumber: registrationNumberInput.value.trim(),
        department: departmentInput.value,
        academicLevel: academicLevelInput.value
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));
    console.log(student);

    renderStudents();
    studentForm.reset();
    console.log("Form submitted successfully!");
});

function renderStudents() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedDepartment = departmentFilter.value;
    const selectedLevel = levelFilter.value;

    const filteredStudents = students.filter(function(student) {
        const matchesName = student.fullName
            .toLowerCase()
            .includes(searchTerm);

        const matchesDepartment =
            selectedDepartment === "" ||
            student.department === selectedDepartment;

        const matchesLevel =
            selectedLevel === "" ||
            student.academicLevel === selectedLevel;

        return matchesName && matchesDepartment && matchesLevel;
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

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

renderStudents();




