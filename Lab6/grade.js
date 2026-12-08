// Errors found (line numbers refer to the ORIGINAL given code):
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" does not use the return value, so the form
//         still submits and the page reloads. Fixed: onsubmit="return checkMark()".
// Error 2 (grade.html, Line 17): onclick="showtable()" - function name is case-sensitive; the
//         function is showTable(). Fixed: showTable().
// Error 3 (grade.html, Line 19): script src="grades.js" - the file is named grade.js. Fixed: grade.js.
// Error 4 (grade.js, Line 5): if (name = "") uses assignment (=), so an empty name is accepted.
//         Fixed: if (name === "").
// Error 5 (grade.js, Line 9): isNan() does not exist (JavaScript is case-sensitive). Fixed: isNaN().
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 can never be true, so 150 is accepted.
//         Fixed: mark < 0 || mark > 100.
// Error 7 (grade.js, Line 28): getElementByID is wrong. Fixed: getElementById.
// Error 8 (grade.js, Line 30): style.colour is not a valid property. Fixed: style.color.
// Error 9 (grade.js, Line 31): return true lets the form submit and reload, so the result
//         disappears immediately. Fixed: return false.
// Error 10 (grade.js, Line 38): loop starts at i = 1, so the first row (A) is missing.
//         Fixed: let i = 0.
// Error 11 (grade.js, Line 42): innerHtml is wrong. Fixed: innerHTML.

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let mark = document.forms["gradeForm"]["mark"].value;

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }
  // Part 2: empty mark check (isNaN("") is false, so it must be tested first)
  if (mark.trim() === "") {
    alert("Mark field cannot be empty.");
    return false;
  }
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }
  mark = parseInt(mark);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }
  let grade;
  let colour; // Part 2: colour depends on the grade
  if (mark >= 80) {
    grade = "A";
    colour = "green";
  } else if (mark >= 65) {
    grade = "B";
    colour = "green";
  } else if (mark >= 50) {
    grade = "C";
    colour = "orange";
  } else {
    grade = "F";
    colour = "red";
  }
  let resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = colour;

  // Part 2: show the date and time the grade was checked
  document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();
  return false; // stay on the page so the result is not erased
}

// Part 2: put a random whole number from 0 to 100 into the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  // Header row added so the table can have a header background
  let tableHTML = "<table><tr><th>Grade</th><th>Marks</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}