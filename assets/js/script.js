/* =========================================================
   Home Services Booking Platform - Interactive JavaScript
   Author: Yousef Osama Aldaqqa (202421190)
   Features:
     1. Live Service Cost Calculator (variables, operators, loop, if/else)
     2. Booking Form Validation & Confirmation (events, DOM manipulation)
     3. Quick Search Redirect from Homepage
   ========================================================= */

// Function 1: Calculate estimated total price based on service rate, hours, urgency, and add-ons
function calculateEstimate() {
  const serviceSelect = document.getElementById("serviceType");
  const hoursInput = document.getElementById("hours");
  const estimateBox = document.getElementById("estimate-box");

  if (!serviceSelect || !hoursInput || !estimateBox) {
    return 0;
  }

  // Variables and basic data types (Number, String, Boolean)
  const hourlyRate = Number(serviceSelect.value);
  const hours = Number(hoursInput.value);
  let addonsTotal = 0;
  let isUrgent = false;

  // Check radio buttons for urgency
  const urgencyRadios = document.getElementsByName("urgency");
  for (let i = 0; i < urgencyRadios.length; i++) {
    if (urgencyRadios[i].checked && urgencyRadios[i].value === "urgent") {
      isUrgent = true;
    }
  }

  // Loop through checkboxes to sum selected extra add-ons
  const addonBoxes = document.querySelectorAll(".addon-checkbox");
  for (let i = 0; i < addonBoxes.length; i++) {
    if (addonBoxes[i].checked) {
      addonsTotal = addonsTotal + Number(addonBoxes[i].value);
    }
  }

  // Operators & if/else decision making
  if (hours <= 0 || isNaN(hours)) {
    estimateBox.textContent = "Estimated Total: Please enter at least 1 hour.";
    return 0;
  }

  let totalCost = hourlyRate * hours + addonsTotal;

  if (isUrgent) {
    totalCost = totalCost + 10; // +10 JOD same-day emergency fee
  }

  estimateBox.textContent =
    "Estimated Total: " +
    totalCost.toFixed(2) +
    " JOD" +
    (isUrgent ? " (Includes 10 JOD Urgent Fee)" : "");
  return totalCost;
}

// Function 2: Validate required booking form fields on submit
function validateBookingForm(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const serviceDate = document.getElementById("serviceDate").value.trim();
  const address = document.getElementById("address").value.trim();
  const hours = Number(document.getElementById("hours").value);
  const feedbackBox = document.getElementById("form-feedback");

  // Array of required field checks using a loop
  const requiredFields = [
    { label: "Full Name", value: fullName },
    { label: "Phone Number", value: phone },
    { label: "Preferred Date", value: serviceDate },
    { label: "Street Address", value: address },
  ];

  let missingField = "";
  for (let i = 0; i < requiredFields.length; i++) {
    if (requiredFields[i].value === "") {
      missingField = requiredFields[i].label;
      break;
    }
  }

  feedbackBox.style.display = "block";

  // if/else decision for validation feedback
  if (missingField !== "") {
    feedbackBox.className = "msg-error";
    feedbackBox.textContent =
      "Validation Error: Please complete the required field (" +
      missingField +
      ").";
    return false;
  } else if (phone.length < 10) {
    // Improvement 2 (Based on Testing & Peer Feedback): Validate 10-digit phone number
    feedbackBox.className = "msg-error";
    feedbackBox.textContent =
      "Validation Error: Please enter a valid 10-digit phone number.";
    return false;
  } else if (hours < 1 || hours > 12) {
    feedbackBox.className = "msg-error";
    feedbackBox.textContent =
      "Validation Error: Duration must be between 1 and 12 hours.";
    return false;
  } else {
    const finalPrice = calculateEstimate();
    const serviceText =
      document.getElementById("serviceType").options[
        document.getElementById("serviceType").selectedIndex
      ].text;
    feedbackBox.className = "msg-success";
    feedbackBox.textContent =
      "Booking Confirmed for " +
      fullName +
      "! Service: " +
      serviceText +
      " on " +
      serviceDate +
      ". Total Estimate: " +
      finalPrice.toFixed(2) +
      " JOD.";
    return true;
  }
}

// Function 3: Handle homepage search bar submission
function handleHomeSearch(event) {
  event.preventDefault();
  const query = document
    .getElementById("homeSearchInput")
    .value.trim()
    .toLowerCase();

  if (query.includes("plumb")) {
    window.location.href = "services.html#plumbing";
  } else if (query.includes("electr")) {
    window.location.href = "services.html#electrical";
  } else if (query.includes("clean")) {
    window.location.href = "services.html#cleaning";
  } else {
    window.location.href = "services.html";
  }
}

// Attach event listeners once DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", validateBookingForm);

    const calcBtn = document.getElementById("calcBtn");
    if (calcBtn) {
      calcBtn.addEventListener("click", calculateEstimate);
    }

    // Recalculate dynamically when inputs change
    document
      .getElementById("serviceType")
      .addEventListener("change", calculateEstimate);
    document
      .getElementById("hours")
      .addEventListener("input", calculateEstimate);
    calculateEstimate();
  }

  const homeSearchForm = document.getElementById("homeSearchForm");
  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", handleHomeSearch);
  }
});
