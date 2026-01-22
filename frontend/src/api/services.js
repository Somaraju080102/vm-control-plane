const BASE_URL = "http://localhost:5000/api";

export async function getServices() {
  const res = await fetch(`${BASE_URL}/services`);
  return res.json();
}

export async function getStatus(name) {
  const res = await fetch(`${BASE_URL}/services/${name}/status`);
  return res.json();
}

export async function startService(name) {
  return fetch(`${BASE_URL}/services/${name}/start`, { method: "POST" });
}

export async function stopService(name) {
  return fetch(`${BASE_URL}/services/${name}/stop`, { method: "POST" });
}
