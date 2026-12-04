
const API_URL = "http://localhost:3010/api/orders";

// Screenshot lo unna sample data
const sampleData = [
  {
    customerName: "Vikram",
    foodName: "Chicken Biryani",
    id: 1,
    orderDate: "2026-12-02",
    orderStatus: "DELIVERED",
    phoneNumber: "9876543210",
    price: 250.0,
    quantity: 2,
    totalAmount: 500.0
  },
  {
    customerName: "Priya",
    foodName: "Veg Fried Rice",
    id: 2,
    orderDate: "2026-12-02",
    orderStatus: "PREPARING",
    phoneNumber: "9876543211",
    price: 150.0,
    quantity: 1,
    totalAmount: 150.0
  }
];

let orders = [...sampleData];

const tableBody = document.getElementById("ordersTable");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

function formatAmount(amount) {
  return Number(amount || 0).toLocaleString("en-IN");
}

function updateDashboard(data) {
  const totalOrders = data.length;

  const delivered = data.filter(
    order => order.orderStatus === "DELIVERED"
  ).length;

  const preparing = data.filter(
    order => order.orderStatus === "PREPARING"
  ).length;

  const sales = data.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  document.getElementById("totalOrders").textContent =
    totalOrders;

  document.getElementById("deliveredOrders").textContent =
    delivered;

  document.getElementById("preparingOrders").textContent =
    preparing;

  document.getElementById("totalSales").textContent =
    "₹" + formatAmount(sales);
}

function displayOrders(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center;">
          No order records found
        </td>
      </tr>
    `;
  }

  data.forEach(order => {
    const row = document.createElement("tr");

    const statusClass =
      order.orderStatus === "DELIVERED"
        ? "delivered"
        : order.orderStatus === "PREPARING"
        ? "preparing"
        : "";

    const values = [
      order.id,
      order.customerName,
      order.phoneNumber,
      order.foodName,
      formatAmount(order.price),
      order.quantity,
      formatAmount(order.totalAmount),
      order.orderDate
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value ?? "—";
      row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className = `status ${statusClass}`;
    badge.textContent = order.orderStatus || "UNKNOWN";

    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    tableBody.appendChild(row);
  });

  document.getElementById("recordCount").textContent =
    `Showing ${data.length} records`;
}

function renderDashboard() {
  updateDashboard(orders);
  displayOrders(orders);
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

    orders = data;
    message.textContent = "Data loaded successfully!";

  } catch (error) {
    orders = [...sampleData];

    message.textContent =
      "Showing sample data. API connection unavailable.";

    console.error("Error loading orders:", error);
  }

  renderDashboard();
}

// Search customer name
searchInput.addEventListener("input", function () {
  const searchValue = this.value.toLowerCase().trim();

  const filteredOrders = orders.filter(order =>
    (order.customerName || "")
      .toLowerCase()
      .includes(searchValue)
  );

  displayOrders(filteredOrders);
});

// Refresh button
document.getElementById("refreshBtn")
  .addEventListener("click", loadData);

// Initial load
loadData();
