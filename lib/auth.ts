import crypto from "crypto";
import { NextRequest } from "next/server";
import { prisma } from "./prisma";

const SESSION_SECRET = process.env.SESSION_SECRET || "default_super_secret_uxlens_key_32_chars_long!!";
// Guarantee secret is exactly 32 bytes for AES-256-CBC encryption
const keyBuffer = Buffer.from(SESSION_SECRET.padEnd(32, "x").substring(0, 32), "utf8");

/**
 * Hashes a plaintext password using PBKDF2 with a random salt.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verifies a plaintext password against a stored salt+hash string.
 */
export function verifyPassword(password: string, hashWithSalt: string): boolean {
  try {
    const [salt, originalHash] = hashWithSalt.split(":");
    if (!salt || !originalHash) return false;
    
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
    return hash === originalHash;
  } catch (_) {
    return false;
  }
}

/**
 * Encrypts session payloads (e.g. user ID and expiration) into a secure string token.
 */
export function encryptSession(payload: any): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", keyBuffer, iv);
  
  let encrypted = cipher.update(JSON.stringify(payload), "utf8", "hex");
  encrypted += cipher.final("hex");
  
  return `${iv.toString("hex")}:${encrypted}`;
}

/**
 * Decrypts a secure session string token back into its structured payload.
 */
export function decryptSession(sessionStr: string): any | null {
  try {
    const [ivHex, encryptedHex] = sessionStr.split(":");
    if (!ivHex || !encryptedHex) return null;
    
    const iv = Buffer.from(ivHex, "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc", keyBuffer, iv);
    
    let decrypted = decipher.update(encryptedHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    
    return JSON.parse(decrypted);
  } catch (_) {
    return null;
  }
}

/**
 * Extracts and verifies the authenticated user session from incoming request cookies.
 */
export async function getUserFromSession(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("uxlens_session")?.value;
    if (!sessionCookie) return null;
    
    const decrypted = decryptSession(sessionCookie);
    if (!decrypted || !decrypted.userId) return null;
    
    // Check session expiration (default: 7 days)
    if (decrypted.expiresAt && new Date(decrypted.expiresAt) < new Date()) {
      return null;
    }
    
    const user = await prisma.user.findUnique({
      where: { id: decrypted.userId },
      select: {
        id: true,
        email: true,
        name: true,
      }
    });
    
    return user;
  } catch (error) {
    console.error("[Session Helper] Verification failed:", error);
    return null;
  }
}
