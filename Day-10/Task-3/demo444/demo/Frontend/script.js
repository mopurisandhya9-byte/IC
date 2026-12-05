
const API_URL = "http://localhost:3010/api/products";

// Screenshot lo unna sample data
const sampleData = [
  {
    availability: true,
    brand: "Logitech",
    category: "Electronics",
    id: 1,
    price: 899.0,
    productName: "Wireless Mouse",
    quantity: 30,
    supplierName: "ABC Electronics"
  },
  {
    availability: true,
    brand: "HP",
    category: "Electronics",
    id: 2,
    price: 2499.0,
    productName: "Mechanical Keyboard",
    quantity: 5,
    supplierName: "Tech Distributors"
  }
];

let products = [...sampleData];

const tableBody = document.getElementById("productsTable");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

function formatAmount(amount) {
  return Number(amount || 0).toLocaleString("en-IN");
}

// Dashboard cards
function updateDashboard(data) {
  const total = data.length;

  const available = data.filter(
    product => product.availability === true
  ).length;

  const unavailable = data.filter(
    product => product.availability === false
  ).length;

  const inventoryValue = data.reduce(
    (sum, product) =>
      sum + Number(product.price || 0) * Number(product.quantity || 0),
    0
  );

  document.getElementById("totalProducts").textContent = total;

  document.getElementById("availableProducts").textContent =
    available;

  document.getElementById("unavailableProducts").textContent =
    unavailable;

  document.getElementById("inventoryValue").textContent =
    "₹" + formatAmount(inventoryValue);
}

// Display product records
function displayProducts(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 8;
    cell.textContent = "No product records found";
    cell.style.textAlign = "center";

    row.appendChild(cell);
    tableBody.appendChild(row);
  }

  data.forEach(product => {
    const row = document.createElement("tr");

    const values = [
      product.id,
      product.productName,
      product.brand,
      product.category,
      "₹" + formatAmount(product.price),
      product.quantity,
      product.supplierName
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value ?? "—";
      row.appendChild(cell);
    });

    // Availability status
    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    if (product.availability === true) {
      badge.className = "status available";
      badge.textContent = "AVAILABLE";
    } else {
      badge.className = "status unavailable";
      badge.textContent = "UNAVAILABLE";
    }

    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    tableBody.appendChild(row);
  });

  document.getElementById("recordCount").textContent =
    `Showing ${data.length} records`;
}

// Render dashboard
function renderDashboard() {
  updateDashboard(products);
  displayProducts(products);
}

// Fetch products from API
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

    products = data;

    message.textContent = "Data loaded successfully!";

  } catch (error) {
    products = [...sampleData];

    message.textContent =
      "Showing sample data. API connection unavailable.";

    console.error("Error loading products:", error);
  }

  renderDashboard();
}

// Search products by name
searchInput.addEventListener("input", function () {
  const searchValue = this.value.toLowerCase().trim();

  const filteredProducts = products.filter(product =>
    (product.productName || "")
      .toLowerCase()
      .includes(searchValue)
  );

  displayProducts(filteredProducts);
});

// Refresh button
document.getElementById("refreshBtn")
  .addEventListener("click", loadData);

// Initial load
loadData();
