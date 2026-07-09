// ==============================
// Get Form Elements
// ==============================

const form = document.getElementById("registerForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

const successMessage = document.getElementById("successMessage");

// ==============================
// Form Submit
// ==============================

form.addEventListener("submit", function (e) {

    // Prevent Default Submission
    e.preventDefault();

    // Clear Old Messages
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    // Name Validation
    if (fullname.value.trim() === "") {
        nameError.textContent = "Full name is required.";
        valid = false;
    }

    // Email Validation
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        valid = false;
    }

    // Phone Validation
    if (phone.value.trim() === "") {
        phoneError.textContent = "Phone number is required.";
        valid = false;
    }

    // Password Validation
    if (password.value.length < 8) {
        passwordError.textContent =
            "Password must be at least 8 characters long.";
        valid = false;
    }

    // Confirm Password
    if (password.value !== confirmPassword.value) {
        confirmError.textContent =
            "Passwords do not match.";
        valid = false;
    }

    // If Form is Valid
    if (valid) {

        // FormData Object
        const formData = new FormData(form);

        console.log("Full Name:", formData.get("fullname"));
        console.log("Email:", formData.get("email"));
        console.log("Phone:", formData.get("phone"));
        console.log("Password:", formData.get("password"));

        successMessage.textContent =
            "🎉 Registration Successful!";

        form.reset();

    }

});