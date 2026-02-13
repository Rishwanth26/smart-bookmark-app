'use client'

import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'

export default function BookmarksPage() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        window.location.href = '/login'
      } else {
        setUser(data.user)
      }
    })
  }, [])

  if (!user) return <p>Loading bookmarks...</p>

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">My Bookmarks</h1>
      <p>{user.email}</p>
    </div>
  )
}
