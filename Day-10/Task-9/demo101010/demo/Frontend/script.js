
const API_URL = "http://localhost:3010/api/enrollments";

// Screenshot lo kanipinchina enrollment data
const sampleData = [
  {
    id: 1,
    amountPaid: null,
    courseFee: null,
    courseName: "Java Full Stack",
    email: "ajay@gmail.com",
    enrollmentDate: "2026-12-02",
    enrollmentStatus: "COMPLETED",
    pendingFees: 0,
    studentName: "Ajay Kumar",
    trainerName: "Saran"
  },
  {
    id: 2,
    amountPaid: 5000,
    courseFee: 20000,
    courseName: "Python Full Stack",
    email: "divya@gmail.com",
    enrollmentDate: "2026-12-02",
    enrollmentStatus: "ACTIVE",
    pendingFees: 15000,
    studentName: "Divya",
    trainerName: "Arun"
  }
];

let enrollments = [...sampleData];

const tableBody = document.getElementById("enrollmentTable");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

function formatAmount(amount) {
  if (amount === null || amount === undefined) {
    return "—";
  }

  return Number(amount).toLocaleString("en-IN");
}

function updateDashboard(data) {
  const total = data.length;

  const completed = data.filter(
    item => item.enrollmentStatus === "COMPLETED"
  ).length;

  const active = data.filter(
    item => item.enrollmentStatus === "ACTIVE"
  ).length;

  const pending = data.reduce(
    (sum, item) => sum + Number(item.pendingFees || 0),
    0
  );

  document.getElementById("totalCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("activeCount").textContent = active;
  document.getElementById("pendingFees").textContent =
    "₹" + pending.toLocaleString("en-IN");
}

function displayEnrollments(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="10" style="text-align:center;">
          No enrollment records found
        </td>
      </tr>
    `;
  }

  data.forEach(item => {
    const statusClass =
      item.enrollmentStatus === "COMPLETED"
        ? "completed"
        : "active";

    const row = document.createElement("tr");

    const values = [
      item.id,
      item.studentName,
      item.email,
      item.courseName,
      item.trainerName,
      formatAmount(item.courseFee),
      formatAmount(item.amountPaid),
      formatAmount(item.pendingFees),
      item.enrollmentDate,
      item.enrollmentStatus
    ];

    values.forEach((value, index) => {
      const cell = document.createElement("td");

      if (index === 9) {
        const badge = document.createElement("span");
        badge.className = `status ${statusClass}`;
        badge.textContent = value || "UNKNOWN";
        cell.appendChild(badge);
      } else {
        cell.textContent = value ?? "—";
      }

      row.appendChild(cell);
    });

    tableBody.appendChild(row);
  });

  document.getElementById("recordCount").textContent =
    `Showing ${data.length} records`;
}

function renderDashboard() {
  updateDashboard(enrollments);
  displayEnrollments(enrollments);
}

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

    enrollments = data;
    message.textContent = "Data loaded successfully!";
  } catch (error) {
    enrollments = [...sampleData];
    message.textContent =
      "Showing screenshot sample data. API connection unavailable.";
    console.error("Error loading enrollments:", error);
  }

  renderDashboard();
}

searchInput.addEventListener("input", function () {
  const searchValue = this.value.toLowerCase().trim();

  const filteredData = enrollments.filter(item =>
    (item.studentName || "").toLowerCase().includes(searchValue)
  );

  displayEnrollments(filteredData);
});

document.getElementById("refreshBtn").addEventListener("click", loadData);

// Initial load
loadData();
