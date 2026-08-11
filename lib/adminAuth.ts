export const ADMIN_COOKIE = "cropa_admin_session";

/**
 * The admin password. Set ADMIN_PASSWORD as an environment variable in
 * production (e.g. in the Vercel project settings). Falls back to a default
 * only so the panel works out of the box for local testing — change it
 * before deploying.
 */
export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "cropafest2026";
}

export function isValidSessionValue(value: string | undefined): boolean {
  if (!value) return false;
  return value === getAdminPassword();
}
