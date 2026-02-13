'use client'

import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'http://localhost:3000/bookmarks',
      },
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <button
        onClick={loginWithGoogle}
        className="rounded bg-black px-6 py-3 text-white"
      >
        Continue with Google
      </button>
    </div>
  )
}
