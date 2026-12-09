/*
  ExamPilot - upload materials page (upload.html)
  Checks the form and adds the new material to the list on the page.
  The shared validation code is in materials.js.
*/

// The materials that were uploaded since the page was opened
var uploadedNow = [];

fillSelect("upload-semester", materialSemesters);
document.getElementById("uploaded-count").innerHTML = "עדיין לא הועלו חומרים.";

document.getElementById("upload-btn").addEventListener("click", function () {
  var newItem = readUploadForm("upload");

  if (newItem === null) {
    showFormMessage("upload-message", false, "החומר לא הועלה. יש לתקן את השדות המסומנים באדום.");
    return;
  }

  // Save in the shared list (in Part C this will be sent to the server)
  materials.push(newItem);
  uploadedNow.push(newItem);

  var typeName = "המבחן";
  if (newItem.type === "summary") {
    typeName = "הסיכום";
  }
  showFormMessage("upload-message", true,
    typeName + " בקורס " + newItem.courseName + " הועלה בהצלחה למאגר!");

  resetUploadForm("upload", false);
  showMaterials(uploadedNow, "uploaded-list", "uploaded-count");
});
