const button = document.querySelector("button");
const scoreInputs = document.querySelectorAll(".score");
const overallScore = document.getElementById("overallScore");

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
    } else {
        alert("Please enter a score from 1 to 5 for every category.");
    }
});