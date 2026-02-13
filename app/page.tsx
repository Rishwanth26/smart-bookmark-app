'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function HomePage() {
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        window.location.href = '/bookmarks'
      } else {
        window.location.href = '/login'
      }
    })
  }, [])

  return <p className="p-4">Redirecting...</p>
}
