/*
  ExamPilot - grade calculator (calculator.html), the main feature.

  Rule (from the spec, section 3.4):
    final grade = sum of (component grade × component weight) / 100 + bonus
  The weights of the components that take part must add up to 100%.
  A component that does not exist in the course can be left empty or removed.
*/

/* ---------- Data of the dynamic rows ---------- */

// Every row is an object: { name, grade, weight } (the text the user typed)
var components = [];

// The rows the calculator starts with (like in the wireframe)
function defaultComponents() {
  return [
    { name: "עבודה 1", grade: "", weight: "" },
    { name: "עבודה 2", grade: "", weight: "" }
  ];
}

// Copies what the user typed in the rows into the components array,
// so nothing is lost when the rows are drawn again.
function saveRows() {
  for (var i = 0; i < components.length; i++) {
    components[i].name = document.getElementById("comp-name-" + i).value;
    components[i].grade = document.getElementById("comp-grade-" + i).value;
    components[i].weight = document.getElementById("comp-weight-" + i).value;
  }
}

// Draws all the rows from the components array
function renderRows() {
  var container = document.getElementById("components");
  var html = "";

  for (var i = 0; i < components.length; i++) {
    html += "<div class=\"component-row\">" +
      "<div class=\"name-cell\">" +
      "<label for=\"comp-name-" + i + "\" class=\"note\">שם הרכיב</label>" +
      "<input type=\"text\" id=\"comp-name-" + i + "\">" +
      "<div class=\"error\" id=\"comp-name-" + i + "-error\"></div>" +
      "</div>" +
      "<div>" +
      "<label for=\"comp-grade-" + i + "\" class=\"note\">ציון</label>" +
      "<input type=\"number\" id=\"comp-grade-" + i + "\" min=\"0\" max=\"100\">" +
      "<div class=\"error\" id=\"comp-grade-" + i + "-error\"></div>" +
      "</div>" +
      "<div>" +
      "<label for=\"comp-weight-" + i + "\" class=\"note\">משקל (%)</label>" +
      "<input type=\"number\" id=\"comp-weight-" + i + "\" min=\"0\" max=\"100\">" +
      "<div class=\"error\" id=\"comp-weight-" + i + "-error\"></div>" +
      "</div>" +
      "<div class=\"remove-cell\">" +
      "<button type=\"button\" class=\"btn small remove\">הסר</button>" +
      "</div>" +
      "</div>";
  }
  container.innerHTML = html;

  // Put the saved values back into the new inputs
  for (var j = 0; j < components.length; j++) {
    document.getElementById("comp-name-" + j).value = components[j].name;
    document.getElementById("comp-grade-" + j).value = components[j].grade;
    document.getElementById("comp-weight-" + j).value = components[j].weight;
  }

  // A click listener for every "remove" button.
  // "let" gives every listener its own copy of the index.
  var removeButtons = document.querySelectorAll("#components .remove");
  for (let k = 0; k < removeButtons.length; k++) {
    removeButtons[k].addEventListener("click", function () {
      removeComponent(k);
    });
  }

  var emptyNote = document.getElementById("no-components");
  if (components.length === 0) {
    emptyNote.innerHTML = "אין רכיבים. לחצו על \"הוסף רכיב +\" כדי להוסיף עבודה או תרגיל.";
  } else {
    emptyNote.innerHTML = "";
  }

  updateWeightsSum();
}

function addComponent() {
  saveRows();
  components.push({ name: "עבודה " + (components.length + 1), grade: "", weight: "" });
  renderRows();
}

function removeComponent(index) {
  saveRows();
  var kept = [];
  for (var i = 0; i < components.length; i++) {
    if (i !== index) {
      kept.push(components[i]);
    }
  }
  components = kept;
  renderRows();
}

/* ---------- Small helpers ---------- */

// Rounds a number to 2 digits after the decimal point
function roundTwo(number) {
  return Math.round(number * 100) / 100;
}

function setError(fieldId, message) {
  document.getElementById(fieldId).classList.add("invalid");
  document.getElementById(fieldId + "-error").innerHTML = message;
}

function clearError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
  document.getElementById(fieldId + "-error").innerHTML = "";
}

function showMessage(isSuccess, text) {
  var box = document.getElementById("calc-message");
  box.classList.remove("success");
  box.classList.remove("fail");
  if (isSuccess) {
    box.classList.add("success");
  } else {
    box.classList.add("fail");
  }
  box.innerHTML = text;
}

function hideMessage() {
  var box = document.getElementById("calc-message");
  box.classList.remove("success");
  box.classList.remove("fail");
}

/* ---------- Reading and checking one component ---------- */

// Checks one grade + weight pair.
// Returns null when the component is invalid, "skip" when both fields are
// empty and the component is not required, or { grade, weight } as numbers.
function readPair(gradeId, weightId, required, label) {
  var gradeText = document.getElementById(gradeId).value;
  var weightText = document.getElementById(weightId).value;
  clearError(gradeId);
  clearError(weightId);

  // Both empty: the component does not exist in this course
  if (gradeText === "" && weightText === "" && !required) {
    return "skip";
  }

  var valid = true;
  var grade = Number(gradeText);
  var weight = Number(weightText);

  if (gradeText === "") {
    setError(gradeId, "יש להזין את הציון של " + label);
    valid = false;
  } else if (grade < 0 || grade > 100) {
    setError(gradeId, "יש להזין ציון בטווח 0–100");
    valid = false;
  }

  if (weightText === "") {
    setError(weightId, "יש להזין את המשקל של " + label);
    valid = false;
  } else if (weight < 0 || weight > 100) {
    setError(weightId, "יש להזין משקל בין 0 ל־100");
    valid = false;
  }

  if (!valid) {
    return null;
  }
  return { grade: grade, weight: weight };
}

/* ---------- Live sum of the weights ---------- */

// Adds up all the weights that were typed so far and shows the sum
function updateWeightsSum() {
  var sum = 0;
  var weightIds = ["quiz-weight", "exam-weight"];
  for (var i = 0; i < components.length; i++) {
    weightIds.push("comp-weight-" + i);
  }
  for (var id of weightIds) {
    var text = document.getElementById(id).value;
    if (text !== "") {
      sum += Number(text);
    }
  }
  sum = roundTwo(sum);

  var display = document.getElementById("weights-sum");
  display.innerHTML = "סכום משקלים: " + sum + "%";
  display.classList.remove("ok");
  display.classList.remove("bad");
  if (sum === 100) {
    display.classList.add("ok");
  } else if (sum > 0) {
    display.classList.add("bad");
  }
  return sum;
}

/* ---------- The calculation ---------- */

function calculate() {
  saveRows();
  var resultBox = document.getElementById("result-box");
  resultBox.classList.remove("show");

  var included = []; // components that take part: { name, grade, weight }
  var valid = true;

  // 1. Assignment rows
  for (var i = 0; i < components.length; i++) {
    var nameId = "comp-name-" + i;
    clearError(nameId);
    var label = components[i].name;
    if (label === "") {
      label = "הרכיב";
    }
    var pair = readPair("comp-grade-" + i, "comp-weight-" + i, false, label);
    if (pair === null) {
      valid = false;
    } else if (pair !== "skip") {
      if (components[i].name === "") {
        setError(nameId, "יש להזין שם רכיב");
        valid = false;
      }
      included.push({ name: components[i].name, grade: pair.grade, weight: pair.weight });
    }
  }

  // 2. Quiz (optional) and exam (required)
  var quiz = readPair("quiz-grade", "quiz-weight", false, "הבוחן");
  if (quiz === null) {
    valid = false;
  } else if (quiz !== "skip") {
    included.push({ name: "בוחן", grade: quiz.grade, weight: quiz.weight });
  }

  var exam = readPair("exam-grade", "exam-weight", true, "המבחן");
  if (exam === null) {
    valid = false;
  } else {
    included.push({ name: "מבחן", grade: exam.grade, weight: exam.weight });
  }

  // 3. Bonus: must be a number (0 when there is no bonus).
  // A number input returns "" when the text is not a number.
  var bonusText = document.getElementById("bonus").value;
  clearError("bonus");
  if (bonusText === "") {
    setError("bonus", "יש להזין בונוס מספרי; אם אין בונוס, יש להזין 0");
    valid = false;
  }
  var bonus = Number(bonusText);

  if (!valid) {
    showMessage(false, "לא ניתן לחשב ציון. יש לתקן את השדות המסומנים באדום.");
    return;
  }

  // 4. The weights must add up to 100%
  var weightsSum = 0;
  for (var item of included) {
    weightsSum += item.weight;
  }
  weightsSum = roundTwo(weightsSum);
  if (weightsSum !== 100) {
    showMessage(false, "סכום המשקלים הוא " + weightsSum + "% ולא 100%. יש לתקן את המשקלים.");
    return;
  }

  // 5. Weighted average + bonus
  var total = 0;
  var rows = "";
  for (var part of included) {
    var contribution = part.grade * part.weight / 100;
    total += contribution;
    rows += "<tr><td>" + part.name + "</td><td>" + part.grade + "</td><td>" +
      part.weight + "%</td><td>" + roundTwo(contribution) + "</td></tr>";
  }
  var finalGrade = roundTwo(total + bonus);

  // 6. Show the result
  document.getElementById("breakdown-body").innerHTML = rows;
  document.getElementById("breakdown-foot").innerHTML =
    "<tr><td colspan=\"3\">ממוצע משוקלל</td><td>" + roundTwo(total) + "</td></tr>" +
    "<tr><td colspan=\"3\">בונוס</td><td>" + bonus + "</td></tr>" +
    "<tr><td colspan=\"3\">ציון סופי</td><td>" + finalGrade + "</td></tr>";

  var courseName = document.getElementById("course-name").value;
  var title = "הציון הסופי";
  if (courseName !== "") {
    title = "הציון הסופי ב" + courseName;
  }
  document.getElementById("result-course").innerHTML = title;
  document.getElementById("final-grade").innerHTML = finalGrade;

  showMessage(true, "החישוב בוצע בהצלחה. אפשר לשנות נתונים ולחשב שוב.");
  resultBox.classList.add("show");
}

/* ---------- Reset ---------- */

function resetCalculator() {
  components = defaultComponents();
  renderRows();
  var fixedIds = ["quiz-grade", "quiz-weight", "exam-grade", "exam-weight", "bonus"];
  for (var id of fixedIds) {
    document.getElementById(id).value = "";
    clearError(id);
  }
  document.getElementById("bonus").value = "0";
  document.getElementById("course-name").value = "";
  document.getElementById("result-box").classList.remove("show");
  hideMessage();
  updateWeightsSum();
}

/* ---------- Event listeners ---------- */

document.getElementById("add-component-btn").addEventListener("click", addComponent);
document.getElementById("calc-btn").addEventListener("click", calculate);
document.getElementById("reset-btn").addEventListener("click", resetCalculator);

// Any change inside the form updates the weights sum
document.getElementById("calc-form").addEventListener("change", updateWeightsSum);

// Pressing Enter inside the form also calculates
document.getElementById("calc-form").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate();
  }
});

// Start with the default rows
components = defaultComponents();
renderRows();
