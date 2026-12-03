
const API_URL = "http://localhost:3010/api/students";

let students = [];

// Get existing data from backend
async function loadStudents() {

    try {

        document.getElementById("message").innerText =
            "Loading students...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch data");
        }

        students = await response.json();

        displayStudents(students);

    }
    catch (error) {

        document.getElementById("message").innerText =
            "Error: " + error.message;

        console.log(error);

    }
}

// Display data in table
function displayStudents(data) {

    const table = document.getElementById("studentData");

    table.innerHTML = "";

    document.getElementById("message").innerText =
        "Total Students: " + data.length;

    data.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.studentName,
            student.email,
            student.phoneNumber,
            student.department,
            student.year,
            student.admissionDate,
            student.feeStatus
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value ?? "";

            if (index === 7) {
                cell.className =
                    student.feeStatus === "PAID"
                    ? "paid" : "pending";
            }

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

}

// Search student by name
document.getElementById("search")
.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const result = students.filter(student =>
        (student.studentName || "")
        .toLowerCase()
        .includes(searchValue)
    );

    displayStudents(result);

});

// Automatically load data
loadStudents();
