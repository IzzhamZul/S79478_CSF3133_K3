// ---------- Progress bar: 25% for each filled field ----------
const fields = [
  document.getElementById("name"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity")
];
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const statusText = document.getElementById("status");

// Count filled fields and update bar, percentage text and message
function updateProgress() {
  let filled = 0;
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].value.trim() !== "") {   // a field counts only if it is not empty
      filled++;
    }
  }
  const percent = filled * 25;             // 4 fields x 25% = 100%
  bar.style.width = percent + "%";
  percentText.innerHTML = percent + "%";
  if (percent === 100) {
    statusText.innerHTML = "Ready to submit!";
  } else {
    statusText.innerHTML = "";
  }
}

// Update whenever the user types, picks an option or clears a field
for (let i = 0; i < fields.length; i++) {
  fields[i].addEventListener("input", updateProgress);
  fields[i].addEventListener("change", updateProgress);
}

// ---------- Form submit ----------
document.getElementById("signup").addEventListener("submit", function (e) {
  e.preventDefault();                      // stay on the page
  alert("Thank you for joining KampusFit!");
  this.reset();
  updateProgress();                        // bar goes back to 0%
});