const button = document.getElementById("calculateScore");
const scoreInputs = document.querySelectorAll(".score");
const overallScore = document.getElementById("overallScore");
const employeeSelect = document.getElementById("employee");
const quarterSelect = document.getElementById("quarter");
const dateInput = document.getElementById("date");
const commentsInput = document.getElementById("comments");
const lastScore = document.getElementById("lastScore");
const lastScoreEmployee = document.getElementById("lastScoreEmployee");
const SCORE_STORAGE_KEY = "employeeQuarterlyScores";

function getScores() {
    return JSON.parse(localStorage.getItem(SCORE_STORAGE_KEY) || "[]");
}

function showLastScore() {
    const employee = employeeSelect.value;
    const scores = getScores()
        .filter(function (entry) {
            return entry.employee === employee;
        })
        .sort(function (a, b) {
            return new Date(b.savedAt) - new Date(a.savedAt);
        });

    lastScoreEmployee.textContent = employee;
    lastScore.textContent = scores.length ? scores[0].score.toFixed(2) : "No score yet";
}

employeeSelect.addEventListener("change", showLastScore);
showLastScore();
document.querySelector(".logout").addEventListener("click", signOut);

button.addEventListener("click", function () {
    let total = 0;
    let count = 0;

    scoreInputs.forEach(function (input) {
        const value = Number(input.value);

        if (value >= 1 && value <= 5) {
            total += value;
            count++;
        }
    });

    if (count === scoreInputs.length) {
        const average = total / count;
        overallScore.textContent = average.toFixed(2);

        const evaluatedOn = dateInput.value || new Date().toISOString().slice(0, 10);
        const scores = getScores();
        scores.push({
            employee: employeeSelect.value,
            quarter: quarterSelect.value,
            year: Number(evaluatedOn.slice(0, 4)),
            evaluatedOn: evaluatedOn,
            score: average,
            comments: commentsInput.value.trim(),
            savedAt: new Date().toISOString()
        });
        localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(scores));
        showLastScore();
    } else {
        alert("Please enter a score from 1 to 5 for every category.");
    }
});