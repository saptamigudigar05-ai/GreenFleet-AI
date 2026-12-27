document.addEventListener("DOMContentLoaded", () => {

    const navButtons = document.querySelectorAll(".nav-item");
    const pageTitle = document.getElementById("page-title");

    const dashboardPage = document.getElementById("dashboard-page");

    const fleetPage = document.getElementById("fleet-page");
    const optimizationPage = document.getElementById("optimization-page");
    const fuelPage = document.getElementById("fuel-page");
    const otherPage = document.getElementById("other-page");
    const analyticsPage = document.getElementById("analytics-page");
    const reportsPage = document.getElementById("reports-page");

    const signupScreen = document.getElementById("signup-screen");
const signupLink = document.getElementById("signup-link");
const backToLogin = document.getElementById("back-to-login");
const signupForm = document.getElementById("signup-form");

const forgotScreen = document.getElementById("forgot-screen");
const forgotLink = document.getElementById("forgot-link");
const backFromForgot = document.getElementById("back-from-forgot");
const forgotForm = document.getElementById("forgot-form");

const resetScreen = document.getElementById("reset-screen");
const resetForm = document.getElementById("reset-form");
const backToLoginReset = document.getElementById("back-to-login-reset");

function navigateTo(page, title) {

    navButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    dashboardPage.hidden = page !== "dashboard";
    fleetPage.hidden = page !== "fleet";
    optimizationPage.hidden = page !== "optimization";
    fuelPage.hidden = page !== "fuel";
    analyticsPage.hidden = page !== "analytics";
    console.log("Analytics navigation:", page, analyticsPage.hidden);

    reportsPage.hidden = page !== "reports";
    const builtPages = [
    "dashboard",
    "fleet",
    "optimization",
    "fuel",
    "analytics",
    "reports"
];

    otherPage.hidden = builtPages.includes(page);

    if (!builtPages.includes(page)) {
        otherPageTitle.textContent = title;
    }

    pageTitle.textContent = title;
    if (page === "analytics") {
    updateAnalytics();
}
}
    // Sidebar navigation
    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const page = button.dataset.page;

            const title = button.textContent.trim();

            navigateTo(page, title);
        });
    });

    // Dashboard action buttons
    document.querySelectorAll("[data-page-link]").forEach(button => {
        button.addEventListener("click", () => {
            const page = button.dataset.pageLink;

            const matchingButton = document.querySelector(
                `.nav-item[data-page="${page}"]`
            );

            if (matchingButton) {
                matchingButton.click();
            }
        });
    });

    // Refresh dashboard
    const refreshButton = document.getElementById("refresh-button");

    refreshButton.addEventListener("click", () => {

        refreshButton.textContent = "Refreshing...";

        setTimeout(() => {
            refreshButton.textContent = "Refresh Data";
        }, 800);

    });
// ADD VESSEL FUNCTIONALITY

const addButton = document.getElementById("add-vessel-button");
const modal = document.getElementById("vessel-modal");
const closeButton = document.getElementById("close-modal");
const form = document.getElementById("vessel-form");
const tableBody = document.getElementById("fleet-table-body");

if (addButton && modal && closeButton && form && tableBody) {

    addButton.addEventListener("click", () => {
        modal.hidden = false;
    });

    closeButton.addEventListener("click", () => {
        modal.hidden = true;
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.hidden = true;
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("vessel-name").value.trim();
        const id = document.getElementById("vessel-id").value.trim();
        const route = document.getElementById("vessel-route").value.trim();
        const efficiency = document.getElementById("vessel-efficiency").value;

        const row = document.createElement("tr");

        [name, id, route, "Active", efficiency + "%"].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);

        form.reset();
        modal.hidden = true;
    });
}
// FLEET OPTIMIZATION

const analyzeButton = document.getElementById("analyze-fleet");
const runButton = document.getElementById("run-optimization");

function runFleetAnalysis() {

    const objective = document.getElementById(
        "optimization-objective"
    ).value;

    const fleetSize = Number(
        document.getElementById("fleet-size").value
    );

    const results = document.getElementById(
        "optimization-results"
    );

    const status = document.getElementById(
        "optimization-status"
    );

    if (fleetSize < 1 || !Number.isInteger(fleetSize)) {
        status.textContent = "Enter a valid fleet size.";
        return;
    }

    const vessels = [
        "Ocean Explorer",
        "Green Horizon",
        "Pacific Star",
        "Blue Wave"
    ];

    const routes = [
        ["Mumbai - Singapore", "Mumbai - Colombo"],
        ["Chennai - Colombo", "Chennai - Galle"],
        ["Kochi - Dubai", "Kochi - Muscat"],
        ["Visakhapatnam - Singapore", "Visakhapatnam - Port Klang"]
    ];

    results.innerHTML = "";

    for (let i = 0; i < Math.min(fleetSize, vessels.length); i++) {

        const row = document.createElement("tr");

        const savings = objective === "fuel" ? "12.5%" :
                        objective === "distance" ? "9.2%" :
                        objective === "carbon" ? "14.1%" : "8.7%";

        const values = [
            vessels[i],
            routes[i][0],
            routes[i][1],
            savings
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        results.appendChild(row);
    }

    status.textContent = "Demo analysis completed successfully.";
}

if (analyzeButton) {
    analyzeButton.addEventListener("click", runFleetAnalysis);
}

if (runButton) {
    runButton.addEventListener("click", runFleetAnalysis);
}
// FUEL MANAGEMENT REFRESH

const fuelRefresh = document.getElementById("fuel-refresh");

if (fuelRefresh) {
    fuelRefresh.addEventListener("click", () => {

        fuelRefresh.textContent = "Refreshing...";

        setTimeout(() => {
            fuelRefresh.textContent = "Refresh Data";
        }, 800);

    });
}
// ANALYTICS REFRESH

const analyticsRefresh = document.getElementById("analytics-refresh");

if (analyticsRefresh) {
    analyticsRefresh.addEventListener("click", () => {

        analyticsRefresh.textContent = "Refreshing...";
        analyticsRefresh.disabled = true;

        setTimeout(() => {
            analyticsRefresh.textContent = "Refresh Analytics";
            analyticsRefresh.disabled = false;
        }, 800);

    });
}

// =====================================
// GREENFLEET AI AUTHENTICATION
// =====================================

const authContainer = document.getElementById("auth-container");
const splashScreen = document.getElementById("splash-screen");
const welcomeScreen = document.getElementById("welcome-screen");
const loginScreen = document.getElementById("login-screen");
const mainApp = document.getElementById("main-app");

const welcomeLogin = document.getElementById("welcome-login");
const loginForm = document.getElementById("login-form");

// Show splash screen first
splashScreen.hidden = false;
welcomeScreen.hidden = true;
loginScreen.hidden = true;
console.log("GreenFleet authentication started");

// Move from splash to welcome
setTimeout(() => {
    splashScreen.hidden = true;
    welcomeScreen.hidden = false;
}, 2500);

// Welcome to Login
welcomeLogin.addEventListener("click", () => {
    welcomeScreen.hidden = true;
    loginScreen.hidden = false;
});

// Open Create Account screen
signupLink.addEventListener("click", () => {
    loginScreen.hidden = true;
    signupScreen.hidden = false;
});

// Return to Login screen
backToLogin.addEventListener("click", () => {
    signupScreen.hidden = true;
    loginScreen.hidden = false;
});

// Create Account form
signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("Account creation demo successful!");

    signupScreen.hidden = true;
    loginScreen.hidden = false;
});

// Login to Dashboard
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    if (email && password) {
        authContainer.hidden = true;
        mainApp.hidden = false;
    }
});
// Open Forgot Password screen
forgotLink.addEventListener("click", () => {
    loginScreen.hidden = true;
    forgotScreen.hidden = false;
});

// Return to Login screen
backFromForgot.addEventListener("click", () => {
    forgotScreen.hidden = true;
    loginScreen.hidden = false;
});

// Forgot Password → Reset Password
forgotForm.addEventListener("submit", (event) => {
    event.preventDefault();

    forgotScreen.hidden = true;
    resetScreen.hidden = false;
});

// Reset Password
resetForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newPassword = document.getElementById("new-password").value;
    const repeatPassword = document.getElementById("repeat-password").value;

    if (newPassword !== repeatPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("Password reset demo successful!");

    resetScreen.hidden = true;
    loginScreen.hidden = false;
});

// Back to Login
backToLoginReset.addEventListener("click", () => {
    resetScreen.hidden = true;
    loginScreen.hidden = false;
});
// VIEW ALL FLEET ACTIVITY
const viewAllButton = document.querySelector(".activity-section .secondary-button");

if (viewAllButton) {
    viewAllButton.addEventListener("click", () => {
        navigateTo("reports", "Fleet Activity Reports");
    });
}
// CREATE NEW REPORT
const createReportButton = document.getElementById("create-report");
const reportType = document.getElementById("report-type");
const reportPeriod = document.getElementById("report-period");
const reportsTableBody = document.getElementById("reports-table-body");

if (createReportButton) {
    createReportButton.addEventListener("click", () => {

        const category = reportType.value;
        const period = reportPeriod.value;

        createReportButton.disabled = true;
        createReportButton.textContent = "Generating...";

        setTimeout(() => {

            const newRow = document.createElement("tr");

            newRow.innerHTML = `
                <td>${category} Report</td>
                <td>${category}</td>
                <td>${period}</td>
                <td><span class="badge active-badge">Available</span></td>
                <td>
    <button class="download-report-btn">Download</button>
</td>
            `;

            reportsTableBody.prepend(newRow);

            createReportButton.disabled = false;
            createReportButton.textContent = "Create Report";

            alert("Report generated successfully!");

        }, 1200);
    });
}
// DOWNLOAD REPORT AS CSV
const reportBody = document.getElementById("reports-table-body");

if (reportBody) {
    reportBody.addEventListener("click", (event) => {

        if (!event.target.classList.contains("download-report-btn")) {
            return;
        }

        const row = event.target.closest("tr");
        const cells = row.querySelectorAll("td");

        const reportData = [
            ["Report Name", "Category", "Period", "Status"],
            ...[Array.from(cells).slice(0, 4).map(cell => cell.innerText.trim())]
        ];

        const csv = reportData
            .map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(","))
            .join("\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
        });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "GreenFleet_Report.csv";
        link.click();

        URL.revokeObjectURL(link.href);
    });
}
// SEARCH AND FILTER REPORTS
const reportSearchInput = document.getElementById("report-search-input");
const reportCategoryFilter = document.getElementById("report-category-filter");
const reportTable = document.getElementById("reports-table-body");

function filterReports() {
    if (!reportTable) return;

    const searchValue = reportSearchInput.value.toLowerCase();
    const categoryValue = reportCategoryFilter.value.toLowerCase();

    const rows = reportTable.querySelectorAll("tr");

    rows.forEach(row => {
        const reportName = row.cells[0].innerText.toLowerCase();
        const category = row.cells[1].innerText.toLowerCase();

        const matchesSearch =
            reportName.includes(searchValue) ||
            category.includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            category.includes(categoryValue);

        row.hidden = !(matchesSearch && matchesCategory);
    });
}

if (reportSearchInput && reportCategoryFilter) {
    reportSearchInput.addEventListener("input", filterReports);
    reportCategoryFilter.addEventListener("change", filterReports);
}
// SAVE SETTINGS
const saveSettingsButton = document.getElementById("save-settings");

if (saveSettingsButton) {
    saveSettingsButton.addEventListener("click", () => {

        const settings = {
            name: document.getElementById("settings-name").value,
            email: document.getElementById("settings-email").value,
            theme: document.getElementById("settings-theme").value,
            notifications: document.getElementById("settings-notifications").value,
            fuelUnit: document.getElementById("fuel-unit").value,
            distanceUnit: document.getElementById("distance-unit").value
        };

        localStorage.setItem("greenfleetSettings", JSON.stringify(settings));
const notificationStatus = settings.notifications;

if (notificationStatus === "disabled") {
    console.log("Notifications disabled");
} else {
    console.log("Notifications enabled");
}
        document.getElementById("settings-message").textContent =
            "Settings saved successfully!";

    });
}

// LOAD SAVED SETTINGS
const savedSettings = JSON.parse(
    localStorage.getItem("greenfleetSettings") || "{}"
);

if (savedSettings.name !== undefined) {
    document.getElementById("settings-name").value = savedSettings.name;
    document.getElementById("settings-email").value = savedSettings.email;
    document.getElementById("settings-theme").value = savedSettings.theme;
    document.getElementById("settings-notifications").value = savedSettings.notifications;
    document.getElementById("fuel-unit").value = savedSettings.fuelUnit;
    document.getElementById("distance-unit").value = savedSettings.distanceUnit;
}
// APPLY THEME
const themeSelect = document.getElementById("settings-theme");

function applyTheme() {
    document.body.classList.toggle(
        "dark-mode",
        themeSelect.value === "dark"
    );
}

themeSelect.addEventListener("change", applyTheme);

// Apply saved theme when the app opens
applyTheme();
// RESET SETTINGS
const resetSettingsButton = document.getElementById("reset-settings");

if (resetSettingsButton) {
    resetSettingsButton.addEventListener("click", () => {
        const confirmReset = confirm("Are you sure you want to reset all settings?");

        if (!confirmReset) return;

        localStorage.removeItem("greenfleetSettings");

        document.getElementById("settings-name").value = "";
        document.getElementById("settings-email").value = "";
        document.getElementById("settings-theme").value = "light";
        document.getElementById("settings-notifications").value = "enabled";
        document.getElementById("fuel-unit").value = "Litres";
        document.getElementById("distance-unit").value = "Kilometres";

        document.body.classList.remove("dark-mode");

        document.getElementById("settings-message").textContent =
            "Settings reset successfully!";
    });
}
// UPDATE PROFILE PREVIEW

const profileName = document.getElementById("settings-name");
const profileEmail = document.getElementById("settings-email");
const displayName = document.getElementById("profile-display-name");
const displayEmail = document.getElementById("profile-display-email");
const profileAvatar = document.getElementById("profile-avatar");

function updateProfilePreview() {
    const name = profileName.value.trim();
    const email = profileEmail.value.trim();

    displayName.textContent = name || "Your Name";
    displayEmail.textContent = email || "your@email.com";
    profileAvatar.textContent = name ? name.charAt(0).toUpperCase() : "U";
}

profileName.addEventListener("input", updateProfilePreview);
profileEmail.addEventListener("input", updateProfilePreview);

updateProfilePreview();
// OPEN AND CLOSE ADD VESSEL FORM

const addVesselButton = document.getElementById("add-vessel-button");
const addVesselForm = document.getElementById("add-vessel-form");

if (addVesselButton && addVesselForm) {
    addVesselButton.addEventListener("click", () => {
        addVesselForm.hidden = !addVesselForm.hidden;

        addVesselButton.textContent = addVesselForm.hidden
            ? "+ Add Vessel"
            : "Cancel";
    });
}
// REGISTER NEW VESSEL

const saveVesselButton = document.getElementById("save-vessel");
const fleetTableBody = document.getElementById("fleet-table-body");

if (saveVesselButton && fleetTableBody) {
    saveVesselButton.addEventListener("click", () => {

        const name = document.getElementById("vessel-name").value.trim();
        const id = document.getElementById("vessel-id").value.trim();
        const route = document.getElementById("vessel-route").value.trim();
        const fuel = document.getElementById("vessel-fuel").value;
        const status = document.getElementById("vessel-status").value;

        if (!name || !id || !route) {
            alert("Please fill in all vessel details.");
            return;
        }

        const existingIds = Array.from(
            fleetTableBody.querySelectorAll("tr td:nth-child(2)")
        ).map(cell => cell.textContent.trim().toLowerCase());

        if (existingIds.includes(id.toLowerCase())) {
            alert("This Vessel ID already exists.");
            return;
        }

        const statusClass = status === "Active"
            ? "active-badge"
            : status === "Maintenance"
                ? "maintenance-badge"
                : "inactive-badge";

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
    <td>${name}</td>
    <td>${id}</td>
    <td>${route}</td>
    <td><span class="badge ${statusClass}">${status}</span></td>
    <td>--</td>
    <td>
        <button class="delete-vessel-btn">Delete</button>
    </td>
`;

        fleetTableBody.appendChild(newRow);
        saveFleetData();
        updateFleetSummary();
        updateDashboardStats();
        document.getElementById("vessel-name").value = "";
        document.getElementById("vessel-id").value = "";
        document.getElementById("vessel-route").value = "";
        document.getElementById("vessel-fuel").value = "Diesel";
        document.getElementById("vessel-status").value = "Active";

        document.getElementById("add-vessel-form").hidden = true;
        document.getElementById("add-vessel-button").textContent = "+ Add Vessel";

        alert("Vessel registered successfully!");
    });
}
// DELETE VESSEL

const fleetBody = document.getElementById("fleet-table-body");

if (fleetBody) {
    fleetBody.addEventListener("click", (event) => {
        if (!event.target.classList.contains("delete-vessel-btn")) return;

        const row = event.target.closest("tr");
        const vesselName = row.cells[0].textContent;

        const confirmDelete = confirm(
            `Are you sure you want to delete ${vesselName}?`
        );

        if (confirmDelete) {
    row.remove();
    saveFleetData();
    updateFleetSummary();
    updateDashboardStats();
}
    });
}
// SEARCH FLEET VESSELS

// SEARCH AND FILTER FLEET

const fleetSearchInput = document.getElementById("fleet-search-input");
const fleetStatusFilter = document.getElementById("fleet-status-filter");

function filterFleet() {
    const searchValue = fleetSearchInput.value.toLowerCase();
    const statusValue = fleetStatusFilter.value.toLowerCase();

    const rows = fleetTableBody.querySelectorAll("tr");

    rows.forEach(row => {
        const rowText = row.innerText.toLowerCase();
        const status = row.cells[3].innerText.toLowerCase();

        const matchesSearch = rowText.includes(searchValue);
        const matchesStatus =
            statusValue === "all" || status === statusValue;

        row.hidden = !(matchesSearch && matchesStatus);
    });
}

if (fleetSearchInput && fleetStatusFilter && fleetTableBody) {
    fleetSearchInput.addEventListener("input", filterFleet);
    fleetStatusFilter.addEventListener("change", filterFleet);
}
// UPDATE FLEET SUMMARY

function updateFleetSummary() {
    const rows = fleetTableBody.querySelectorAll("tr");

    let total = rows.length;
    let active = 0;
    let maintenance = 0;
    let inactive = 0;

    rows.forEach(row => {
        const status = row.cells[3].innerText.trim().toLowerCase();

        if (status === "active") active++;
        else if (status === "maintenance") maintenance++;
        else if (status === "inactive") inactive++;
    });

    document.getElementById("fleet-total-count").textContent = total;
    document.getElementById("fleet-active-count").textContent = active;
    document.getElementById("fleet-maintenance-count").textContent = maintenance;
    document.getElementById("fleet-inactive-count").textContent = inactive;
}

updateFleetSummary();
// SORT FLEET TABLE

const fleetTable = document.getElementById("fleet-table");

if (fleetTable) {
    const headers = fleetTable.querySelectorAll("thead th");

    headers.forEach((header, index) => {
        if (index > 3) return; // Skip Fuel Efficiency and Action

        header.style.cursor = "pointer";
        header.title = "Click to sort";

        header.addEventListener("click", () => {
            const rows = Array.from(fleetTableBody.querySelectorAll("tr"));

            const ascending = header.dataset.order !== "asc";

            rows.sort((a, b) => {
                const valueA = a.cells[index].innerText.trim().toLowerCase();
                const valueB = b.cells[index].innerText.trim().toLowerCase();

                return ascending
                    ? valueA.localeCompare(valueB)
                    : valueB.localeCompare(valueA);
            });

            rows.forEach(row => fleetTableBody.appendChild(row));

            headers.forEach(item => delete item.dataset.order);
            header.dataset.order = ascending ? "asc" : "desc";

            updateFleetSummary();
        });
    });
}
// SAVE FLEET DATA

function saveFleetData() {
    const rows = Array.from(fleetTableBody.querySelectorAll("tr"));

    const vessels = rows.map(row => ({
        name: row.cells[0].innerText.trim(),
        id: row.cells[1].innerText.trim(),
        route: row.cells[2].innerText.trim(),
        status: row.cells[3].innerText.trim(),
        efficiency: row.cells[4].innerText.trim()
    }));

    localStorage.setItem("greenfleetVessels", JSON.stringify(vessels));
}

// LOAD SAVED FLEET DATA

function loadFleetData() {
    const savedVessels = JSON.parse(
        localStorage.getItem("greenfleetVessels") || "null"
    );

    if (!savedVessels) return;

    fleetTableBody.innerHTML = "";

    savedVessels.forEach(vessel => {
        const statusClass =
            vessel.status === "Active" ? "active-badge" :
            vessel.status === "Maintenance" ? "maintenance-badge" :
            "inactive-badge";

        const row = document.createElement("tr");

        const values = [
            vessel.name,
            vessel.id,
            vessel.route
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = `badge ${statusClass}`;
        badge.textContent = vessel.status;
        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        const efficiencyCell = document.createElement("td");
        efficiencyCell.textContent = vessel.efficiency;
        row.appendChild(efficiencyCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-vessel-btn";
        deleteButton.textContent = "Delete";
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        fleetTableBody.appendChild(row);
    });

    updateFleetSummary();
}

loadFleetData();
// GREENFLEET OPTIMIZATION ENGINE

const analyzeFleetButton = document.getElementById("analyze-fleet");
const runOptimizationButton = document.getElementById("run-optimization");

function runFleetAnalysis() {

    const startingPort = document.getElementById("starting-port").value.trim();
    const destinationPort = document.getElementById("destination-port").value.trim();
    const distance = Number(document.getElementById("route-distance").value);
    const objective = document.getElementById("optimization-objective").value;
    const priority = document.getElementById("optimization-priority").value;

    if (!startingPort || !destinationPort || !distance || distance <= 0) {
        alert("Please enter both ports and a valid distance.");
        return;
    }

    const savingsRates = {
        fuel: 18.5,
        distance: 14.2,
        carbon: 16.8,
        cost: 12.5
    };

    let savings = savingsRates[objective];

    if (priority === "High Efficiency") savings += 2;
    if (priority === "Maximum Sustainability") savings += 1.5;

    const optimizedDistance = distance * (1 - savings / 100);
    const fuelSaved = distance * 0.03 * (savings / 100);
    const carbonSaved = fuelSaved * 2.68;

    const fleetRows = fleetTableBody.querySelectorAll("tr");
    const resultsBody = document.getElementById("optimization-results");

    resultsBody.innerHTML = "";

    fleetRows.forEach(row => {

        const vesselName = row.cells[0].innerText;
        const currentRoute = row.cells[2].innerText;

        const resultRow = document.createElement("tr");

        resultRow.innerHTML = `
            <td>${vesselName}</td>
            <td>${currentRoute}</td>
            <td>${startingPort} - ${destinationPort}</td>
            <td>${savings.toFixed(1)}%</td>
        `;

        resultsBody.appendChild(resultRow);
    });

    document.getElementById("optimization-status").textContent =
        "Analysis completed successfully.";

    alert(
        `Optimization Analysis Complete!\n\n` +
        `Estimated distance: ${optimizedDistance.toFixed(1)} km\n` +
        `Estimated fuel saved: ${fuelSaved.toFixed(2)} litres\n` +
        `Estimated carbon saved: ${carbonSaved.toFixed(2)} kg`
    );
}

if (analyzeFleetButton) {
    analyzeFleetButton.addEventListener("click", runFleetAnalysis);
}

if (runOptimizationButton) {
    runOptimizationButton.addEventListener("click", runFleetAnalysis);
}
// FUEL RECORD MANAGEMENT

const addFuelButton = document.getElementById("add-fuel-record");
const fuelTableBody = document.getElementById("fuel-table-body");

function displayFuelRecord(record) {
    const row = document.createElement("tr");

    const values = [
        record.vessel,
        `${record.litres.toFixed(1)} L`,
        `${record.efficiency.toFixed(2)} km/L`,
        `${record.emissions.toFixed(2)} T`
    ];

    values.forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className = "badge active-badge";
    badge.textContent = "Recorded";

    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    fuelTableBody.prepend(row);
}

function loadFuelRecords() {
    const savedRecords = JSON.parse(
        localStorage.getItem("greenfleetFuelRecords") || "[]"
    );

    savedRecords.forEach(record => {
        displayFuelRecord(record);
    });

    updateFuelStatistics(savedRecords);
    updateDashboardStats();
}

function updateFuelStatistics(records) {
    const totalLitres = records.reduce(
        (sum, record) => sum + record.litres, 0
    );

    const totalCost = records.reduce(
        (sum, record) => sum + record.cost, 0
    );

    const totalEmissions = records.reduce(
        (sum, record) => sum + record.emissions, 0
    );

    const totalDistance = records.reduce(
        (sum, record) => sum + (record.litres * record.efficiency), 0
    );

    const averageEfficiency = totalLitres > 0
        ? totalDistance / totalLitres
        : 0;

    document.getElementById("fuel-total-consumption").textContent =
        totalLitres.toFixed(1) + " L";

    document.getElementById("fuel-average-efficiency").textContent =
        averageEfficiency.toFixed(2) + " km/L";

    document.getElementById("fuel-total-expenditure").textContent =
        "₹" + totalCost.toLocaleString("en-IN");

    document.getElementById("fuel-total-emissions").textContent =
        totalEmissions.toFixed(2) + " T";
}

if (addFuelButton && fuelTableBody) {
    addFuelButton.addEventListener("click", () => {

        const vessel = document.getElementById("fuel-vessel").value;
        const litres = Number(document.getElementById("fuel-consumed").value);
        const distance = Number(document.getElementById("fuel-distance").value);
        const price = Number(document.getElementById("fuel-price").value);

        const message = document.getElementById("fuel-record-message");

        if (litres <= 0 || distance <= 0 || price <= 0) {
            message.textContent = "Please enter valid values in all fields.";
            return;
        }

        const record = {
            vessel: vessel,
            litres: litres,
            efficiency: distance / litres,
            cost: litres * price,
            emissions: (litres * 2.68) / 1000
        };

        displayFuelRecord(record);

        const savedRecords = JSON.parse(
            localStorage.getItem("greenfleetFuelRecords") || "[]"
        );

        savedRecords.push(record);

        localStorage.setItem(
            "greenfleetFuelRecords",
            JSON.stringify(savedRecords)
        );
        updateFuelStatistics(savedRecords);

        message.textContent = "Fuel record saved successfully.";

        document.getElementById("fuel-consumed").value = "";
        document.getElementById("fuel-distance").value = "";
        document.getElementById("fuel-price").value = "";
    });
}

loadFuelRecords();
updateDashboardStats();
// ANALYTICS DASHBOARD

function updateAnalytics() {

    const fuelRecords = JSON.parse(
        localStorage.getItem("greenfleetFuelRecords") || "[]"
    );

    const totalFuel = fuelRecords.reduce(
        (sum, record) => sum + record.litres, 0
    );

    const totalEmissions = fuelRecords.reduce(
        (sum, record) => sum + record.emissions, 0
    );

    const averageFuel = fuelRecords.length
        ? totalFuel / fuelRecords.length
        : 0;

    const vesselRows = fleetTableBody.querySelectorAll("tr");

    const totalVessels = vesselRows.length;

    const activeVessels = Array.from(vesselRows).filter(row =>
        row.cells[3].innerText.trim() === "Active"
    ).length;

    const efficiency = totalVessels
        ? (activeVessels / totalVessels) * 100
        : 0;

    document.getElementById("analytics-efficiency").textContent =
        efficiency.toFixed(1) + "%";

    document.getElementById("analytics-fuel").textContent =
        averageFuel.toFixed(1) + " L";

    document.getElementById("analytics-carbon").textContent =
        totalEmissions.toFixed(2) + " T";

    updateUptimeMetric();

    const analyticsBody =
        document.getElementById("analytics-table-body");

    analyticsBody.innerHTML = "";

    vesselRows.forEach(row => {

        const name = row.cells[0].innerText;
        const status = row.cells[3].innerText.trim();

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${name}</td>
            <td>${status === "Active" ? "Active" : "Review"}</td>
            <td>Fleet record</td>
            <td>N/A</td>
            <td>
                <span class="badge ${
                    status === "Active"
                    ? "active-badge"
                    : "maintenance-badge"
                }">${status}</span>
            </td>
        `;

        analyticsBody.appendChild(newRow);
    });
}

const analyticsRefreshButton =
    document.getElementById("analytics-refresh");

if (analyticsRefreshButton) {
    analyticsRefreshButton.addEventListener(
        "click",
        updateAnalytics
    );
}

updateAnalytics();
// UPDATE DASHBOARD STATISTICS

function updateDashboardStats() {
    // Read the same vessel rows used by Fleet Management.
    const vessels = Array.from(fleetTableBody.querySelectorAll("tr"));
    const totalVessels = vessels.length;

    const getStatusCount = (statusName) => vessels.filter(row =>
        row.cells[3].innerText.trim().toLowerCase() === statusName
    ).length;

    const activeVessels = getStatusCount("active");
    const maintenanceVessels = getStatusCount("maintenance");
    const transitVessels = getStatusCount("in transit");

    // Dashboard summary
    document.getElementById("dashboard-total-vessels").textContent = totalVessels;
    document.getElementById("dashboard-active-vessels").textContent = activeVessels;

    // Fleet Management lower statistic cards
    const fleetCardValues = {
        "fleet-card-total-count": totalVessels,
        "fleet-card-active-count": activeVessels,
        "fleet-card-transit-count": transitVessels,
        "fleet-card-maintenance-count": maintenanceVessels
    };

    Object.entries(fleetCardValues).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });

    // Fuel and emissions continue to use the saved fuel records.
    const fuelRecords = JSON.parse(
        localStorage.getItem("greenfleetFuelRecords") || "[]"
    );

    const totalFuel = fuelRecords.reduce(
        (sum, record) => sum + Number(record.litres || 0), 0
    );

    const totalEmissions = fuelRecords.reduce(
        (sum, record) => sum + Number(record.emissions || 0), 0
    );

    document.getElementById("dashboard-fuel-consumption").innerHTML =
        totalFuel.toLocaleString("en-IN") + " <small>L</small>";

    document.getElementById("dashboard-carbon-emissions").innerHTML =
        totalEmissions.toFixed(2) + " <small>T</small>";
}

updateDashboardStats();
// OPERATIONAL UPTIME TRACKER

const calculateUptimeButton =
    document.getElementById("calculate-uptime");

function updateUptimeMetric() {

    const records = JSON.parse(
        localStorage.getItem("greenfleetUptimeRecords") || "[]"
    );

    const totalScheduled = records.reduce(
        (sum, record) => sum + record.scheduled, 0
    );

    const totalDowntime = records.reduce(
        (sum, record) => sum + record.downtime, 0
    );

    const uptime = totalScheduled > 0
        ? ((totalScheduled - totalDowntime) / totalScheduled) * 100
        : null;

    document.getElementById("analytics-uptime").textContent =
        uptime === null ? "N/A" : uptime.toFixed(1) + "%";
}

if (calculateUptimeButton) {

    calculateUptimeButton.addEventListener("click", () => {

        const vessel = document.getElementById("uptime-vessel").value;
        const scheduled = Number(
            document.getElementById("scheduled-hours").value
        );
        const downtime = Number(
            document.getElementById("downtime-hours").value
        );

        const message = document.getElementById("uptime-message");

        if (
            !Number.isFinite(scheduled) ||
            !Number.isFinite(downtime) ||
            scheduled <= 0 ||
            downtime < 0 ||
            downtime > scheduled
        ) {
            message.textContent = "Please enter valid operating hours.";
            return;
        }

        const records = JSON.parse(
            localStorage.getItem("greenfleetUptimeRecords") || "[]"
        );

        records.push({
            vessel,
            scheduled,
            downtime
        });

        localStorage.setItem(
            "greenfleetUptimeRecords",
            JSON.stringify(records)
        );

        updateUptimeMetric();

        message.textContent = "Uptime calculated and saved successfully.";

        document.getElementById("scheduled-hours").value = "";
        document.getElementById("downtime-hours").value = "";
    });
}

updateUptimeMetric();
});