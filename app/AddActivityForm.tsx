'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AddActivityForm() {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !date) return

    setLoading(true)

    let imageUrl: string | null = null

    // 画像が選択されている場合、Supabase Storage にアップロード
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}.${fileExt}`
      const filePath = `public/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('activity-images')
        .upload(filePath, imageFile)

      if (uploadError) {
        alert('画像のアップロードに失敗しました: ' + uploadError.message)
        setLoading(false)
        return
      }

      // 公開用URLを取得
      const { data: publicUrlData } = supabase.storage
        .from('activity-images')
        .getPublicUrl(filePath)

      imageUrl = publicUrlData.publicUrl
    }

    // データベースに登録
    const { error } = await supabase.from('activities').insert([
      { title, date, image_url: imageUrl }
    ])

    setLoading(false)

    if (error) {
      alert('登録に失敗しました: ' + error.message)
    } else {
      setTitle('')
      setDate('')
      setImageFile(null)
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
      <h3 className="text-lg font-bold text-slate-800 mb-4">新しい活動予定・記録を追加</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">活動内容・タイトル *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例: 全体練習、他校との練習試合"
            required
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">日付 *</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-500 mb-1">写真（任意）</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full md:w-auto px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50 text-sm"
      >
        {loading ? '登録中...' : '活動を追加する'}
      </button>
    </form>
  )
}