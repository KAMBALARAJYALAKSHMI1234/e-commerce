// auth.js

// check login status on every protected page
function checkAuth() {
    if (!localStorage.getItem("loggedInUser")) {
        window.location.href = "login.html";
    }
}

// LOGIN
function datalog(e) {
    if (e && e.preventDefault) e.preventDefault();

    const name = document.getElementById("name").value;
    const pass = document.getElementById("pass1").value;

    const storedName = localStorage.getItem("name");
    const storedPass = localStorage.getItem("password");

    if (name === storedName && pass === storedPass) {
        localStorage.setItem("loggedInUser", name);
        window.location.href = "home.html";
    } else {
        alert("User not registered");
        window.location.href = "register.html";
    }
}

// REGISTER
function registration(e) {
    if (e && e.preventDefault) e.preventDefault();

    const username = document.getElementById("username").value;
    const pass = document.getElementById("pass").value;
    const conpass = document.getElementById("conpass").value;

    if (pass !== conpass || pass.length < 6) {
        alert("Password validation failed");
        return;
    }

    localStorage.setItem("name", username);
    localStorage.setItem("password", pass);

    alert("Registration Successful");
    window.location.href = "login.html";
}
