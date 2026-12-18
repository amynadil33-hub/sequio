"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

/**
 * Temporary credential-based auth for the Sequoia admin portal.
 *
 * These defaults let you sign in right now. When you connect Supabase later,
 * set ADMIN_USERNAME / ADMIN_PASSWORD (and swap this file for Supabase Auth)
 * without touching the pages that use it.
 */
const DEFAULT_USERNAME = "admin"
const DEFAULT_PASSWORD = "sequoia2026"

const SESSION_COOKIE = "sequoia_admin_session"

function getCredentials() {
  return {
    username: process.env.ADMIN_USERNAME ?? DEFAULT_USERNAME,
    password: process.env.ADMIN_PASSWORD ?? DEFAULT_PASSWORD,
  }
}

// A deterministic session token derived from the active credentials. If the
// credentials change (e.g. you set env vars), old sessions stop validating.
function sessionToken() {
  const { username, password } = getCredentials()
  return Buffer.from(`${username}:${password}`).toString("base64")
}

export async function isAuthenticated() {
  const store = await cookies()
  return store.get(SESSION_COOKIE)?.value === sessionToken()
}

export async function login(_prevState: { error?: string } | undefined, formData: FormData) {
  const username = String(formData.get("username") ?? "").trim()
  const password = String(formData.get("password") ?? "")
  const creds = getCredentials()

  if (username !== creds.username || password !== creds.password) {
    return { error: "Incorrect username or password." }
  }

  const store = await cookies()
  store.set(SESSION_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  })

  redirect("/admin")
}

export async function logout() {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
  redirect("/admin/login")
}
