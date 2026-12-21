// ---------- Slideshow (Errors 3, 4, 5 fixed) ----------
let slideIndex = 0;
function showSlides() {
  let slides = document.getElementsByClassName("slide");   // correct class name
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";                      // hide all slides
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }      // loop back to first
  slides[slideIndex - 1].style.display = "block";          // show current slide
  setTimeout(showSlides, 3000);                            // change every 3 seconds
}
showSlides();

// ---------- Progress bar (Errors 6, 7, 8 fixed + Part 2 extensions) ----------
let progress = 0;
const joinBtn = document.getElementById("join");           // correct id
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Update bar width, percentage text, message and button state
function updateProgress() {
  bar.style.width = progress + "%";                        // unit added
  percentText.innerHTML = progress + "%";                  // show percentage as text
  if (progress >= 100) {
    message.innerHTML = "Registration full!";              // full message
    joinBtn.disabled = true;                               // disable Join button
  } else {
    message.innerHTML = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {                                    // stops at 100
    progress += 10;
    updateProgress();
  }
});

// Reset button: back to 0% and re-enable Join
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

// ---------- FAQ collapsible (Errors 9, 10 fixed + 2 more questions) ----------
// querySelectorAll finds every button, so each one works independently
const buttons = document.querySelectorAll(".collapsible");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;                  // the answer right after this button
    if (panel.style.display === "block") {                 // === compares
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});