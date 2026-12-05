
const API_URL = "http://localhost:3010/api/packages";

let packages = [];
let toastTimer;

// TOAST MESSAGE

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// SAFE HTML

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}

// COMMON API REQUEST

async function apiRequest(url, options = {}) {

    let response;

    try {

        response = await fetch(url, options);

    } catch (error) {

        throw new Error(
            "Backend connection failed! Check Spring Boot server and port 3010."
        );

    }

    const text = await response.text();

    let data = null;

    if (text) {

        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }

    }

    if (!response.ok) {

        const message = typeof data === "string"
            ? data
            : data?.message || data?.error ||
              `HTTP Error ${response.status}`;

        throw new Error(message);

    }

    return data;
}

// GET - ALL PACKAGES

async function loadPackages() {

    const tbody = document.getElementById("packageTableBody");

    tbody.innerHTML = `
        <tr>
            <td colspan="8" class="empty">
                Loading packages...
            </td>
        </tr>
    `;

    try {

        const data = await apiRequest(API_URL);

        packages = Array.isArray(data) ? data : [];

        renderPackages();

        updateDashboard();

    } catch (error) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

        showToast(error.message);

    }

}

// DISPLAY PACKAGES

function renderPackages() {

    const tbody = document.getElementById("packageTableBody");

    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const filtered = packages.filter(pkg => {

        return (
            String(pkg.packageName ?? "").toLowerCase().includes(search) ||

            String(pkg.destination ?? "").toLowerCase().includes(search) ||

            String(pkg.accommodationType ?? "").toLowerCase().includes(search)
        );

    });

    document.getElementById("recordCount").textContent =
        filtered.length + " Records";

    if (filtered.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    No travel packages found.
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = filtered.map(pkg => {

        const id = Number(pkg.packageId);

        return `
            <tr>

                <td>#${escapeHTML(id)}</td>

                <td>
                    <strong>${escapeHTML(pkg.packageName)}</strong>
                </td>

                <td>📍 ${escapeHTML(pkg.destination)}</td>

                <td>${escapeHTML(pkg.durationDays)} Days</td>

                <td>
                    <strong>
                        ₹${Number(pkg.packagePrice || 0)
                            .toLocaleString("en-IN")}
                    </strong>
                </td>

                <td>${escapeHTML(pkg.accommodationType)}</td>

                <td>${escapeHTML(pkg.startDate)}</td>

                <td>
                    <div class="action-buttons">

                        <button class="edit-btn"
                            onclick="editPackage(${id})">
                            ✎ Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deletePackage(${id})">
                            ✕ Delete
                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");

}

// DASHBOARD STATISTICS

function updateDashboard() {

    const total = packages.length;

    const destinations = new Set(

        packages.map(pkg =>
            String(pkg.destination ?? "").trim().toLowerCase()
        ).filter(Boolean)

    ).size;

    const totalPrice = packages.reduce(
        (sum, pkg) => sum + Number(pkg.packagePrice || 0), 0
    );

    const average = total > 0 ? totalPrice / total : 0;

    const totalDays = packages.reduce(
        (sum, pkg) => sum + Number(pkg.durationDays || 0), 0
    );

    document.getElementById("totalPackages").textContent = total;

    document.getElementById("totalDestinations").textContent =
        destinations;

    document.getElementById("averagePrice").textContent =
        "₹" + average.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });

    document.getElementById("totalDays").textContent = totalDays;

}

// POST - ADD PACKAGE / PUT - UPDATE PACKAGE

document.getElementById("travelForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const id = document.getElementById("packageId").value;

        const packageData = {

            packageName:
                document.getElementById("packageName").value.trim(),

            destination:
                document.getElementById("destination").value.trim(),

            durationDays:
                Number(document.getElementById("durationDays").value),

            packagePrice:
                Number(document.getElementById("packagePrice").value),

            accommodationType:
                document.getElementById("accommodationType").value,

            startDate:
                document.getElementById("startDate").value

        };

        // VALIDATION

        if (!packageData.packageName || !packageData.destination) {

            showToast("Enter package name and destination.");

            return;
        }

        if (
            !Number.isInteger(packageData.durationDays) ||
            packageData.durationDays < 1
        ) {

            showToast("Duration must be at least 1 day.");

            return;
        }

        if (
            !Number.isFinite(packageData.packagePrice) ||
            packageData.packagePrice < 0
        ) {

            showToast("Enter a valid package price.");

            return;
        }

        if (!packageData.accommodationType) {

            showToast("Select accommodation type.");

            return;
        }

        if (!packageData.startDate) {

            showToast("Select start date.");

            return;
        }

        const submitBtn = document.getElementById("submitBtn");

        submitBtn.disabled = true;

        try {

            if (id) {

                // PUT REQUEST

                await apiRequest(`${API_URL}/${id}`, {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(packageData)

                });

                showToast("Package updated successfully!");

            } else {

                // POST REQUEST

                await apiRequest(API_URL, {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(packageData)

                });

                showToast("Package added successfully!");

            }

            resetForm();

            await loadPackages();

        } catch (error) {

            showToast(error.message);

        } finally {

            submitBtn.disabled = false;

        }

    });

// GET - PACKAGE BY ID

async function searchById() {

    const id = document.getElementById("searchId").value.trim();

    if (!/^[1-9]\d*$/.test(id)) {

        showToast("Enter a valid package ID.");

        return;
    }

    try {

        const pkg = await apiRequest(`${API_URL}/${id}`);

        if (!pkg || !pkg.packageId) {

            throw new Error("Package not found.");

        }

        packages = [pkg];

        renderPackages();

        showToast("Package found successfully!");

    } catch (error) {

        document.getElementById("packageTableBody").innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

        document.getElementById("recordCount").textContent = "0 Records";

        showToast(error.message);

    }

}

// EDIT PACKAGE

async function editPackage(id) {

    try {

        const pkg = await apiRequest(`${API_URL}/${id}`);

        document.getElementById("packageId").value =
            pkg.packageId;

        document.getElementById("packageName").value =
            pkg.packageName ?? "";

        document.getElementById("destination").value =
            pkg.destination ?? "";

        document.getElementById("durationDays").value =
            pkg.durationDays ?? "";

        document.getElementById("packagePrice").value =
            pkg.packagePrice ?? "";

        document.getElementById("accommodationType").value =
            pkg.accommodationType ?? "";

        document.getElementById("startDate").value =
            pkg.startDate ?? "";

        document.getElementById("formHeading").textContent =
            "Update Travel Package";

        document.getElementById("formMode").textContent =
            "EDIT PACKAGE";

        document.getElementById("submitBtn").textContent =
            "✓ Update Package";

        document.getElementById("packageForm")
            .scrollIntoView({ behavior: "smooth" });

        showToast("Package details loaded!");

    } catch (error) {

        showToast(error.message);

    }

}

// DELETE PACKAGE

async function deletePackage(id) {

    const confirmDelete = confirm(
        `Are you sure you want to delete package ID ${id}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await apiRequest(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        showToast("Package deleted successfully!");

        if (document.getElementById("packageId").value == id) {

            resetForm();

        }

        await loadPackages();

    } catch (error) {

        showToast(error.message);

    }

}

// RESET FORM

function resetForm() {

    document.getElementById("travelForm").reset();

    document.getElementById("packageId").value = "";

    document.getElementById("formHeading").textContent =
        "Add New Travel Package";

    document.getElementById("formMode").textContent =
        "NEW PACKAGE";

    document.getElementById("submitBtn").textContent =
        "＋ Add Package";

}

// CLEAR SEARCH

function clearSearch() {

    document.getElementById("searchInput").value = "";

    document.getElementById("searchId").value = "";

    loadPackages();

}

// INITIALIZE

document.addEventListener("DOMContentLoaded", function() {

    loadPackages();

});
