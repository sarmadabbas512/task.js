let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");

let firstError = document.getElementById("firstError");
let lastError = document.getElementById("lastError");

// First Name validation
firstName.addEventListener("input", function () {
  if (firstName.value.length > 15) {
    firstError.style.display = "block";
  } else {
    firstError.style.display = "none";
  }
});

// Last Name validation
lastName.addEventListener("input", function () {
  if (lastName.value.length > 15) {
    lastError.style.display = "block";
  } else {
    lastError.style.display = "none";
  }
});

let phone = document.getElementById("phone");
let phoneError = document.getElementById("phoneError");

phone.addEventListener("input", function () {
  let value = phone.value;

  // Sirf numbers allow
  if (!/^[0-9]*$/.test(value)) {
    phoneError.innerText = "Only numbers allowed";
    phoneError.style.display = "block";
  }
  // 11 digits se kam
  else if (value.length < 11) {
    phoneError.innerText = "Phone number must be 11 digits";
    phoneError.style.display = "block";
  }
  // 11 digits se zyada
  else if (value.length > 11) {
    phoneError.innerText = "Only 11 digits allowed";
    phoneError.style.display = "block";
  }
  // bilkul sahi
  else {
    phoneError.style.display = "none";
  }
});

let email = document.getElementById("email");
let emailError = document.getElementById("emailError");

email.addEventListener("input", function () {
  let value = email.value;

  // Email pattern
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(value)) {
    emailError.innerText = "Please enter a valid email address";
    emailError.style.display = "block";
  } else {
    emailError.style.display = "none";
  }
});

let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");

let passError = document.getElementById("passError");
let confirmError = document.getElementById("confirmError");

// Password validation (min 8 characters)
password.addEventListener("input", function () {
  if (password.value.length < 8) {
    passError.innerText = "Password must be at least 8 characters";
    passError.style.display = "block";
  } else {
    passError.style.display = "none";
  }

  // confirm password bhi check ho sath sath
  checkMatch();
});

// Confirm Password validation
confirmPassword.addEventListener("input", function () {
  checkMatch();
});

// Function to check match
function checkMatch() {
  if (confirmPassword.value === "") {
    confirmError.style.display = "none";
    return;
  }

  if (password.value !== confirmPassword.value) {
    confirmError.innerText = "Passwords do not match";
    confirmError.style.display = "block";
  } else {
    confirmError.style.display = "none";
  }
}

let form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // form submit rok dega

  let isValid = true;

  // First Name
  if (firstName.value.trim() === "") {
    firstError.innerText = "First name is required";
    firstError.style.display = "block";
    isValid = false;
  }

  // Last Name
  if (lastName.value.trim() === "") {
    lastError.innerText = "Last name is required";
    lastError.style.display = "block";
    isValid = false;
  }

  // Phone
  if (phone.value.trim() === "") {
    phoneError.innerText = "Phone number is required";
    phoneError.style.display = "block";
    isValid = false;
  }

  // Email
  if (email.value.trim() === "") {
    emailError.innerText = "Email is required";
    emailError.style.display = "block";
    isValid = false;
  }

  // Password
  if (password.value.trim() === "") {
    passError.innerText = "Password is required";
    passError.style.display = "block";
    isValid = false;
  }

  // Confirm Password
  if (confirmPassword.value.trim() === "") {
    confirmError.innerText = "Confirm password is required";
    confirmError.style.display = "block";
    isValid = false;
  }

  // Agar sab sahi ho
  if (isValid) {
    alert("Form submitted successfully!");
    form.submit(); // optional
  }
});
