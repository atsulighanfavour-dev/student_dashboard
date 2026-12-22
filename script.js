const studentForm = document.getElementById("studentForm");
const fullNameInput = document.getElementById("fullName");
const registrationNumberInput = document.getElementById("registrationNumber");
const departmentInput = document.getElementById("department");
const academicLevelInput = document.getElementById("academicLevel");
const studentList = document.getElementById("studentList");

let students = [];

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const student = {
        fullName: fullNameInput.value,
        registrationNumber: registrationNumberInput.value,
        department: departmentInput.value,
        academicLevel: academicLevelInput.value
    };

    students.push(student);
    console.log(student);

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
    studentForm.reset();
    console.log("Form submitted successfully!");
});




