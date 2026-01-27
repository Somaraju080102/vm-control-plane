const BASE_URL = "http://localhost:5000/api";

export async function getServices() {
  const res = await fetch(`${BASE_URL}/services`);
  return res.json();
}

export async function getStatus(name) {

  const res = await fetch(`${BASE_URL}/services/${name}/status`);
  // console.log("Fetched status for", name, res.status);
  const data = await res.json();
  // console.log("Status data:", data.status);
  return data.status;
}


export async function startService(name) {
  await fetch(`${BASE_URL}/services/${name}/start`, { method: "POST" });
}

export async function stopService(name) {
  await fetch(`${BASE_URL}/services/${name}/stop`, { method: "POST" });
}
