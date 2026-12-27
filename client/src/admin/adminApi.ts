const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface AdminOverview {
  quotationTotal: number;
  contactTotal: number;
  newEnquiries: number;
  inProgress: number;
}

export interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  status: string;
  createdAt: string;
  projectType?: string;
  budgetRange?: string;
  projectDetails?: string;
  subject?: string;
  message?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  token?: string;
  admin?: { email: string };
}

function getToken(): string | null {
  return sessionStorage.getItem("loqo_admin_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const result = await response.json() as ApiResponse<T>;
  if (response.status === 401) {
    sessionStorage.removeItem("loqo_admin_token");
    window.location.href = "/admin/login";
  }
  if (!response.ok || !result.success) {
    throw new Error(result.message || "The request could not be completed.");
  }
  return result.data as T;
}

export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${API_BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const result = await response.json() as ApiResponse<unknown>;
  if (!response.ok || !result.success || !result.token) {
    throw new Error(result.message || "Login failed.");
  }
  return result.token;
}

export const getOverview = () => request<AdminOverview>("/admin/overview");

export async function getEnquiries(type: "quotations" | "contacts", search = "", status = "") {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  return request<Enquiry[]>(`/admin/${type}?${params.toString()}`);
}

export function updateStatus(
  type: "quotations" | "contacts",
  id: string,
  status: string
) {
  return request<Enquiry>(`/admin/${type}/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}
