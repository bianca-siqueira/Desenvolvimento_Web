const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const TOKEN_KEY = "corretoredu_access_token";

export function salvarToken(token) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function removerToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("redacoesProjeto");
  }
}

export function existeToken() {
  return typeof window !== "undefined" && Boolean(localStorage.getItem(TOKEN_KEY));
}

export async function apiFetch(endpoint, options = {}) {
  const token = typeof window !== "undefined"
    ? localStorage.getItem(TOKEN_KEY)
    : null;

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
      cache: "no-store",
    });
  } catch (erro) {
    throw new Error("Não foi possível conectar à API. Verifique o servidor e a URL configurada.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.detail || "Erro ao comunicar com o servidor.");
    error.status = response.status;
    throw error;
  }

  return data;
}
