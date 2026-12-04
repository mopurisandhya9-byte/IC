
const API_URL = "http://localhost:3010/api/employees";

let employees = [];

// Fetch employee data from backend
async function loadEmployees() {

    const table = document.getElementById("employeeTable");
    const message = document.getElementById("message");

    message.textContent = "Loading employee data...";
    table.innerHTML = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch employee data");
        }

        const data = await response.json();

        // Check API response
        employees = Array.isArray(data) ? data : [];

        displayEmployees(employees);

        message.textContent =
            "Total Employees: " + employees.length;

    } catch (error) {

        message.textContent =
            "Error: Unable to load employee data. Check backend server.";

        console.error(error);
    }
}

// Display employees in table
function displayEmployees(data) {

    const table = document.getElementById("employeeTable");

    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center;">
                    No Employee Records Found
                </td>
            </tr>
        `;
        return;
    }

    data.forEach(employee => {

        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.employeeName,
            employee.department,
            employee.designation,
            employee.email,
            employee.employmentStatus,
            employee.joiningDate,
            employee.phoneNumber,
            employee.salary
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            if (index === 5) {
                const span = document.createElement("span");
                span.className = "status";
                span.textContent = value ?? "-";
                cell.appendChild(span);
            } else {
                cell.textContent = value ?? "-";
            }

            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// Search employees
document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredEmployees = employees.filter(employee => {

            return (
                String(employee.id).toLowerCase().includes(searchValue) ||
                String(employee.employeeName).toLowerCase().includes(searchValue) ||
                String(employee.department).toLowerCase().includes(searchValue) ||
                String(employee.designation).toLowerCase().includes(searchValue) ||
                String(employee.email).toLowerCase().includes(searchValue)
            );

        });

        displayEmployees(filteredEmployees);

        document.getElementById("message").textContent =
            "Showing " + filteredEmployees.length + " employee records";
    });

// Load data when page opens
loadEmployees();
