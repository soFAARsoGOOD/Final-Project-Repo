const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const normalizedUsername = username.toLowerCase();
    const employee = EMPLOYEE_USERNAMES.find(function (name) {
        return name.toLowerCase() === normalizedUsername;
    });

    if (!password || (normalizedUsername !== "admin" && !employee)) {
        loginError.textContent = "Enter admin or one of the listed employee usernames.";
        return;
    }

    const user = normalizedUsername === "admin"
        ? { username: "admin", role: "admin" }
        : { username: employee, role: "employee" };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    window.location.href = user.role === "admin" ? "index.html" : "history.html";
});
