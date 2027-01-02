export const API_URL = "http://127.0.0.1:8000/api";

// Sends JSON with the given method and returns the parsed response. On a non-2xx
// response, throws an Error built from DRF's {field: [messages]} error format.
async function sendJSON(method, path, body) {
    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message = Object.entries(data)
            .map(([field, msgs]) => {
                const text = [].concat(msgs).join(" ");
                return field === "non_field_errors" ? text : `${field}: ${text}`;
            })
            .join("\n");
        throw new Error(message || `Request failed (${response.status})`);
    }
    return data;
}

export const postJSON = (path, body) => sendJSON("POST", path, body);
export const putJSON = (path, body) => sendJSON("PUT", path, body);
export const deleteJSON = (path) => sendJSON("DELETE", path);
