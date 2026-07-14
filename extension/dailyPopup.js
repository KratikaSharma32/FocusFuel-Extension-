const messages = [
  "🌟 Keep going! You're doing great!",
  "💪 Focus today, celebrate tomorrow!",
  "🚀 Small steps every day add up to big results!",
  "🔥 Stay focused and beat distractions!"
];

const dailyMsgEl = document.getElementById('dailyMsg');
if (dailyMsgEl) {
  dailyMsgEl.innerText = messages[Math.floor(Math.random() * messages.length)];
}

// Fetch today's productivity data (optional, if you have backend)
fetch('http://localhost:5000/api/get-daily-report')
  .then(res => res.json())
  .then(data => {
    let summary = "";
    data.forEach(row => {
      const minutes = Math.round(row.totalTime / 60000);
      summary += `${row._id}: ${minutes} min\n`;
    });
    document.getElementById('report').innerText = summary || "No activity logged yet today.";
  })
  .catch(err => {
    console.error('Error fetching daily report:', err);
    document.getElementById('report').innerText = "Could not load report.";
  });


