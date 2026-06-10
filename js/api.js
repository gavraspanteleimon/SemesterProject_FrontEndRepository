// api.js — κεντρικό αρχείο για όλες τις κλήσεις στο API

const BASE = 'http://localhost:8080';

// ── Books ──────────────────────────────────────────────
const Books = {
  getAll:    ()       => axios.get(`${BASE}/Book`),
  getById:   (id)     => axios.get(`${BASE}/Book/${id}`),
  create:    (dto)    => axios.post(`${BASE}/Book`, dto),
  update:    (id,dto) => axios.put(`${BASE}/Book/${id}`, dto),
  remove:    (id)     => axios.delete(`${BASE}/Book/${id}`),
};

// ── Authors ────────────────────────────────────────────
const Authors = {
  getAll:    ()       => axios.get(`${BASE}/Author`),
  getById:   (id)     => axios.get(`${BASE}/Author/${id}`),
  create:    (dto)    => axios.post(`${BASE}/Author`, dto),
  update:    (id,dto) => axios.put(`${BASE}/Author/${id}`, dto),
  remove:    (id)     => axios.delete(`${BASE}/Author/${id}`),
};

// ── Toast helper ───────────────────────────────────────
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `show ${type}`;
  setTimeout(() => { t.className = ''; }, 3000);
}

// ── Highlight active nav link ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
