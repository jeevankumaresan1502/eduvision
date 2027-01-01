export async function api(path, { body, token } = {}) {
  let res;
  try {
    res = await fetch(`/api/v1${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.detail;
    const message = Array.isArray(detail)
      ? detail.map((d) => `${d.loc.at(-1)}: ${d.msg}`).join(", ")
      : detail || "Server error. Check that the backend is running.";
    throw Object.assign(new Error(message), { status: res.status });
  }
  return data;
}
