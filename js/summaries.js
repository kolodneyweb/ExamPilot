/*
  ExamPilot - summaries page (summaries.html)
  Search and list of summaries + a short upload form.
  The shared search and validation code is in materials.js.
*/

// Connect the search fields and show all summaries
var searchSummaries = setupSearch("summary", "summary");

// Semester options of the upload form
fillSelect("sum-semester", materialSemesters);

// Upload a new summary
document.getElementById("sum-upload-btn").addEventListener("click", function () {
  var newSummary = readUploadForm("sum");

  if (newSummary === null) {
    showFormMessage("sum-message", false, "לא ניתן להעלות את הסיכום. יש לתקן את השדות המסומנים.");
    return;
  }

  // Add the summary to the shared list and search again, so it appears on the page
  materials.push(newSummary);
  resetUploadForm("sum", true);
  searchSummaries();
  showFormMessage("sum-message", true,
    "הסיכום \"" + newSummary.description + "\" בקורס " + newSummary.courseName + " נוסף למאגר. תודה על השיתוף!");
});
