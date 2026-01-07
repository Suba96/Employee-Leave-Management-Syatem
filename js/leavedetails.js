window.addEventListener('DOMContentLoaded', displayLeaves);

function displayLeaves() {
    let leaves = JSON.parse(localStorage.getItem('leaves') || '[]');

    // Filter out rejected leaves
    leaves = leaves.filter(leave => leave.status !== 'Rejected');

    const leaveTable = document.getElementById('leaveTable');

    // Clear table except header
    leaveTable.innerHTML = `
      <tr>
        <th>Leave ID</th>
        <th>Start Date</th>
        <th>End Date</th>
        <th>Reason</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    `;

    let total = leaves.length;
    let approved = 0;
    let pending = 0;

    leaves.forEach((leave, index) => {
        if (leave.status === 'Approved') approved++;
        if (leave.status === 'Pending') pending++;

        const row = leaveTable.insertRow();
        row.insertCell(0).textContent = leave.id;
        row.insertCell(1).textContent = leave.startDate;
        row.insertCell(2).textContent = leave.endDate;
        row.insertCell(3).textContent = leave.reason;
        row.insertCell(4).textContent = leave.status;

        // Action buttons
        const actionCell = row.insertCell(5);
        if (leave.status === 'Pending') {
            const approveBtn = document.createElement('button');
            approveBtn.textContent = 'Approve';
            approveBtn.style.marginRight = '5px';
            approveBtn.onclick = () => updateStatus(index, 'Approved');

            const rejectBtn = document.createElement('button');
            rejectBtn.textContent = 'Reject';
            rejectBtn.onclick = () => updateStatus(index, 'Rejected');

            actionCell.appendChild(approveBtn);
            actionCell.appendChild(rejectBtn);
        } else {
            actionCell.textContent = '-';
        }
    });

    // Update counters
    document.getElementById('total').textContent = total;
    document.getElementById('approved').textContent = approved;
    document.getElementById('pending').textContent = pending;

    // Save filtered leaves back to localStorage
    localStorage.setItem('leaves', JSON.stringify(leaves));
}

// Update status function
function updateStatus(index, status) {
    let leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    leaves[index].status = status;
    localStorage.setItem('leaves', JSON.stringify(leaves));
    displayLeaves(); // refresh table and counters
}
