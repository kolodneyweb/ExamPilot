/*
  ExamPilot - shared code for study materials.
  Used by: past-exams.html, summaries.html, upload.html
  Needs data.js to be loaded first (the materials array).
*/

/* ---------- Filling select boxes ---------- */

// Fills a select box: a first option (value "") and then every value in the list
function fillSelect(selectId, firstText, values) {
  var html = "<option value=\"\">" + firstText + "</option>";
  for (var value of values) {
    html += "<option value=\"" + value + "\">" + value + "</option>";
  }
  document.getElementById(selectId).innerHTML = html;
}

// Returns a list of the lecturers of one material type, without repeats
function getLecturers(type) {
  var lecturers = [];
  for (var item of materials) {
    if (item.type === type && !lecturers.includes(item.lecturer)) {
      lecturers.push(item.lecturer);
    }
  }
  return lecturers;
}

// The name of the period field: exam session for exams, semester for the rest
function periodName(type) {
  if (type === "exam") {
    return "מועד";
  }
  return "סמסטר";
}

/* ---------- Search and filter ---------- */

// Returns only the materials of the given type that match all search fields.
// An empty search field means "do not filter by this field".
function filterMaterials(type, courseText, lecturer, period) {
  var found = [];
  for (var item of materials) {
    var typeOk = item.type === type;
    var courseOk = courseText === "" ||
      item.courseNumber.includes(courseText) ||
      item.courseName.includes(courseText);
    var lecturerOk = lecturer === "" || item.lecturer === lecturer;
    var periodOk = period === "" || item.period === period;

    if (typeOk && courseOk && lecturerOk && periodOk) {
      found.push(item);
    }
  }
  return found;
}

/* ---------- Showing results ---------- */

// Builds the HTML of one result card
function materialCardHtml(item) {
  var tagClass = "tag " + item.type;
  var cardClass = "result-card";
  if (item.isNew) {
    cardClass = "result-card new-item";
  }

  // The course number is optional when uploading, so show it only if it exists
  var courseNumberLine = "";
  if (item.courseNumber !== "") {
    courseNumberLine = "<p>מספר קורס: " + item.courseNumber + "</p>";
  }

  // Exams show "מועד א' · 2026", the rest show "semester · description"
  var periodLine = item.period + " · " + item.description;

  return "<article class=\"" + cardClass + "\">" +
    "<span class=\"" + tagClass + "\">" + materialTypes[item.type] + "</span>" +
    "<h3>" + item.courseName + "</h3>" +
    courseNumberLine +
    "<p>מרצה: " + item.lecturer + "</p>" +
    "<p>" + periodLine + "</p>" +
    "<div class=\"actions\">" +
    "<button type=\"button\" class=\"btn small view-btn\">צפייה</button>" +
    "<button type=\"button\" class=\"btn small secondary download-btn\">הורדה</button>" +
    "</div>" +
    "</article>";
}

// Shows the list of materials inside the results container
function showMaterials(list, resultsId, countId) {
  var results = document.getElementById(resultsId);
  var count = document.getElementById(countId);

  if (list.length === 0) {
    results.innerHTML = "";
    count.innerHTML = "<p class=\"empty-state\">לא נמצאו תוצאות. נסו לשנות את החיפוש.</p>";
    return;
  }

  if (list.length === 1) {
    count.innerHTML = "נמצאה תוצאה אחת";
  } else {
    count.innerHTML = "נמצאו " + list.length + " תוצאות";
  }
  var html = "";
  for (var item of list) {
    html += materialCardHtml(item);
  }
  results.innerHTML = html;

  // The files are not stored yet (no server in Part B), so the buttons
  // only show a message. In Part C they will open / download the file.
  var viewButtons = document.querySelectorAll("#" + resultsId + " .view-btn");
  var downloadButtons = document.querySelectorAll("#" + resultsId + " .download-btn");
  for (var i = 0; i < viewButtons.length; i++) {
    viewButtons[i].addEventListener("click", function () {
      alert("תצוגת הקובץ תהיה זמינה לאחר חיבור השרת (חלק ג').");
    });
    downloadButtons[i].addEventListener("click", function () {
      alert("הורדת הקובץ תהיה זמינה לאחר חיבור השרת (חלק ג').");
    });
  }
}

// Fills the lecturer and period select boxes of a search form for one type
function fillSearchFilters(prefix, type) {
  fillSelect(prefix + "-lecturer", "כל המרצים", getLecturers(type));
  if (type === "exam") {
    fillSelect(prefix + "-period", "כל המועדים", examSessions);
  } else {
    fillSelect(prefix + "-period", "כל הסמסטרים", materialSemesters);
  }
  document.getElementById(prefix + "-period-label").innerHTML = periodName(type);
}

// Connects a search form (course text, lecturer, period) to a results list.
// prefix is the start of the element ids, for example "exam".
// getType is a function that returns the material type to show right now.
// Returns the search function, so the page can search again later.
function setupSearch(prefix, getType) {
  var courseInput = document.getElementById(prefix + "-course");
  var lecturerSelect = document.getElementById(prefix + "-lecturer");
  var periodSelect = document.getElementById(prefix + "-period");

  fillSearchFilters(prefix, getType());

  function runSearch() {
    var list = filterMaterials(getType(), courseInput.value,
      lecturerSelect.value, periodSelect.value);
    showMaterials(list, prefix + "-results", prefix + "-count");
  }

  document.getElementById(prefix + "-search-btn").addEventListener("click", runSearch);
  lecturerSelect.addEventListener("change", runSearch);
  periodSelect.addEventListener("change", runSearch);

  // Pressing Enter in the course field also searches
  courseInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      runSearch();
    }
  });

  document.getElementById(prefix + "-clear-btn").addEventListener("click", function () {
    courseInput.value = "";
    lecturerSelect.value = "";
    periodSelect.value = "";
    runSearch();
  });

  runSearch(); // show everything when the page opens
  return runSearch;
}

/* ---------- Upload form validation ---------- */

var allowedExtensions = [".pdf", ".doc", ".docx", ".PDF", ".DOC", ".DOCX"];

// Shows an error next to a field and marks the field in red
function setFieldError(fieldId, message) {
  document.getElementById(fieldId).classList.add("invalid");
  document.getElementById(fieldId + "-error").innerHTML = message;
}

// Removes the error from a field
function clearFieldError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
  document.getElementById(fieldId + "-error").innerHTML = "";
}

// A course number may contain only digits and "-", for example 202-1-1021
function isValidCourseNumber(text) {
  if (text.length < 3) {
    return false;
  }
  var digits = "0123456789-";
  for (var char of text) {
    if (!digits.includes(char)) {
      return false;
    }
  }
  return true;
}

// A year must have 4 digits and be between 2000 and 2030
function isValidYear(text) {
  if (text.length !== 4) {
    return false;
  }
  for (var char of text) {
    if (!"0123456789".includes(char)) {
      return false;
    }
  }
  return Number(text) >= 2000 && Number(text) <= 2030;
}

// Updates the period and description fields of an upload form to fit the
// chosen material type: exams get an exam session and a year,
// summaries and formula sheets get a semester and a description.
function updateUploadFields(prefix) {
  var type = document.getElementById(prefix + "-type").value;
  if (type === "") {
    fillSelect(prefix + "-period", "קודם בחרו סוג חומר", []);
    document.getElementById(prefix + "-period-label").innerHTML = "סמסטר / מועד";
  } else {
    fillSelect(prefix + "-period", "בחירת " + periodName(type), periodsFor(type));
    document.getElementById(prefix + "-period-label").innerHTML = periodName(type);
  }

  var description = document.getElementById(prefix + "-description");
  if (type === "exam") {
    document.getElementById(prefix + "-description-label").innerHTML = "שנת המבחן";
    description.placeholder = "למשל 2026";
  } else {
    document.getElementById(prefix + "-description-label").innerHTML = "תיאור";
    description.placeholder = "למשל סיכום הרצאות";
  }
}

// Returns the extension of a file name, for example ".pdf"
// (everything from the last "." to the end of the name)
function getExtension(fileName) {
  var dot = -1;
  for (var i = 0; i < fileName.length; i++) {
    if (fileName[i] === ".") {
      dot = i;
    }
  }
  if (dot === -1) {
    return "";
  }
  return fileName.slice(dot, fileName.length);
}

// Checks every field of the upload form.
// Returns a new Material when everything is valid, or null when not.
// prefix is the start of the element ids, for example "upload".
function readUploadForm(prefix) {
  var fields = ["course-name", "course-number", "lecturer", "period", "type", "description", "file"];
  var values = {};
  var valid = true;

  for (var name of fields) {
    var id = prefix + "-" + name;
    values[name] = document.getElementById(id).value;
    clearFieldError(id);
  }

  if (values["course-name"].length < 2) {
    setFieldError(prefix + "-course-name", "יש להזין שם קורס");
    valid = false;
  }

  // The course number is optional, but if it was typed it must be valid
  if (values["course-number"] !== "" && !isValidCourseNumber(values["course-number"])) {
    setFieldError(prefix + "-course-number", "מספר קורס יכול להכיל ספרות ומקפים בלבד, למשל 202-1-1021");
    valid = false;
  }

  if (values["lecturer"].length < 2) {
    setFieldError(prefix + "-lecturer", "יש להזין שם מרצה");
    valid = false;
  }

  if (values["period"] === "") {
    setFieldError(prefix + "-period", "יש לבחור " + periodName(values["type"]));
    valid = false;
  }

  if (values["type"] === "") {
    setFieldError(prefix + "-type", "יש לבחור סוג חומר");
    valid = false;
  }

  if (values["type"] === "exam") {
    // for an exam the description field holds the year of the exam
    if (!isValidYear(values["description"])) {
      setFieldError(prefix + "-description", "יש להזין שנה בת 4 ספרות, למשל 2026");
      valid = false;
    }
  } else if (values["description"] === "") {
    setFieldError(prefix + "-description", "יש להזין תיאור קצר, למשל סיכום הרצאות");
    valid = false;
  }

  if (values["file"] === "") {
    setFieldError(prefix + "-file", "יש לבחור קובץ להעלאה");
    valid = false;
  } else if (!allowedExtensions.includes(getExtension(values["file"]))) {
    setFieldError(prefix + "-file", "ניתן להעלות קובצי PDF או Word בלבד");
    valid = false;
  }

  if (!valid) {
    return null;
  }

  var item = new Material(values["type"], values["course-name"], values["course-number"],
    values["lecturer"], values["period"], values["description"]);
  item.isNew = true; // so the new card is highlighted
  return item;
}

// Shows a success or error message under the form
function showFormMessage(messageId, isSuccess, text) {
  var box = document.getElementById(messageId);
  box.classList.remove("success");
  box.classList.remove("fail");
  if (isSuccess) {
    box.classList.add("success");
  } else {
    box.classList.add("fail");
  }
  box.innerHTML = text;
}

// Empties all the fields of the upload form after a successful upload
function resetUploadForm(prefix, keepType) {
  var fields = ["course-name", "course-number", "lecturer", "period", "description", "file"];
  for (var name of fields) {
    document.getElementById(prefix + "-" + name).value = "";
  }
  if (!keepType) {
    document.getElementById(prefix + "-type").value = "";
  }
}
