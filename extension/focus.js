document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const siteInput = document.getElementById('siteInput');
  const durationInput = document.getElementById('durationInput');

  // Start focus session
  startBtn.addEventListener('click', () => {
    const site = siteInput.value.trim();
    const duration = parseInt(durationInput.value);

    if (site && duration > 0) {
      chrome.runtime.sendMessage(
        { type: "START_FOCUS", site, duration },
        (response) => {
          if (response.status === "ok") {
            alert(`✅ Focus started on ${site} for ${duration} minutes!`);
            window.location.href = "popup.html"; // redirect to popup or wherever you like
          }
        }
      );
    } else {
      alert('⚠️ Please enter a valid site and duration.');
    }
  });

  // Stop focus session
  stopBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ type: "STOP_FOCUS" }, (response) => {
      if (response.status === "ok") {
        alert('🛑 Focus session stopped!');
        window.location.href = "popup.html";
      }
    });
  });
});



