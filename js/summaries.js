/*
  ExamPilot - summaries and formula sheets page (summaries.html)
  Two tabs share one search form. The upload form adds a summary or a
  formula sheet. The shared search and validation code is in materials.js.
*/

// The material type of the open tab: "summary" or "formula"
var currentType = "summary";

// Connect the search fields and show all summaries
var searchMaterials = setupSearch("summary", function () {
  return currentType;
});

// Opens a tab: marks its button, refills the filters and searches again
function openTab(type) {
  currentType = type;
  document.getElementById("tab-summary").classList.remove("active");
  document.getElementById("tab-formula").classList.remove("active");
  document.getElementById("tab-" + type).classList.add("active");

  document.getElementById("summary-course").value = "";
  fillSearchFilters("summary", type);
  searchMaterials();

  // the upload form follows the open tab
  document.getElementById("sum-type").value = type;
}

document.getElementById("tab-summary").addEventListener("click", function () {
  openTab("summary");
});
document.getElementById("tab-formula").addEventListener("click", function () {
  openTab("formula");
});

// Semester options of the upload form
updateUploadFields("sum");

// Upload a new summary or formula sheet
document.getElementById("sum-upload-btn").addEventListener("click", function () {
  var newItem = readUploadForm("sum");

  if (newItem === null) {
    showFormMessage("sum-message", false, "לא ניתן להעלות את הקובץ. יש לתקן את השדות המסומנים.");
    return;
  }

  // Add it to the shared list and show the tab it belongs to,
  // so the new card appears on the page
  materials.push(newItem);
  resetUploadForm("sum", true);
  openTab(newItem.type);
  showFormMessage("sum-message", true,
    materialTypes[newItem.type] + " \"" + newItem.description + "\" בקורס " +
    newItem.courseName + " נוסף למאגר. תודה על השיתוף!");
});
