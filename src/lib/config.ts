export type AuthMode = "dev_headers" | "supabase";

/**
 * Fail closed: dev_headers (which trusts client-supplied tenant/role headers
 * with no credential check) is only ever active during local `vite dev`, and
 * only when explicitly requested. Any unset, misconfigured, or production
 * build resolves to "supabase" (real auth) instead of the open dev bypass.
 * See knowledge-base 04-SECURITY/05_SECURITY_AUDIT_2026_12.md (CRITICAL #1).
 */
function resolveAuthMode(): AuthMode {
  return import.meta.env.DEV && import.meta.env.VITE_AUTH_MODE === "dev_headers"
    ? "dev_headers"
    : "supabase";
}

export const config = {
  apiUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8090",
  authMode: resolveAuthMode(),
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? "",
  defaultTenantId: import.meta.env.VITE_TENANT_ID ?? "",
  // Least-privilege default: an unconfigured dev role should never be super_admin.
  defaultDevRole: import.meta.env.VITE_DEV_ROLE ?? "viewer",
};

export function isSupabaseAuth(): boolean {
  return config.authMode === "supabase";
}
