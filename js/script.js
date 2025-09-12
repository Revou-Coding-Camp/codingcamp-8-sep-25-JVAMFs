// ===== Navbar Toggle =====
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", !expanded);
  navMenu.classList.toggle("open");
});

// ===== Greeting Name =====
const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const greetName = document.getElementById("greetName");
const resetName = document.getElementById("resetName");

if (localStorage.getItem("username")) {
  greetName.textContent = localStorage.getItem("username");
}

nameForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem("username", name);
    greetName.textContent = name;
  }
});

resetName?.addEventListener("click", () => {
  localStorage.removeItem("username");
  greetName.textContent = "there";
  nameInput.value = "";
});

// ===== Contact Form Validation =====
const contactForm = document.getElementById("contactForm");
const submittedData = document.getElementById("submittedData");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const message = document.getElementById("message");

  // Reset errors
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

  if (!fullName.value.trim()) {
    document.getElementById("err-fullName").textContent = "Name is required";
    valid = false;
  }
  if (!email.value.includes("@")) {
    document.getElementById("err-email").textContent =
      "Valid email is required";
    valid = false;
  }
  if (!/^[0-9]+$/.test(phone.value)) {
    document.getElementById("err-phone").textContent =
      "Valid phone is required";
    valid = false;
  }
  if (!message.value.trim()) {
    document.getElementById("err-message").textContent = "Message is required";
    valid = false;
  }

  if (valid) {
    document.getElementById("outName").textContent = fullName.value;
    document.getElementById("outEmail").textContent = email.value;
    document.getElementById("outPhone").textContent = phone.value;
    document.getElementById("outMessage").textContent = message.value;
    submittedData.hidden = false;
    contactForm.reset();
  }
});

// ===== Footer Year =====
document.getElementById("year").textContent = new Date().getFullYear();
