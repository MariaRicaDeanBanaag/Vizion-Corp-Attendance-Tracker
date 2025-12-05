const API = 'http://localhost:5000/api';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

if (!token) window.location.href = 'index.html';

document.getElementById('username').textContent = user.name;

async function postAction(endpoint) {
  const res = await fetch(`${API}/attendance/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await res.json();
  alert(data.message || data.error);
}

document.getElementById('signin-btn').onclick = () => postAction('signin');
document.getElementById('breakstart-btn').onclick = () => postAction('break/start');
document.getElementById('breakend-btn').onclick = () => postAction('break/end');
document.getElementById('signout-btn').onclick = () => postAction('signout');
