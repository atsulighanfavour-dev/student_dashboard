const studentForm = document.getElementById("studentForm");
const fullNameInput = document.getElementById("fullName");
const registrationNumberInput = document.getElementById("registrationNumber");
const departmentInput = document.getElementById("department");
const academicLevelInput = document.getElementById("academicLevel");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    
    console.log(fullNameInput.value);
    console.log(registrationNumberInput.value);
    console.log(departmentInput.value);
    console.log(academicLevelInput.value);
    console.log("Form submitted successfully!");
});


