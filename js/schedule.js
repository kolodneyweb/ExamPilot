/*
  ExamPilot - exam schedule page (index.html)
  The user picks a degree and a semester, and the table shows the matching
  exams with the time left until each one.
*/

var degreeSelect = document.getElementById("degree-select");
var semesterSelect = document.getElementById("semester-select");

// Adds an option for every property of the object (key = value, text = name)
function fillOptions(select, object) {
  var html = select.innerHTML;
  for (var key in object) {
    html += "<option value=\"" + key + "\">" + object[key] + "</option>";
  }
  select.innerHTML = html;
}

// Turns "2027-01-24" into "24/01/2027"
function formatDate(dateText) {
  return dateText.slice(8, 10) + "/" + dateText.slice(5, 7) + "/" + dateText.slice(0, 4);
}

// Returns the Hebrew name of the week day of a date
function dayName(date) {
  switch (date.getDay()) {
    case 0: return "יום ראשון";
    case 1: return "יום שני";
    case 2: return "יום שלישי";
    case 3: return "יום רביעי";
    case 4: return "יום חמישי";
    case 5: return "יום שישי";
    default: return "שבת";
  }
}

// Returns an object with the text and the CSS class of the "time left" badge
function timeLeft(exam) {
  var msInHour = 1000 * 60 * 60;
  var msInDay = msInHour * 24;
  var examTime = new Date(exam.date + "T" + exam.time);
  var msLeft = examTime - new Date(); // subtracting dates gives milliseconds

  if (msLeft < 0) {
    return { text: "המבחן עבר", cssClass: "badge past", days: -1 };
  }

  var days = Math.floor(msLeft / msInDay);
  if (days === 0) {
    var hours = Math.floor(msLeft / msInHour);
    return { text: "היום! עוד " + hours + " שעות", cssClass: "badge today", days: 0 };
  }

  var text = "עוד " + days + " ימים";
  if (days === 1) {
    text = "מחר";
  }

  var cssClass = "badge";
  if (days <= 7) {
    cssClass = "badge soon"; // less than a week: highlight
  }
  return { text: text, cssClass: cssClass, days: days };
}

// Shows the exams of the selected degree and semester in the table
function showSchedule() {
  var degree = degreeSelect.value;
  var semester = semesterSelect.value;
  var body = document.getElementById("schedule-body");
  var title = document.getElementById("schedule-title");
  var nextExam = document.getElementById("next-exam");

  if (degree === "" || semester === "") {
    title.innerHTML = "המבחנים שלי";
    nextExam.innerHTML = "";
    body.innerHTML = "<tr><td colspan=\"6\" class=\"empty-state\">בחרו תואר וסמסטר כדי להציג את המבחנים.</td></tr>";
    return;
  }

  title.innerHTML = degrees[degree] + " · " + semesters[semester];

  var rows = "";
  var first = null; // the first exam that did not happen yet
  for (var exam of exams) {
    if (exam.degree === degree && exam.semester === semester) {
      var left = timeLeft(exam);
      if (first === null && left.days >= 0) {
        first = exam;
      }
      rows += "<tr>" +
        "<td>" + exam.courseName + "</td>" +
        "<td>" + exam.courseNumber + "</td>" +
        "<td>" + exam.lecturer + "</td>" +
        "<td>" + dayName(new Date(exam.date)) + ", " + formatDate(exam.date) + "</td>" +
        "<td>" + exam.time + "</td>" +
        "<td><span class=\"" + left.cssClass + "\">" + left.text + "</span></td>" +
        "</tr>";
    }
  }

  if (rows === "") {
    rows = "<tr><td colspan=\"6\" class=\"empty-state\">עדיין לא הוזנו מבחנים לתואר ולסמסטר האלה.</td></tr>";
  }
  body.innerHTML = rows;

  if (first === null) {
    nextExam.innerHTML = "כל המבחנים בסמסטר הזה כבר עברו.";
  } else {
    nextExam.innerHTML = "המבחן הקרוב: <strong>" + first.courseName + "</strong> (" +
      timeLeft(first).text + ")";
  }
}

fillOptions(degreeSelect, degrees);
fillOptions(semesterSelect, semesters);
degreeSelect.addEventListener("change", showSchedule);
semesterSelect.addEventListener("change", showSchedule);
