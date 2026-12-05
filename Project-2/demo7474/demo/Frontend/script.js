
const API_URL = "http://localhost:3010/api/apartments";

let apartments = [];
let toastTimer;

// SAFE HTML DISPLAY

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// NOTIFICATION

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// API RESPONSE HANDLING

async function apiRequest(url, options = {}) {

    let response;

    try {
        response = await fetch(url, options);
    } catch (error) {
        throw new Error(
            "Cannot connect to backend. Check whether Spring Boot is running on port 3010."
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
        const message =
            typeof data === "string"
                ? data
                : data?.message || data?.error || `HTTP Error ${response.status}`;

        throw new Error(message);
    }

    return data;
}

// GET ALL APARTMENTS

async function loadApartments() {

    const tbody = document.getElementById("apartmentTableBody");

    tbody.innerHTML = `
        <tr>
            <td colspan="8" class="empty">Loading apartments...</td>
        </tr>
    `;

    try {

        const data = await apiRequest(API_URL);

        apartments = Array.isArray(data) ? data : [];

        renderApartments();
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

// DISPLAY APARTMENTS

function renderApartments() {

    const tbody = document.getElementById("apartmentTableBody");

    const search = document
        .getElementById("searchInput")
        .value.trim()
        .toLowerCase();

    const filtered = apartments.filter(apartment => {

        const number = String(apartment.apartmentNumber ?? "").toLowerCase();

        const owner = String(apartment.ownerName ?? "").toLowerCase();

        const status = String(apartment.occupancyStatus ?? "").toLowerCase();

        return number.includes(search) ||
               owner.includes(search) ||
               status.includes(search);
    });

    document.getElementById("recordCount").textContent =
        `${filtered.length} Records`;

    if (filtered.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    No apartment records found.
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = filtered.map(apartment => {

        const id = Number(apartment.apartmentId);

        const status = String(apartment.occupancyStatus ?? "").toUpperCase();

        const safeStatus = status === "OCCUPIED" || status === "VACANT"
            ? status
            : "";

        return `
            <tr>

                <td>#${escapeHTML(id)}</td>

                <td>
                    <strong>${escapeHTML(apartment.apartmentNumber)}</strong>
                </td>

                <td>${escapeHTML(apartment.ownerName)}</td>

                <td>${escapeHTML(apartment.floorNumber)}</td>

                <td>${escapeHTML(apartment.numberOfRooms)}</td>

                <td>
                    ₹${Number(apartment.monthlyRent || 0).toLocaleString("en-IN")}
                </td>

                <td>
                    <span class="status ${safeStatus}">
                        ${escapeHTML(status)}
                    </span>
                </td>

                <td>
                    <div class="action-buttons">

                        <button class="edit-btn"
                            onclick="editApartment(${id})">
                            ✎ Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteApartment(${id})">
                            ✕ Delete
                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");
}

// DASHBOARD CALCULATIONS

function updateDashboard() {

    const total = apartments.length;

    const occupied = apartments.filter(
        a => String(a.occupancyStatus).toUpperCase() === "OCCUPIED"
    ).length;

    const vacant = apartments.filter(
        a => String(a.occupancyStatus).toUpperCase() === "VACANT"
    ).length;

    const rent = apartments.reduce(
        (sum, a) => sum + Number(a.monthlyRent || 0), 0
    );

    document.getElementById("totalCount").textContent = total;

    document.getElementById("occupiedCount").textContent = occupied;

    document.getElementById("vacantCount").textContent = vacant;

    document.getElementById("totalRent").textContent =
        "₹" + rent.toLocaleString("en-IN");
}

// POST AND PUT - FORM SUBMISSION

document.getElementById("apartmentFormElement")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const id = document.getElementById("apartmentId").value;

        const apartment = {

            apartmentNumber:
                document.getElementById("apartmentNumber").value.trim(),

            ownerName:
                document.getElementById("ownerName").value.trim(),

            floorNumber:
                Number(document.getElementById("floorNumber").value),

            numberOfRooms:
                Number(document.getElementById("numberOfRooms").value),

            monthlyRent:
                Number(document.getElementById("monthlyRent").value),

            occupancyStatus:
                document.getElementById("occupancyStatus").value

        };

        // FRONTEND VALIDATION

        if (!apartment.apartmentNumber || !apartment.ownerName) {
            showToast("Please enter apartment number and owner name.");
            return;
        }

        if (
            !Number.isInteger(apartment.floorNumber) ||
            apartment.floorNumber < 0
        ) {
            showToast("Enter a valid floor number.");
            return;
        }

        if (
            !Number.isInteger(apartment.numberOfRooms) ||
            apartment.numberOfRooms < 1
        ) {
            showToast("Number of rooms must be at least 1.");
            return;
        }

        if (
            !Number.isFinite(apartment.monthlyRent) ||
            apartment.monthlyRent < 0
        ) {
            showToast("Enter a valid monthly rent.");
            return;
        }

        if (!apartment.occupancyStatus) {
            showToast("Please select occupancy status.");
            return;
        }

        const submitBtn = document.getElementById("submitBtn");

        submitBtn.disabled = true;

        try {

            if (id) {

                // PUT - UPDATE APARTMENT

                await apiRequest(`${API_URL}/${id}`, {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(apartment)

                });

                showToast("Apartment updated successfully!");

            } else {

                // POST - ADD APARTMENT

                await apiRequest(API_URL, {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(apartment)

                });

                showToast("New apartment added successfully!");

            }

            resetForm();

            await loadApartments();

        } catch (error) {

            showToast(error.message);

        } finally {

            submitBtn.disabled = false;

        }

    });

// GET BY ID

async function searchApartmentById() {

    const id = document.getElementById("searchId").value.trim();

    if (!id || !/^[1-9]\d*$/.test(id)) {
        showToast("Please enter a valid apartment ID.");
        return;
    }

    const tbody = document.getElementById("apartmentTableBody");

    try {

        const apartment = await apiRequest(`${API_URL}/${id}`);

        if (!apartment || !apartment.apartmentId) {
            throw new Error("Apartment not found.");
        }

        apartments = [apartment];

        renderApartments();

        showToast("Apartment found successfully!");

    } catch (error) {

        tbody.innerHTML = `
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

// EDIT APARTMENT - LOAD DATA INTO FORM

async function editApartment(id) {

    try {

        const apartment = await apiRequest(`${API_URL}/${id}`);

        document.getElementById("apartmentId").value =
            apartment.apartmentId;

        document.getElementById("apartmentNumber").value =
            apartment.apartmentNumber ?? "";

        document.getElementById("ownerName").value =
            apartment.ownerName ?? "";

        document.getElementById("floorNumber").value =
            apartment.floorNumber ?? "";

        document.getElementById("numberOfRooms").value =
            apartment.numberOfRooms ?? "";

        document.getElementById("monthlyRent").value =
            apartment.monthlyRent ?? "";

        document.getElementById("occupancyStatus").value =
            apartment.occupancyStatus ?? "";

        document.getElementById("formTitle").textContent =
            "Update Apartment Details";

        document.getElementById("formTag").textContent =
            "EDIT APARTMENT";

        document.getElementById("submitBtn").textContent =
            "✓ Update Apartment";

        document.getElementById("apartmentForm")
            .scrollIntoView({ behavior: "smooth" });

        showToast("Apartment details loaded for editing.");

    } catch (error) {

        showToast(error.message);

    }
}

// DELETE APARTMENT

async function deleteApartment(id) {

    const confirmDelete = confirm(
        `Are you sure you want to delete apartment ID ${id}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showToast("Apartment deleted successfully!");

        if (document.getElementById("apartmentId").value == id) {
            resetForm();
        }

        await loadApartments();

    } catch (error) {

        showToast(error.message);

    }
}

// RESET FORM

function resetForm() {

    document.getElementById("apartmentFormElement").reset();

    document.getElementById("apartmentId").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Apartment";

    document.getElementById("formTag").textContent =
        "NEW APARTMENT";

    document.getElementById("submitBtn").textContent =
        "＋ Add Apartment";
}

// RESET SEARCH

function clearSearch() {

    document.getElementById("searchInput").value = "";

    document.getElementById("searchId").value = "";

    loadApartments();
}

// LOAD DATA WHEN PAGE OPENS

document.addEventListener("DOMContentLoaded", function() {

    loadApartments();

});
