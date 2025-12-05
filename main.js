const API = 'http://localhost:5000/api';
const loginForm = document.querySelector('form');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const employeeId = document.getElementById('employee-id').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeId, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Save token & user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect based on role
      if (data.user.role === 'admin') {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'dashboard.html';
      }
    } else {
      alert(data.error || 'Login failed');
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Something went wrong while logging in.');
  }
});
