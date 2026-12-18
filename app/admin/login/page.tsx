import type { Metadata } from "next"
import Image from "next/image"
import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/admin-auth"
import { LoginForm } from "@/components/admin/login-form"

export const metadata: Metadata = {
  title: "Admin Login | Sequoia Holdings",
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage() {
  if (await isAuthenticated()) {
    redirect("/admin")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/sequoia-logo.png"
            alt="Sequoia Holdings"
            width={72}
            height={72}
            className="mb-4 rounded-full"
          />
          <h1 className="font-serif text-2xl text-foreground">Admin Portal</h1>
          <p className="mt-1 text-sm text-muted-foreground text-balance">
            Sign in to manage the Sequoia Holdings catalogue.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground text-pretty">
          Temporary access. Connect Supabase and set ADMIN_USERNAME / ADMIN_PASSWORD to secure this later.
        </p>
      </div>
    </main>
  )
}
