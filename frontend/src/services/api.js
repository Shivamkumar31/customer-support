export const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

export async function api(path, method = "GET", body) {
  const session = JSON.parse(sessionStorage.getItem("session"));
  const headers = { "Content-Type": "application/json" };

  if (session) headers.Authorization = "Bearer " + session.token;

  const response = await fetch(serverUrl + "/api/v1" + path, {
    method,
    headers,
    body: JSON.stringify(body)
  });

  const data = await response.json().catch(() => {
    throw new Error("Unexpected server response. Check the API URL.");
  });

  if (response.status === 401 && session) {
    sessionStorage.removeItem("session");
    window.location.replace("/login");
  }

  if (!response.ok) throw new Error(data.message);
  return data;
}
