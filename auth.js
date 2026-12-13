const SESSION_KEY = "employeeScoreDemoUser";
const EMPLOYEE_USERNAMES = ["German", "Jarrion", "William", "Henry"];

function getSignedInUser() {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
}

function requireRole(role) {
    const user = getSignedInUser();

    if (!user || user.role !== role) {
        window.location.replace("login.html");
        return false;
    }

    return true;
}

function requireSignedInUser() {
    if (!getSignedInUser()) {
        window.location.replace("login.html");
        return false;
    }

    return true;
}

function signOut() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("login.html");
}
