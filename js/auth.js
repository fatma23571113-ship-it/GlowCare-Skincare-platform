/* =========================
   SHOW / HIDE PASSWORD
========================= */

const showPassword = document.getElementById("showPassword");
const passwordInput = document.getElementById("password");

if (showPassword && passwordInput) {
    showPassword.addEventListener("change", function () {
        passwordInput.type = this.checked ? "text" : "password";
    });
}


/* =========================
   SIGN UP
========================= */

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("signupMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        const existingUser = JSON.parse(localStorage.getItem("glowUser"));

        if (existingUser && existingUser.email === email) {
            message.textContent = "This email is already registered!";
            message.style.color = "red";
            return;
        }

        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("glowUser", JSON.stringify(user));

        message.textContent = "Account created successfully!";
        message.style.color = "#c9a45c";

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1500);
    });
}


/* =========================
   LOGIN
========================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        const savedUser = JSON.parse(localStorage.getItem("glowUser"));

        if (
            savedUser &&
            savedUser.email === email &&
            savedUser.password === password
        ) {
            message.textContent = "Welcome back, " + savedUser.name + "!";
            message.style.color = "#c9a45c";

            localStorage.setItem("isLoggedIn", "true");

             setTimeout(function() {
               window.location.href = "index.html";
              }, 1500);

        } else {
            message.textContent = "Invalid email or password.";
            message.style.color = "red";
        }
    });
}
// Update Login / Logout Link

const authLink = document.getElementById("authLink");

if (authLink) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        authLink.textContent = "Logout";
        authLink.href = "#";

        authLink.addEventListener("click", function(event) {
            event.preventDefault();

            localStorage.removeItem("isLoggedIn");

            alert("You have logged out successfully!");

            window.location.href = "index.html";
        });
    }
}