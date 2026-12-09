/*
  ExamPilot - demo data (Part B, client side only)

  In the spec, the site admin enters and updates the exam dates.
  Until the server and database are built in Part C, the data lives here
  as JavaScript arrays of objects. All courses, lecturers and dates below
  are made-up demo values.
*/

// Degree names, used by the exam schedule select box
var degrees = {
  is: "ניהול מערכות מידע",
  politics: "פוליטיקה וממשל",
  cs: "מדעי המחשב"
};

// Semester names, used by the exam schedule select box
var semesters = {
  a: "סמסטר א' תשפ\"ז",
  b: "סמסטר ב' תשפ\"ז"
};

// Constructor function for one exam in the schedule
function Exam(degree, semester, courseName, courseNumber, lecturer, date, time) {
  this.degree = degree;             // key from the degrees object
  this.semester = semester;         // key from the semesters object
  this.courseName = courseName;
  this.courseNumber = courseNumber;
  this.lecturer = lecturer;
  this.date = date;                 // "YYYY-MM-DD"
  this.time = time;                 // "HH:MM"
}

// Exam schedule (ordered by date inside each degree and semester)
var exams = [
  new Exam("is", "a", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "2027-01-24", "09:00"),
  new Exam("is", "a", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "2027-01-31", "09:00"),
  new Exam("is", "a", "בניית מערכות מבוססות Web", "202-1-2041", "ד\"ר מיכל ברק", "2027-02-07", "13:00"),
  new Exam("is", "a", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "2027-02-14", "09:00"),
  new Exam("is", "b", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "2027-06-27", "09:00"),
  new Exam("is", "b", "ניתוח ועיצוב מערכות", "202-1-2061", "ד\"ר רון שגיא", "2027-07-04", "13:00"),
  new Exam("is", "b", "סטטיסטיקה ב'", "202-1-1032", "פרופ' יוסי מזרחי", "2027-07-11", "09:00"),

  new Exam("politics", "a", "מבוא למדע המדינה", "151-1-1001", "פרופ' דנה אורן", "2027-01-25", "09:00"),
  new Exam("politics", "a", "תולדות המחשבה המדינית", "151-1-1011", "ד\"ר עמית גל", "2027-02-01", "13:00"),
  new Exam("politics", "a", "שיטות מחקר", "151-1-1021", "ד\"ר שירה פרץ", "2027-02-10", "09:00"),
  new Exam("politics", "b", "מערכת הממשל בישראל", "151-1-2001", "פרופ' דנה אורן", "2027-06-28", "09:00"),
  new Exam("politics", "b", "יחסים בינלאומיים", "151-1-2011", "ד\"ר עמית גל", "2027-07-06", "13:00"),
  new Exam("politics", "b", "מדיניות ציבורית", "151-1-2021", "ד\"ר שירה פרץ", "2027-07-13", "09:00"),

  new Exam("cs", "a", "מבוא למדעי המחשב", "201-1-1011", "ד\"ר אורי שמש", "2027-01-26", "09:00"),
  new Exam("cs", "a", "חשבון אינפיניטסימלי 1", "201-1-1021", "פרופ' רחל אדלר", "2027-02-02", "09:00"),
  new Exam("cs", "a", "מתמטיקה בדידה", "201-1-1031", "ד\"ר גיל נחום", "2027-02-09", "13:00"),
  new Exam("cs", "a", "אלגברה לינארית", "201-1-1041", "פרופ' רחל אדלר", "2027-02-16", "09:00"),
  new Exam("cs", "b", "מבני נתונים", "201-1-2011", "ד\"ר אורי שמש", "2027-06-29", "09:00"),
  new Exam("cs", "b", "תכנות מונחה עצמים", "201-1-2021", "ד\"ר גיל נחום", "2027-07-07", "13:00"),
  new Exam("cs", "b", "חשבון אינפיניטסימלי 2", "201-1-1022", "פרופ' רחל אדלר", "2027-07-14", "09:00")
];

// Constructor function for one study material (a past exam or a summary)
function Material(type, courseName, courseNumber, lecturer, semester, description) {
  this.type = type;                 // "exam" or "summary"
  this.courseName = courseName;
  this.courseNumber = courseNumber;
  this.lecturer = lecturer;
  this.semester = semester;         // for example "סמסטר א' 2026"
  this.description = description;   // for example "מועד א'" or "סיכום הרצאות"
}

// Semesters that materials can belong to (search filter and upload form)
var materialSemesters = [
  "סמסטר א' 2026",
  "סמסטר ב' 2025",
  "סמסטר א' 2025",
  "סמסטר ב' 2024",
  "סמסטר א' 2024"
];

// Shared library of past exams and summaries
var materials = [
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "סמסטר א' 2026", "מועד א'"),
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "סמסטר א' 2026", "מועד ב'"),
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "סמסטר א' 2025", "מועד א'"),
  new Material("exam", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "סמסטר א' 2025", "מועד א'"),
  new Material("exam", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "סמסטר ב' 2025", "מועד א'"),
  new Material("exam", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "סמסטר א' 2024", "מועד ב'"),
  new Material("exam", "מבוא למדע המדינה", "151-1-1001", "פרופ' דנה אורן", "סמסטר א' 2026", "מועד א'"),
  new Material("exam", "יחסים בינלאומיים", "151-1-2011", "ד\"ר עמית גל", "סמסטר ב' 2024", "מועד א'"),
  new Material("exam", "מבוא למדעי המחשב", "201-1-1011", "ד\"ר אורי שמש", "סמסטר א' 2026", "מועד א'"),
  new Material("exam", "מבני נתונים", "201-1-2011", "ד\"ר אורי שמש", "סמסטר ב' 2025", "מועד ב'"),
  new Material("exam", "אלגברה לינארית", "201-1-1041", "פרופ' רחל אדלר", "סמסטר א' 2025", "מועד א'"),

  new Material("summary", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "סמסטר א' 2026", "סיכום הרצאות מלא"),
  new Material("summary", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "סמסטר א' 2026", "דף נוסחאות ומושגים"),
  new Material("summary", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "סמסטר א' 2025", "סיכום תרגולים"),
  new Material("summary", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "סמסטר ב' 2025", "סיכום SQL"),
  new Material("summary", "תולדות המחשבה המדינית", "151-1-1011", "ד\"ר עמית גל", "סמסטר א' 2026", "סיכום קריאת חובה"),
  new Material("summary", "מערכת הממשל בישראל", "151-1-2001", "פרופ' דנה אורן", "סמסטר ב' 2024", "סיכום לקראת מבחן"),
  new Material("summary", "מתמטיקה בדידה", "201-1-1031", "ד\"ר גיל נחום", "סמסטר א' 2026", "סיכום הרצאות"),
  new Material("summary", "חשבון אינפיניטסימלי 1", "201-1-1021", "פרופ' רחל אדלר", "סמסטר א' 2025", "משפטים והוכחות")
];
