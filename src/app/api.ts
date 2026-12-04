const base = process.env.API_URL || 'http://127.0.0.1:3001/api/v1';

export type Categoria = { slug: string; nombre: string };
export type Producto = { slug: string; nombre: string; categoria: string; referencia: string | null; imagen: string | null };
export type Resultados = { items: Producto[]; total: number; pagina: number; limite: number };

export function apiUrl(path: string) { return base.replace(/\/$/, '') + path; }

export async function apiGet<T>(path: string): Promise<{ status: number; data: T | null }> {
  try {
    const response = await fetch(apiUrl(path), { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    return { status: response.status, data: response.ok ? await response.json() as T : null };
  } catch {
    return { status: 503, data: null };
  }
}
