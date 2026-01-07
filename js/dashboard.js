window.addEventListener("DOMContentLoaded", () => {

  const leaves = JSON.parse(localStorage.getItem("leaves") || "[]");

  let leaveDays = 0;
  leaves.forEach(l => {
    const start = new Date(l.start);
    const end = new Date(l.end);
    const days = (end - start) / (1000 * 60 * 60 * 24) + 1;
    leaveDays += days;
  });

  const leaveHours = leaveDays * 8;
  const totalWorkingHours = 22 * 8; // assume 22 working days/month
  const workingHours = totalWorkingHours - leaveHours;

  const ctx = document.getElementById("hoursChart");

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Working Hours", "Leave Hours"],
      datasets: [{
        data: [workingHours, leaveHours],
        backgroundColor: ["#2ecc71", "#e74c3c"]
      }]
    }
  });
});
type: "bar",
data: {
  labels: ["Working Hours", "Leave Hours"],
  datasets: [{
    label: "Hours",
    data: [workingHours, leaveHours],
    backgroundColor: ["#3498db", "#e67e22"]
  }]
}
