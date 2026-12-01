const API = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";
async function post(path: string, body: unknown) {
  const response = await fetch(`${API}${path}`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)});
  const result = await response.json();
  if (!response.ok || !result.success) {
    const fieldError = result.errors ? Object.values(result.errors).flat().find(Boolean) : undefined;
    throw new Error(fieldError || result.message || "Request failed.");
  }
  return result;
}
export const submitQuotation = (data: unknown) => post("/quotations", data);
export const submitContactMessage = (data: unknown) => post("/contact", data);
