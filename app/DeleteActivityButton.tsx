'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DeleteActivityButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm('この活動記録を削除してもよろしいですか？')) return

    setLoading(true)
    const { error } = await supabase.from('activities').delete().eq('id', id)
    setLoading(false)

    if (error) {
      alert('削除に失敗しました: ' + error.message)
    } else {
      router.refresh()
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-md transition-colors disabled:opacity-50 ml-2"
    >
      {loading ? '削除中...' : '削除'}
    </button>
  )
}