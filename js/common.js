/*
  ExamPilot - helpers shared by every page that has a form.
  Used by: calculator.html, past-exams.html, summaries.html, upload.html
  Load this file before the page's own script.
*/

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
