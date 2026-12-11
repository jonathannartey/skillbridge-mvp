// Logic for the Employer Dashboard

const candidateList = document.getElementById("candidate-list");

// Render the pre-loaded sample candidates from data.js
SAMPLE_CANDIDATES.forEach(function (candidate) {
  
  const card = document.createElement("div");
  card.className = "candidate-card";

  // Build the HTML for the badges this candidate has
  let badgesHtml = candidate.badges.map(function (badge) {
    return `<span class="badge-pill">✓ ${badge}</span>`;
  }).join("");

  // Check if the employer already requested a test for this person
  let actionBtn = "";
  if (candidate.testRequested) {
    actionBtn = `<button class="btn btn-secondary" disabled>Test Requested ✓</button>`;
  } else {
    actionBtn = `<button class="btn btn-primary" onclick="requestTest(this, '${candidate.name}')">Request Practical Test</button>`;
  }

  card.innerHTML = `
    <div class="candidate-header">
      <h2>Candidate ${candidate.name}</h2>
      <span class="status-tag">Available</span>
    </div>
    <p class="candidate-subtitle">Verified Badges:</p>
    <div class="badge-container">
      ${badgesHtml}
    </div>
    <div class="candidate-actions">
      ${actionBtn}
    </div>
  `;

  candidateList.appendChild(card);
});

// Function to handle the "Request Practical Test" button click
function requestTest(buttonElement, candidateName) {
  // Change the button text and style
  buttonElement.textContent = "Test Requested ✓";
  buttonElement.className = "btn btn-secondary";
  buttonElement.disabled = true;

  // Show a simple alert to confirm the action
  alert("A practical test request has been sent to Candidate " + candidateName + ".");
}