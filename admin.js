const API = 'http://localhost:5000/api';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

if (!token || user.role !== 'admin') {
  alert('Access denied.');
  window.location.href = 'index.html';
}

document.getElementById('admin-name').textContent = user.name;

async function fetchRecords(filters = {}) {
  const res = await fetch(`${API}/admin/attendance`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await res.json();

  if (!res.ok) {
    alert(data.error || 'Failed to load attendance data');
    return;
  }

  let records = data;

  // Apply filters (client-side)
  if (filters.date) {
    const selectedDate = new Date(filters.date).toDateString();
    records = records.filter(r => new Date(r.date).toDateString() === selectedDate);
  }
  if (filters.employee) {
    records = records.filter(r => r.user.name.toLowerCase().includes(filters.employee.toLowerCase()));
  }
  if (filters.department) {
    records = records.filter(r => r.user.department === filters.department);
  }

  displayTable(records);
}

function displayTable(records) {
  const tbody = document.querySelector('#attendance-table tbody');
  tbody.innerHTML = '';

  records.forEach(rec => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${rec.user.employeeId}</td>
      <td>${rec.user.name}</td>
      <td>${rec.user.department}</td>
      <td>${new Date(rec.date).toLocaleDateString()}</td>
      <td>${rec.signInTime ? new Date(rec.signInTime).toLocaleTimeString() : '-'}</td>
      <td>${rec.breakStartTime ? new Date(rec.breakStartTime).toLocaleTimeString() : '-'}</td>
      <td>${rec.breakEndTime ? new Date(rec.breakEndTime).toLocaleTimeString() : '-'}</td>
      <td>${rec.signOutTime ? new Date(rec.signOutTime).toLocaleTimeString() : '-'}</td>
    `;
    tbody.appendChild(row);
  });
}

document.getElementById('filter-btn').addEventListener('click', () => {
  const filters = {
    date: document.getElementById('filter-date').value,
    employee: document.getElementById('filter-employee').value,
    department: document.getElementById('filter-dept').value
  };
  fetchRecords(filters);
});

document.getElementById('logout-btn').addEventListener('click', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
});


fetchRecords();
