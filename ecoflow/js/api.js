// ---------------------------------------------------------------
// API layer for the BACKEND TEAM. Endpoints follow report Chapter 13.
// The UI currently runs on demo data (USE_MOCK = true).
// To connect: set USE_MOCK = false, set BASE_URL, then call these
// functions from js/data.js (tasks, mv) and js/app.js (Save log, login).
// ---------------------------------------------------------------
const USE_MOCK = true;
const BASE_URL = 'http://localhost:5000/api';

async function request(method, path, body) {
  const token = localStorage.getItem('ecoflow_token');
  const res = await fetch(BASE_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || res.status);
  return res.json();
}

const api = {
  register:     (name, email, password) => request('POST', '/auth/register', { name, email, password }),
  login:        (email, password)       => request('POST', '/auth/login', { email, password }),
  getLogs:      (from, to)              => request('GET', `/logs/daily?from=${from || ''}&to=${to || ''}`),
  postDailyLog: (log)                   => request('POST', '/logs/daily', log),   // see README for the body shape
  weeklyInsights: ()                    => request('GET', '/insights/weekly'),
  getTasks:     ()                      => request('GET', '/tasks'),
  createTask:   (task)                  => request('POST', '/tasks', task),
  moveTask:     (id, status)            => request('PATCH', `/tasks/${id}/status`, { status }), // todo | inProgress | done
  deleteTask:   (id)                    => request('DELETE', `/tasks/${id}`),
  profile:      ()                      => request('GET', '/gamification/profile')
};
