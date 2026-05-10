import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true },
});

export const API_URL = (import.meta.env.VITE_API_URL as string) || "";

export async function apiCall<T = unknown>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) throw new Error("API URL not configured. Set VITE_API_URL in .env");
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}
