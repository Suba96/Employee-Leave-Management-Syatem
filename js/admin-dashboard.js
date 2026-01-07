document.addEventListener("DOMContentLoaded", function() {
    const totalEmployees = document.getElementById("totalEmployees");
    const totalLeaves = document.getElementById("totalLeaves");
    const pendingLeaves = document.getElementById("pendingLeaves");
    const leaveTable = document.getElementById("leaveTable");
  
    // Example employee leave data
    const leaves = [
      {id:"001", name:"Alice", start:"2026-01-05", end:"2026-01-10", reason:"Vacation", status:"Approved"},
      {id:"002", name:"Bob", start:"2026-02-01", end:"2026-02-03", reason:"Sick", status:"Pending"},
      {id:"003", name:"Charlie", start:"2026-02-10", end:"2026-02-12", reason:"Conference", status:"Approved"}
    ];
  
    // Update card values
    totalEmployees.innerText = 3;
    totalLeaves.innerText = leaves.length;
    pendingLeaves.innerText = leaves.filter(l => l.status === "Pending").length;
  
    // Fill table
    leaves.forEach(l => {
      const row = leaveTable.insertRow();
      row.insertCell(0).innerText = l.id;
      row.insertCell(1).innerText = l.name;
      row.insertCell(2).innerText = l.start;
      row.insertCell(3).innerText = l.end;
      row.insertCell(4).innerText = l.reason;
      row.insertCell(5).innerText = l.status;
    });
  });
  