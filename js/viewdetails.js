window.addEventListener('DOMContentLoaded', () => {
    const details = JSON.parse(localStorage.getItem('userDetails') || '{}');

    document.getElementById('displayName').textContent = details.name || '-';
    document.getElementById('displayEmail').textContent = details.email || '-';
    document.getElementById('displayDept').textContent = details.department || '-';
    document.getElementById('displayPhone').textContent = details.phone || '-';
});
