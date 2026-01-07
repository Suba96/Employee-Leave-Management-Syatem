window.addEventListener('DOMContentLoaded', () => {
  const details = JSON.parse(localStorage.getItem('userDetails') || '{}');
  if (details.name) document.getElementById('name').value = details.name;
  if (details.email) document.getElementById('email').value = details.email;
  if (details.department) document.getElementById('department').value = details.department;
  if (details.phone) document.getElementById('phone').value = details.phone;
});

function updateDetails(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const department = document.getElementById('department').value;
  const phone = document.getElementById('phone').value;

  const userDetails = { name, email, department, phone };

  localStorage.setItem('userDetails', JSON.stringify(userDetails));

  const msg = document.getElementById('msg');
  msg.textContent = 'Details updated successfully!';
  msg.style.color = 'green';

  updateDashboardDisplay();

  return false;
}

function updateDashboardDisplay() {
  const details = JSON.parse(localStorage.getItem('userDetails') || '{}');

  if (document.getElementById('displayName')) document.getElementById('displayName').textContent = details.name || '';
  if (document.getElementById('displayEmail')) document.getElementById('displayEmail').textContent = details.email || '';
  if (document.getElementById('displayDept')) document.getElementById('displayDept').textContent = details.department || '';
  if (document.getElementById('displayPhone')) document.getElementById('displayPhone').textContent = details.phone || '';
}
