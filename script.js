function updateCalendar() {
  const now = new Date();

  const monthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ];
  const weekdayNames = [
    "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday",
  ];

  document.getElementById("month").textContent = monthNames[now.getMonth()];
  document.getElementById("day").textContent = now.getDate();
  document.getElementById("weekday").textContent = weekdayNames[now.getDay()];
}

updateCalendar();

// Refresh at the next midnight, then once every 24 hours after that,
// so the widget stays correct if left running overnight.
function scheduleMidnightRefresh() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const msUntilMidnight = nextMidnight - now;

  setTimeout(() => {
    updateCalendar();
    setInterval(updateCalendar, 24 * 60 * 60 * 1000);
  }, msUntilMidnight);
}

scheduleMidnightRefresh();
