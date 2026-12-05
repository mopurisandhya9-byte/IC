
const API_URL = "http://localhost:3010/api/patients";

// Screenshot lo unna patient data
const sampleData = [
    {
        admissionDate: "2026-12-01",
        age: 45,
        disease: "Diabetes",
        doctorName: "Dr. Sharma",
        gender: "Male",
        id: 1,
        patientName: "Ramesh Kumar",
        patientStatus: "DISCHARGED",
        phoneNumber: "9876543210",
        roomNumber: "A101"
    },
    {
        admissionDate: "2026-12-02",
        age: 28,
        disease: "Fever",
        doctorName: "Dr. Kumar",
        gender: "Female",
        id: 2,
        patientName: "Anjali Reddy",
        patientStatus: "ADMITTED",
        phoneNumber: "9876543212",
        roomNumber: "B202"
    }
];

let patients = [...sampleData];

const tableBody = document.getElementById("patientsTable");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

// Dashboard statistics
function updateDashboard(data) {

    const total = data.length;

    const admitted = data.filter(
        patient => patient.patientStatus === "ADMITTED"
    ).length;

    const discharged = data.filter(
        patient => patient.patientStatus === "DISCHARGED"
    ).length;

    const totalAge = data.reduce(
        (sum, patient) => sum + Number(patient.age || 0),
        0
    );

    const average = total > 0
        ? Math.round(totalAge / total)
        : 0;

    document.getElementById("totalPatients").textContent = total;

    document.getElementById("admittedPatients").textContent = admitted;

    document.getElementById("dischargedPatients").textContent = discharged;

    document.getElementById("averageAge").textContent = average;
}

// Display patient records
function displayPatients(data) {

    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align:center;">
                    No patient records found
                </td>
            </tr>
        `;
    }

    data.forEach(patient => {

        const row = document.createElement("tr");

        const values = [
            patient.id,
            patient.patientName,
            patient.age,
            patient.disease,
            patient.doctorName,
            patient.gender,
            patient.phoneNumber,
            patient.roomNumber,
            patient.admissionDate
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "—";
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");

        let statusClass = "other-status";

        if (patient.patientStatus === "ADMITTED") {
            statusClass = "admitted";
        } else if (patient.patientStatus === "DISCHARGED") {
            statusClass = "discharged";
        }

        badge.className = `status ${statusClass}`;
        badge.textContent = patient.patientStatus || "UNKNOWN";

        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        tableBody.appendChild(row);
    });

    document.getElementById("recordCount").textContent =
        `Showing ${data.length} records`;
}

// Render dashboard
function renderDashboard() {
    updateDashboard(patients);
    displayPatients(patients);
}

// Fetch API data
async function loadData() {

    message.textContent = "Loading data...";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("API response should be an array");
        }

        patients = data;

        message.textContent = "Data loaded successfully!";

    } catch (error) {

        patients = [...sampleData];

        message.textContent =
            "Showing sample data. API connection unavailable.";

        console.error("Error loading patients:", error);
    }

    renderDashboard();
}

// Search patient name
searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const filteredPatients = patients.filter(patient =>
        (patient.patientName || "")
            .toLowerCase()
            .includes(searchValue)
    );

    displayPatients(filteredPatients);
});

// Refresh button
document.getElementById("refreshBtn")
    .addEventListener("click", loadData);

// Initial loading
loadData();
