// blocked.js

document.addEventListener("DOMContentLoaded", () => {
  // Random motivational quote
  const quotes = [
    "If you don’t work hard, you won’t get success!",
    "Stay focused, your future self will thank you!",
    "Dreams don’t work unless you do.",
    "Success is earned, not given — get back to work!"
  ];
  const quoteEl = document.getElementById('quote');
  if (quoteEl) {
    quoteEl.innerText = quotes[Math.floor(Math.random() * quotes.length)];
  }

  // Add click listener to Go Back button
  const backButton = document.getElementById('goBackBtn');
  if (backButton) {
    backButton.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: "GET_FOCUS_SITE" }, (response) => {
        if (response && response.site) {
          window.location.href = "https://" + response.site;
        } else {
          alert("⚠️ No active focus session found.");
        }
      });
    });
  }
});
