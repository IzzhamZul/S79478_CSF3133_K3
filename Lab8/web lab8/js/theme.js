// 1. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Close the mobile menu after a link is tapped
var menu = document.getElementById("menu");
document.querySelectorAll("#menu .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      new bootstrap.Collapse(menu).hide();
    }
  });
});

// 3. Smooth scrolling
document.documentElement.style.scrollBehavior = "smooth";

// 4. Form validation and success alert
var form = document.getElementById("bookingForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  form.classList.add("was-validated");
  if (form.checkValidity()) {
    document.getElementById("success").classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  }
});