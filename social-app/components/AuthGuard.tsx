import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '../context/AuthContext'

export default function AuthGuard({ children }: any) {
  const { user, authReady } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authReady) return
    if (!user) router.replace('/login')
  }, [authReady, user, router])

  if (!authReady || !user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return children
}
