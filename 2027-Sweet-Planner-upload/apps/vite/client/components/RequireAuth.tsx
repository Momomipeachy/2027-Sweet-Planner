import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../lib/auth"

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, guest, loading } = useAuth()
  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-background" data-oid="55448dac43" data-oid-component-root="true">
        <p className="type-label text-muted-foreground" data-oid="18ba1ae49e">Opening your planner…</p>
      </main>
    )
  }
  if (!user && !guest) return <Navigate to="/auth" replace />
  return <>{children}</>
}
