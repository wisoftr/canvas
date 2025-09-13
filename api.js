// API / Supabase calls
// Example API shims — gerçek çağrıları buraya taşıyın
export async function apiHealth() {
  return { ok: true, ts: Date.now() };
}
