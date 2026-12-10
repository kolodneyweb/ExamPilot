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
  d: "סמסטר ד'",
  e: "סמסטר ה'",
  f: "סמסטר ו'"
};

// Who takes an exam. An exam can belong to one degree, be shared by the
// two degrees of the management division, or be taken by the whole track.
var audiences = {
  is: "ניהול מערכות מידע",
  politics: "פוליטיקה וממשל",
  cs: "מדעי המחשב",
  management: "משותף לחטיבת הניהול",   // information systems + politics
  all: "מבחן קורסי (כל המגמות)"        // the whole Kurs Tayas track
};

// The degrees that belong to the management division
var managementDegrees = ["is", "politics"];

// Constructor function for one exam in the schedule
function Exam(audience, semester, courseName, courseNumber, lecturer, date, time) {
  this.audience = audience;         // key from the audiences object
  this.semester = semester;         // key from the semesters object
  this.courseName = courseName;
  this.courseNumber = courseNumber;
  this.lecturer = lecturer;
  this.date = date;                 // "YYYY-MM-DD"
  this.time = time;                 // "HH:MM"
}

// Exam schedule, ordered by date
var exams = [
  new Exam("all", "d", "אנגלית אקדמית - מתקדמים", "154-1-0021", "גב' רות שפירא", "2027-01-21", "09:00"),
  new Exam("is", "d", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "2027-01-24", "09:00"),
  new Exam("politics", "d", "מבוא למדע המדינה", "151-1-1001", "פרופ' דנה אורן", "2027-01-25", "09:00"),
  new Exam("cs", "d", "מבוא למדעי המחשב", "201-1-1011", "ד\"ר אורי שמש", "2027-01-26", "09:00"),
  new Exam("management", "d", "מבוא לכלכלה", "142-1-1001", "ד\"ר יעל רוזן", "2027-01-28", "13:00"),
  new Exam("is", "d", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "2027-01-31", "09:00"),
  new Exam("politics", "d", "תולדות המחשבה המדינית", "151-1-1011", "ד\"ר עמית גל", "2027-02-01", "13:00"),
  new Exam("cs", "d", "חשבון אינפיניטסימלי 1", "201-1-1021", "פרופ' רחל אדלר", "2027-02-02", "09:00"),
  new Exam("all", "d", "מנהיגות ופיקוד", "154-1-0031", "סא\"ל (מיל') איתן ברק", "2027-02-04", "09:00"),
  new Exam("is", "d", "בניית מערכות מבוססות Web", "202-1-2041", "ד\"ר מיכל ברק", "2027-02-07", "13:00"),
  new Exam("cs", "d", "מתמטיקה בדידה", "201-1-1031", "ד\"ר גיל נחום", "2027-02-09", "13:00"),
  new Exam("management", "d", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "2027-02-11", "09:00"),
  new Exam("cs", "d", "אלגברה לינארית", "201-1-1041", "פרופ' רחל אדלר", "2027-02-16", "09:00"),

  new Exam("all", "e", "כתיבה אקדמית", "154-1-0041", "ד\"ר ליאת מור", "2027-06-24", "09:00"),
  new Exam("is", "e", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "2027-06-27", "09:00"),
  new Exam("politics", "e", "מערכת הממשל בישראל", "151-1-2001", "פרופ' דנה אורן", "2027-06-28", "09:00"),
  new Exam("cs", "e", "מבני נתונים", "201-1-2011", "ד\"ר אורי שמש", "2027-06-29", "09:00"),
  new Exam("management", "e", "יסודות הניהול", "142-1-2001", "ד\"ר יעל רוזן", "2027-07-01", "13:00"),
  new Exam("is", "e", "ניתוח ועיצוב מערכות", "202-1-2061", "ד\"ר רון שגיא", "2027-07-04", "13:00"),
  new Exam("politics", "e", "יחסים בינלאומיים", "151-1-2011", "ד\"ר עמית גל", "2027-07-06", "13:00"),
  new Exam("cs", "e", "תכנות מונחה עצמים", "201-1-2021", "ד\"ר גיל נחום", "2027-07-07", "13:00"),
  new Exam("management", "e", "סטטיסטיקה ב'", "202-1-1032", "פרופ' יוסי מזרחי", "2027-07-11", "09:00"),
  new Exam("cs", "e", "חשבון אינפיניטסימלי 2", "201-1-1022", "פרופ' רחל אדלר", "2027-07-14", "09:00"),

  new Exam("all", "f", "סדנת תקשורת בין-אישית", "154-1-0051", "ד\"ר ליאת מור", "2028-01-20", "09:00"),
  new Exam("is", "f", "אבטחת מידע", "202-1-3011", "ד\"ר רון שגיא", "2028-01-23", "09:00"),
  new Exam("politics", "f", "דעת קהל ותקשורת", "151-1-3001", "ד\"ר שירה פרץ", "2028-01-24", "13:00"),
  new Exam("cs", "f", "מערכות הפעלה", "201-1-3011", "ד\"ר אורי שמש", "2028-01-25", "09:00"),
  new Exam("management", "f", "מימון", "142-1-3001", "ד\"ר יעל רוזן", "2028-01-27", "13:00"),
  new Exam("is", "f", "ניהול פרויקטים", "202-1-3021", "ד\"ר מיכל ברק", "2028-01-30", "09:00"),
  new Exam("cs", "f", "אלגוריתמים", "201-1-3021", "ד\"ר גיל נחום", "2028-02-01", "09:00"),
  new Exam("politics", "f", "משפט חוקתי", "151-1-3011", "פרופ' דנה אורן", "2028-02-03", "09:00"),
  new Exam("management", "f", "שיווק", "142-1-3011", "ד\"ר יעל רוזן", "2028-02-08", "09:00")
];

// Returns true when a student of this degree takes this exam
function examIsForDegree(exam, degree) {
  if (exam.audience === "all" || exam.audience === degree) {
    return true;
  }
  return exam.audience === "management" && managementDegrees.includes(degree);
}

// Jewish and Israeli holidays shown in the exam calendar (dates as kept in Israel).
// For a holiday of several days, start is the first day and end is the last day.
// Dates checked against the Hebcal holiday calendar.
var holidays = [
  { name: "ט\"ו בשבט", start: "2027-01-23", end: "2027-01-23" },
  { name: "תענית אסתר", start: "2027-03-22", end: "2027-03-22" },
  { name: "פורים", start: "2027-03-23", end: "2027-03-23" },
  { name: "שושן פורים", start: "2027-03-24", end: "2027-03-24" },
  { name: "פסח", start: "2027-04-22", end: "2027-04-28" },
  { name: "יום השואה", start: "2027-05-04", end: "2027-05-04" },
  { name: "יום הזיכרון", start: "2027-05-11", end: "2027-05-11" },
  { name: "יום העצמאות", start: "2027-05-12", end: "2027-05-12" },
  { name: "ל\"ג בעומר", start: "2027-05-25", end: "2027-05-25" },
  { name: "יום ירושלים", start: "2027-06-04", end: "2027-06-04" },
  { name: "שבועות", start: "2027-06-11", end: "2027-06-11" },
  { name: "צום י\"ז בתמוז", start: "2027-07-22", end: "2027-07-22" },
  { name: "תשעה באב", start: "2027-08-12", end: "2027-08-12" },
  { name: "ראש השנה", start: "2027-10-02", end: "2027-10-03" },
  { name: "יום כיפור", start: "2027-10-11", end: "2027-10-11" },
  { name: "סוכות", start: "2027-10-16", end: "2027-10-22" },
  { name: "שמחת תורה", start: "2027-10-23", end: "2027-10-23" },
  { name: "חנוכה", start: "2027-12-25", end: "2028-01-01" },
  { name: "ט\"ו בשבט", start: "2028-02-12", end: "2028-02-12" }
];

// Constructor function for one study material
// (a past exam, a summary or a formula sheet)
function Material(type, courseName, courseNumber, lecturer, period, description) {
  this.type = type;                 // "exam", "summary" or "formula"
  this.courseName = courseName;
  this.courseNumber = courseNumber;
  this.lecturer = lecturer;
  this.period = period;             // exams: the exam session (מועד א'/ב'/ג')
                                    // summaries and formula sheets: the semester
  this.description = description;   // exams: the year; others: a short description
}

// Names of the material types
var materialTypes = {
  exam: "מבחן עבר",
  summary: "סיכום",
  formula: "דף נוסחאות"
};

// Exam sessions (used for past exams instead of semesters)
var examSessions = ["מועד א'", "מועד ב'", "מועד ג'"];

// Semesters (used for summaries and formula sheets)
var materialSemesters = ["סמסטר ד'", "סמסטר ה'", "סמסטר ו'"];

// Returns the list of periods that fits a material type
function periodsFor(type) {
  if (type === "exam") {
    return examSessions;
  }
  return materialSemesters;
}

// Shared library of past exams, summaries and formula sheets
var materials = [
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "מועד א'", "2026"),
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "מועד ב'", "2026"),
  new Material("exam", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "מועד ג'", "2025"),
  new Material("exam", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "מועד א'", "2025"),
  new Material("exam", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "מועד א'", "2025"),
  new Material("exam", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "מועד ב'", "2024"),
  new Material("exam", "מבוא לכלכלה", "142-1-1001", "ד\"ר יעל רוזן", "מועד א'", "2026"),
  new Material("exam", "מבוא למדע המדינה", "151-1-1001", "פרופ' דנה אורן", "מועד א'", "2026"),
  new Material("exam", "יחסים בינלאומיים", "151-1-2011", "ד\"ר עמית גל", "מועד ג'", "2024"),
  new Material("exam", "מבוא למדעי המחשב", "201-1-1011", "ד\"ר אורי שמש", "מועד א'", "2026"),
  new Material("exam", "מבני נתונים", "201-1-2011", "ד\"ר אורי שמש", "מועד ב'", "2025"),
  new Material("exam", "אלגברה לינארית", "201-1-1041", "פרופ' רחל אדלר", "מועד א'", "2025"),
  new Material("exam", "אנגלית אקדמית - מתקדמים", "154-1-0021", "גב' רות שפירא", "מועד ב'", "2026"),

  new Material("summary", "מבוא לתכנות", "202-1-1021", "ד\"ר אבי כהן", "סמסטר ד'", "סיכום הרצאות מלא"),
  new Material("summary", "מבוא למערכות מידע", "202-1-1011", "ד\"ר נועה לוי", "סמסטר ד'", "מושגי יסוד"),
  new Material("summary", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "סמסטר ד'", "סיכום תרגולים"),
  new Material("summary", "מסדי נתונים", "202-1-2051", "ד\"ר נועה לוי", "סמסטר ה'", "סיכום SQL"),
  new Material("summary", "תולדות המחשבה המדינית", "151-1-1011", "ד\"ר עמית גל", "סמסטר ד'", "סיכום קריאת חובה"),
  new Material("summary", "מערכת הממשל בישראל", "151-1-2001", "פרופ' דנה אורן", "סמסטר ו'", "סיכום לקראת מבחן"),
  new Material("summary", "מתמטיקה בדידה", "201-1-1031", "ד\"ר גיל נחום", "סמסטר ו'", "סיכום הרצאות"),

  new Material("formula", "סטטיסטיקה א'", "202-1-1031", "פרופ' יוסי מזרחי", "סמסטר ד'", "דף נוסחאות למבחן"),
  new Material("formula", "סטטיסטיקה ב'", "202-1-1032", "פרופ' יוסי מזרחי", "סמסטר ו'", "התפלגויות ומבחני השערות"),
  new Material("formula", "מבוא לכלכלה", "142-1-1001", "ד\"ר יעל רוזן", "סמסטר ד'", "נוסחאות היצע וביקוש"),
  new Material("formula", "חשבון אינפיניטסימלי 1", "201-1-1021", "פרופ' רחל אדלר", "סמסטר ד'", "נגזרות ואינטגרלים"),
  new Material("formula", "אלגברה לינארית", "201-1-1041", "פרופ' רחל אדלר", "סמסטר ו'", "משפטים ונוסחאות")
];
