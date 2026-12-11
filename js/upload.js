/*
  ExamPilot - upload materials page (upload.html)
  Checks the form and adds the new material to the list on the page.
  The shared validation code is in materials.js.
*/

// The materials that were uploaded since the page was opened
var uploadedNow = [];

document.getElementById("uploaded-count").innerHTML = "עדיין לא הועלו חומרים.";

// Exams need an exam session and a year; summaries and formula sheets need a semester
document.getElementById("upload-type").addEventListener("change", function () {
  updateUploadFields("upload");
});

document.getElementById("upload-btn").addEventListener("click", function () {
  var newItem = readUploadForm("upload");

  if (newItem === null) {
    showFormMessage("upload-message", false, "החומר לא הועלה. יש לתקן את השדות המסומנים באדום.");
    return;
  }

  // Save in the shared list (in Part C this will be sent to the server)
  materials.push(newItem);
  uploadedNow.push(newItem);

  showFormMessage("upload-message", true,
    materialTypes[newItem.type] + " בקורס " + newItem.courseName + " הועלה בהצלחה למאגר!");

  resetUploadForm("upload", false);
  updateUploadFields("upload");
  showMaterials(uploadedNow, "uploaded-list", "uploaded-count");
});
