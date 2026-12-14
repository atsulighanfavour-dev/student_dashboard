const studentForm = document.getElementById("studentForm");
const fullNameInput = document.getElementById("fullName");
const registrationNumberInput = document.getElementById("registrationNumber");
const departmentInput = document.getElementById("department");
const academicLevelInput = document.getElementById("academicLevel");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const student = {
        fullName: fullNameInput.value,
        registrationNumber: registrationNumberInput.value,
        department: departmentInput.value,
        academicLevel: academicLevelInput.value
    };

    console.log(student);

    studentList.innerHTML = `
        <div class="student-card">
            <h3>${student.fullName}</h3>
            <p>Registration Number: ${student.registrationNumber}</p>
            <p>Department: ${student.department}</p>
            <p>Academic Level: ${student.academicLevel}</p>
        </div>
    `;
    console.log("Form submitted successfully!");
});


