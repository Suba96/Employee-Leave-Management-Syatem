function applyLeave(event) {
  event.preventDefault();

  const startDate = document.getElementById('startDate').value;
  const endDate = document.getElementById('endDate').value;
  const reason = document.getElementById('reason').value;

  const leaveId = 'L' + Date.now();

  const leave = {
      id: leaveId,
      startDate: startDate,
      endDate: endDate,
      reason: reason,
      status: 'Pending'
  };

  const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');

  leaves.push(leave);

  localStorage.setItem('leaves', JSON.stringify(leaves));

  document.getElementById('msg').textContent = 'Leave Applied Successfully!';
  document.getElementById('msg').style.color = 'green';

  document.querySelector('form').reset();

  return false;
}
