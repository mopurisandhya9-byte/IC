
const API_URL = "http://localhost:3010/api/accounts";

let accounts = [];

// Fetch accounts from backend
async function loadAccounts() {

    const table = document.getElementById("accountTable");
    const message = document.getElementById("message");

    message.textContent = "Loading account details...";
    table.innerHTML = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch accounts");
        }

        const data = await response.json();

        accounts = Array.isArray(data) ? data : [];

        displayAccounts(accounts);

        message.textContent =
            "Total Accounts: " + accounts.length;

    } catch (error) {

        message.textContent =
            "Unable to load accounts. Check backend server.";

        console.error(error);
    }
}

// Display account details
function displayAccounts(data) {

    const table = document.getElementById("accountTable");

    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center;">
                    No Account Records Found
                </td>
            </tr>
        `;
        return;
    }

    data.forEach(account => {

        const row = document.createElement("tr");

        const values = [
            account.id,
            account.accountHolderName,
            account.accountNumber,
            account.accountType,
            account.balance,
            account.branchName,
            account.phoneNumber,
            account.accountStatus
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            if (index === 7) {

                const span = document.createElement("span");
                span.className = "status";
                span.textContent = value ?? "-";

                cell.appendChild(span);

            } else if (index === 4) {

                cell.textContent =
                    "₹" + Number(value ?? 0).toFixed(2);

            } else {

                cell.textContent = value ?? "-";
            }

            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// Search accounts
document.getElementById("searchInput")
.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredAccounts = accounts.filter(account => {

        return (
            String(account.id).toLowerCase().includes(searchValue) ||
            String(account.accountHolderName).toLowerCase().includes(searchValue) ||
            String(account.accountNumber).toLowerCase().includes(searchValue) ||
            String(account.accountType).toLowerCase().includes(searchValue) ||
            String(account.branchName).toLowerCase().includes(searchValue) ||
            String(account.accountStatus).toLowerCase().includes(searchValue)
        );

    });

    displayAccounts(filteredAccounts);

    document.getElementById("message").textContent =
        "Showing " + filteredAccounts.length + " accounts";
});

// Load accounts when page opens
loadAccounts();
