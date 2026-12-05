
const API_URL = "http://localhost:3010/api/parcels";

let parcels = [];

// GET ALL PARCELS

async function loadParcels() {

    const table = document.getElementById("parcelTable");

    table.innerHTML = `
        <tr><td colspan="10" class="empty">Loading...</td></tr>
    `;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch parcels");
        }

        parcels = await response.json();

        if (!Array.isArray(parcels)) {
            throw new Error("Invalid response from server");
        }

        displayParcels();
        updateDashboard();

    } catch (error) {

        table.innerHTML = `
            <tr>
                <td colspan="10" class="empty">
                    ${escapeHTML(error.message)}. Check your backend.
                </td>
            </tr>
        `;

        showToast("Error loading parcels");

    }
}


// DISPLAY PARCELS

function displayParcels() {

    const table = document.getElementById("parcelTable");

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const status = document.getElementById("statusFilter").value;

    const filtered = parcels.filter(parcel => {

        const matchesSearch =
            String(parcel.parcelNumber || "").toLowerCase().includes(search) ||
            String(parcel.senderName || "").toLowerCase().includes(search) ||
            String(parcel.receiverName || "").toLowerCase().includes(search);

        const matchesStatus =
            !status || parcel.deliveryStatus === status;

        return matchesSearch && matchesStatus;

    });

    table.innerHTML = "";

    if (filtered.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="10" class="empty">
                    No parcel records found
                </td>
            </tr>
        `;

    }

    filtered.forEach(parcel => {

        const row = document.createElement("tr");

        const parcelStatus = String(parcel.deliveryStatus || "")
            .toUpperCase();

        const statusClass = [
            "BOOKED", "IN_TRANSIT", "DELIVERED", "CANCELLED"
        ].includes(parcelStatus) ? parcelStatus : "";

        row.innerHTML = `
            <td>${escapeHTML(parcel.parcelId)}</td>

            <td><b>${escapeHTML(parcel.parcelNumber)}</b></td>

            <td>${escapeHTML(parcel.senderName)}</td>

            <td>${escapeHTML(parcel.receiverName)}</td>

            <td>${escapeHTML(parcel.parcelWeight)} KG</td>

            <td>${escapeHTML(parcel.parcelType)}</td>

            <td>${escapeHTML(parcel.deliveryAddress)}</td>

            <td>
                <span class="status ${statusClass}">
                    ${escapeHTML(parcel.deliveryStatus)}
                </span>
            </td>

            <td>${escapeHTML(parcel.bookingDate)}</td>

            <td>
                <div class="actions">

                    <button class="view-btn"
                        onclick="viewParcel(${Number(parcel.parcelId)})">
                        View
                    </button>

                    <button class="edit-btn"
                        onclick="editParcel(${Number(parcel.parcelId)})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteParcel(${Number(parcel.parcelId)})">
                        Delete
                    </button>

                </div>
            </td>
        `;

        table.appendChild(row);

    });

    document.getElementById("recordCount").textContent =
        filtered.length + " records found";

}


// DASHBOARD COUNTS

function updateDashboard() {

    document.getElementById("totalCount").textContent =
        parcels.length;

    document.getElementById("bookedCount").textContent =
        parcels.filter(p => p.deliveryStatus === "BOOKED").length;

    document.getElementById("transitCount").textContent =
        parcels.filter(p => p.deliveryStatus === "IN_TRANSIT").length;

    document.getElementById("deliveredCount").textContent =
        parcels.filter(p => p.deliveryStatus === "DELIVERED").length;

}


// OPEN FORM

function openForm() {

    document.getElementById("parcelForm").reset();

    document.getElementById("parcelId").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Parcel";

    document.getElementById("submitBtn").textContent =
        "Save Parcel";

    document.getElementById("formContainer").style.display = "block";

    document.getElementById("formContainer").scrollIntoView({
        behavior: "smooth"
    });

}


// CLOSE FORM

function closeForm() {

    document.getElementById("formContainer").style.display = "none";

    document.getElementById("parcelForm").reset();

}


// POST AND PUT

document.getElementById("parcelForm")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("parcelId").value;

    const weight = Number(
        document.getElementById("parcelWeight").value
    );

    if (!Number.isFinite(weight) || weight <= 0) {
        showToast("Parcel weight must be greater than zero");
        return;
    }

    const parcel = {

        parcelNumber: document.getElementById("parcelNumber").value.trim(),

        senderName: document.getElementById("senderName").value.trim(),

        receiverName: document.getElementById("receiverName").value.trim(),

        parcelWeight: weight,

        parcelType: document.getElementById("parcelType").value,

        deliveryAddress: document.getElementById("deliveryAddress").value.trim(),

        deliveryStatus: document.getElementById("deliveryStatus").value,

        bookingDate: document.getElementById("bookingDate").value

    };

    if (Object.values(parcel).some(value => value === "")) {
        showToast("Please fill all fields");
        return;
    }

    const submitButton = document.getElementById("submitBtn");

    submitButton.disabled = true;

    try {

        const response = await fetch(
            id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL,
            {
                method: id ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(parcel)
            }
        );

        if (!response.ok) {

            const message = await response.text();

            throw new Error(message || "Operation failed");

        }

        showToast(
            id ? "Parcel updated successfully!" :
                 "Parcel added successfully!"
        );

        closeForm();

        await loadParcels();

    } catch (error) {

        showToast("Error: " + error.message);

    } finally {

        submitButton.disabled = false;

    }

});


// GET PARCEL BY ID

async function viewParcel(id) {

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error("Parcel not found");
        }

        const p = await response.json();

        alert(
            "PARCEL DETAILS\n\n" +
            "ID: " + p.parcelId + "\n" +
            "Parcel Number: " + p.parcelNumber + "\n" +
            "Sender: " + p.senderName + "\n" +
            "Receiver: " + p.receiverName + "\n" +
            "Weight: " + p.parcelWeight + " KG\n" +
            "Type: " + p.parcelType + "\n" +
            "Address: " + p.deliveryAddress + "\n" +
            "Status: " + p.deliveryStatus + "\n" +
            "Booking Date: " + p.bookingDate
        );

    } catch (error) {

        showToast(error.message);

    }

}


// EDIT PARCEL

async function editParcel(id) {

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error("Parcel not found");
        }

        const p = await response.json();

        document.getElementById("parcelId").value = p.parcelId;

        document.getElementById("parcelNumber").value = p.parcelNumber || "";

        document.getElementById("senderName").value = p.senderName || "";

        document.getElementById("receiverName").value = p.receiverName || "";

        document.getElementById("parcelWeight").value = p.parcelWeight ?? "";

        document.getElementById("parcelType").value = p.parcelType || "";

        document.getElementById("deliveryAddress").value =
            p.deliveryAddress || "";

        document.getElementById("deliveryStatus").value =
            p.deliveryStatus || "";

        document.getElementById("bookingDate").value =
            p.bookingDate || "";

        document.getElementById("formTitle").textContent =
            "Update Parcel";

        document.getElementById("submitBtn").textContent =
            "Update Parcel";

        document.getElementById("formContainer").style.display = "block";

        document.getElementById("formContainer").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        showToast(error.message);

    }

}


// DELETE PARCEL

async function deleteParcel(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this parcel?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Unable to delete parcel");
        }

        showToast("Parcel deleted successfully!");

        await loadParcels();

    } catch (error) {

        showToast(error.message);

    }

}


// SAFE HTML DISPLAY

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// TOAST MESSAGE

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}

loadParcels();
