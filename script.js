document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    // ✅ Set your correct login details here
    const correctEmail = "admin@qualitech.com";
    const correctPassword = "12345";

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }

        if (!validateEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // ✅ check login
        if (email === correctEmail && password === correctPassword) {
            alert("Login successful!");
            window.location.href = "page2.html"; // home page
        } else {
            alert("Invalid email or password");
        }

    });

});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
