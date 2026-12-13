const employeeSelect = document.getElementById("historyEmployee");
const historyRows = document.getElementById("historyRows");
const historySummary = document.getElementById("historySummary");
const employeeField = document.getElementById("employeeField");
const evaluationLink = document.getElementById("evaluationLink");
const SCORE_STORAGE_KEY = "employeeQuarterlyScores";
const quarterNames = ["Q1", "Q2", "Q3", "Q4"];
const signedInUser = getSignedInUser();

if (signedInUser.role === "employee") {
    employeeSelect.value = signedInUser.username;
    employeeField.hidden = true;
    evaluationLink.hidden = true;
    document.getElementById("historyTitle").textContent = "Your Scores and Comments";
}

document.querySelector(".logout").addEventListener("click", signOut);

function getLastFourQuarters() {
    const now = new Date();
    const currentQuarter = Math.floor(now.getMonth() / 3);

    return Array.from({ length: 4 }, function (_, index) {
        const quarterOffset = currentQuarter - (3 - index);
        const year = now.getFullYear() + Math.floor(quarterOffset / 4);
        const quarterIndex = ((quarterOffset % 4) + 4) % 4;

        return { quarter: quarterNames[quarterIndex], year: year };
    });
}

function renderHistory() {
    const employee = signedInUser.role === "employee"
        ? signedInUser.username
        : employeeSelect.value;
    const scores = JSON.parse(localStorage.getItem(SCORE_STORAGE_KEY) || "[]");
    const quarters = getLastFourQuarters();

    historySummary.textContent = "Showing quarterly scores for " + employee + ".";
    historyRows.replaceChildren();

    quarters.forEach(function (period) {
        const score = scores
            .filter(function (entry) {
                return entry.employee === employee
                    && entry.quarter === period.quarter
                    && entry.year === period.year;
            })
            .sort(function (a, b) {
                return new Date(b.savedAt) - new Date(a.savedAt);
            })[0];
        const row = document.createElement("tr");
        const quarterCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const scoreCell = document.createElement("td");
        const commentsCell = document.createElement("td");

        quarterCell.textContent = period.quarter + " " + period.year;
        dateCell.textContent = score ? score.evaluatedOn : "No evaluation";
        scoreCell.textContent = score ? score.score.toFixed(2) : "No score";
        commentsCell.textContent = score && score.comments
            ? score.comments
            : "No comment provided";
        row.append(quarterCell, dateCell, scoreCell, commentsCell);
        historyRows.append(row);
    });
}

employeeSelect.addEventListener("change", renderHistory);
renderHistory();
