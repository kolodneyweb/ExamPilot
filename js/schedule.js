/*
  ExamPilot - exam schedule page (index.html)
  The user picks a degree and a semester. The page shows:
  1. a calendar (one month at a time) with the exams inside their days
  2. under it, a list of the exams with the time left until each one.
  A student sees the exams of the degree, the exams shared by the
  management division (if the degree is in it) and the track-wide exams.
*/

var degreeSelect = document.getElementById("degree-select");
var semesterSelect = document.getElementById("semester-select");

var monthNames = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
  "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
var dayLetters = ["א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ש'"];

// The exams of the current choice and the month the calendar shows.
// A month is kept as one number: year * 12 + month (month 0-11),
// so moving to the next month is just + 1.
var shownExams = [];
var shownMonth = 0;
var firstMonth = 0;
var lastMonth = 0;

/* ---------- Small helpers ---------- */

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

// Turns "2027-01-24" into a month number (year * 12 + month 0-11)
function monthOf(dateText) {
  return Number(dateText.slice(0, 4)) * 12 + Number(dateText.slice(5, 7)) - 1;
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

// Leap year rule: divides by 4, but not by 100, unless it also divides by 400
function isLeap(year) {
  if (year % 400 === 0) {
    return true;
  }
  if (year % 100 === 0) {
    return false;
  }
  return year % 4 === 0;
}

function daysInMonth(year, month) {
  var days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 1 && isLeap(year)) {
    return 29;
  }
  return days[month];
}

// Adds a leading zero: 3 -> "03"
function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return "" + number;
}

// CSS class of an exam chip: own degree, management division, or whole track
function chipClass(exam) {
  if (exam.audience === "all") {
    return "chip all";
  }
  if (exam.audience === "management") {
    return "chip management";
  }
  return "chip degree";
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

/* ---------- Calendar ---------- */

// Returns the HTML of the holidays on one day ("" when there are none).
// Dates are "YYYY-MM-DD" text, so comparing them with <= works like comparing dates.
function holidaysOn(dateText) {
  var html = "";
  for (var holiday of holidays) {
    if (holiday.start <= dateText && dateText <= holiday.end) {
      html += "<div class=\"holiday-name\">" + holiday.name + "</div>";
    }
  }
  return html;
}

function showCalendar() {
  var calendar = document.getElementById("calendar");
  var title = document.getElementById("month-title");
  var prevButton = document.getElementById("prev-month");
  var nextButton = document.getElementById("next-month");

  if (shownExams.length === 0) {
    title.innerHTML = "לוח שנה";
    calendar.innerHTML = "<p class=\"empty-state calendar-empty\">בחרו תואר וסמסטר כדי לראות את המבחנים בלוח השנה.</p>";
    prevButton.disabled = true;
    nextButton.disabled = true;
    return;
  }

  var year = Math.floor(shownMonth / 12);
  var month = shownMonth % 12;
  var monthText = year + "-" + twoDigits(month + 1);
  title.innerHTML = monthNames[month] + " " + year;
  prevButton.disabled = shownMonth <= firstMonth;
  nextButton.disabled = shownMonth >= lastMonth;

  // Week day names
  var html = "";
  for (var letter of dayLetters) {
    html += "<div class=\"day-name\">" + letter + "</div>";
  }

  // Empty cells before the 1st of the month (the week starts on Sunday)
  var firstDay = new Date(monthText + "-01T00:00").getDay();
  for (var i = 0; i < firstDay; i++) {
    html += "<div class=\"day empty\"></div>";
  }

  // One cell for every day, with the exams of that day inside
  for (var day = 1; day <= daysInMonth(year, month); day++) {
    var dateText = monthText + "-" + twoDigits(day);
    var chips = "";
    for (var exam of shownExams) {
      if (exam.date === dateText) {
        chips += "<div class=\"" + chipClass(exam) + "\" title=\"" +
          exam.courseName + " · " + exam.time + " · " + audiences[exam.audience] + "\">" +
          "<span class=\"chip-time\">" + exam.time + "</span> " + exam.courseName + "</div>";
      }
    }
    var holidayHtml = holidaysOn(dateText);
    var cellClass = "day";
    if (holidayHtml !== "") {
      cellClass += " holiday";
    }
    if (chips !== "") {
      cellClass += " has-exam";
    }
    if (holidayHtml !== "" || chips !== "") {
      // a day with an event grows when the mouse is over it (or on a tap on phones)
      cellClass += " event";
      // days at the sides of the week grow towards the middle of the calendar
      var column = (firstDay + day - 1) % 7;
      if (column === 0) {
        cellClass += " first-col";
      } else if (column === 6) {
        cellClass += " last-col";
      }
    }
    html += "<div class=\"" + cellClass + "\"><span class=\"day-number\">" + day + "</span>" +
      holidayHtml + chips + "</div>";
  }

  calendar.innerHTML = html;

  // Phones have no mouse: a tap opens a day with an event, and a second tap
  // (or a tap on another day) closes it. Only one day is open at a time.
  openDay = null;
  var eventDays = document.querySelectorAll("#calendar .day.event");
  for (var i2 = 0; i2 < eventDays.length; i2++) {
    eventDays[i2].addEventListener("click", function () {
      if (openDay !== null) {
        openDay.classList.remove("open");
      }
      if (openDay === this) {
        openDay = null;
      } else {
        this.classList.add("open");
        openDay = this;
      }
    });
  }
}

// The calendar day that is open after a tap (null when none is open)
var openDay = null;

/* ---------- List under the calendar ---------- */

function showList(degree, semester) {
  var body = document.getElementById("schedule-body");
  var title = document.getElementById("schedule-title");
  var nextExam = document.getElementById("next-exam");

  if (degree === "" || semester === "") {
    title.innerHTML = "רשימת המבחנים";
    nextExam.innerHTML = "";
    body.innerHTML = "<tr><td colspan=\"7\" class=\"empty-state\">בחרו תואר וסמסטר כדי להציג את המבחנים.</td></tr>";
    return;
  }

  title.innerHTML = "רשימת המבחנים · " + degrees[degree] + " · " + semesters[semester];

  if (shownExams.length === 0) {
    nextExam.innerHTML = "";
    body.innerHTML = "<tr><td colspan=\"7\" class=\"empty-state\">עדיין לא הוזנו מבחנים לתואר ולסמסטר האלה.</td></tr>";
    return;
  }

  var rows = "";
  var first = null; // the first exam that did not happen yet
  for (var exam of shownExams) {
    var left = timeLeft(exam);
    if (first === null && left.days >= 0) {
      first = exam;
    }
    rows += "<tr>" +
      "<td>" + exam.courseName + "</td>" +
      "<td class=\"nowrap\">" + exam.courseNumber + "</td>" +
      "<td>" + exam.lecturer + "</td>" +
      "<td><span class=\"" + chipClass(exam) + "\">" + audiences[exam.audience] + "</span></td>" +
      "<td>" + dayName(new Date(exam.date + "T00:00")) + ", " + formatDate(exam.date) + "</td>" +
      "<td class=\"nowrap\">" + exam.time + "</td>" +
      "<td><span class=\"" + left.cssClass + "\">" + left.text + "</span></td>" +
      "</tr>";
  }
  body.innerHTML = rows;

  if (first === null) {
    nextExam.innerHTML = "כל המבחנים בסמסטר הזה כבר עברו.";
  } else {
    nextExam.innerHTML = "המבחן הקרוב: <strong>" + first.courseName + "</strong> (" +
      timeLeft(first).text + ")";
  }
}

/* ---------- Choosing a degree and a semester ---------- */

function showSchedule() {
  var degree = degreeSelect.value;
  var semester = semesterSelect.value;

  // Collect the exams this student takes
  shownExams = [];
  if (degree !== "" && semester !== "") {
    for (var exam of exams) {
      if (exam.semester === semester && examIsForDegree(exam, degree)) {
        shownExams.push(exam);
      }
    }
  }

  // The calendar can move between the first and the last month that has an
  // exam or a holiday, and opens on the month of the next exam
  if (shownExams.length > 0) {
    firstMonth = monthOf(shownExams[0].date);
    lastMonth = monthOf(shownExams[shownExams.length - 1].date);
    if (monthOf(holidays[0].start) < firstMonth) {
      firstMonth = monthOf(holidays[0].start);
    }
    if (monthOf(holidays[holidays.length - 1].end) > lastMonth) {
      lastMonth = monthOf(holidays[holidays.length - 1].end);
    }
    shownMonth = firstMonth;
    for (var item of shownExams) {
      if (timeLeft(item).days >= 0) {
        shownMonth = monthOf(item.date);
        break;
      }
    }
  }

  showCalendar();
  showList(degree, semester);
}

fillOptions(degreeSelect, degrees);
fillOptions(semesterSelect, semesters);
degreeSelect.addEventListener("change", showSchedule);
semesterSelect.addEventListener("change", showSchedule);

document.getElementById("prev-month").addEventListener("click", function () {
  shownMonth = shownMonth - 1;
  showCalendar();
});
document.getElementById("next-month").addEventListener("click", function () {
  shownMonth = shownMonth + 1;
  showCalendar();
});

showSchedule(); // empty calendar until a choice is made
