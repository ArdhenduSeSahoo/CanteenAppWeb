import { jwtDecode } from "jwt-decode";

/** Shape of the JWT payload issued by the Canteen API */
export interface AppJwtPayload {
  exp: number;
  /** Employee type ID — may be serialized as string or number in the JWT */
  role: string | number;
  email: string;
  EmployeeID: string;
  unique_name: string;
  // add other claims here as needed (e.g. sub, name, etc.)
  [key: string]: unknown;
}

/**
 * Decodes the JWT and returns its payload.
 * Returns null if the token is missing or malformed.
 */
export function decodeToken(token: string): AppJwtPayload | null {
  try {
    return jwtDecode<AppJwtPayload>(token);
  } catch {
    return null;
  }
}

/**
 * Returns true if the token IS expired or cannot be decoded.
 * Returns false if the token is still valid.
 *
 * JWT exp claim is Unix time in SECONDS.
 * Date.now() is in MILLISECONDS — multiply exp by 1000 to compare.
 *
 * Example: exp = 1779126416 (~Apr 2027) → NOT expired → returns false ✓
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);
  if (!payload) return true; // malformed → treat as expired
  const expMs = Number(payload.exp) * 1000; // coerce in case it's a string
  if (isNaN(expMs)) return true; // unparseable → treat as expired
  return expMs < Date.now();
}

/**
 * Extracts the EmployeeTypeId claim from the stored token.
 * Returns null if the token is missing, malformed or expired.
 * Always returns a number — JWT claims may be serialized as strings.
 */
export function getRoleFromToken(token: string): number | null {
  const payload = decodeToken(token);
  if (!payload) return null;
  const raw = payload.role;
  if (raw === undefined || raw === null) return null;
  const parsed = Number(raw);
  return isNaN(parsed) ? null : parsed;
}
