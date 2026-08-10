import { supabase } from '@/lib/supabase'
import TabsContent from './TabsContent'

export default async function Home() {
  const { data: members } = await supabase
    .from('members')
    .select('*')
    .order('created_at', { ascending: false })

  const { data: activities } = await supabase
    .from('activities')
    .select('*')
    .order('date', { ascending: true })

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* ヘッダー */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight">
            部活応援サイト <span className="text-blue-200 text-base font-normal">Bukatsu Boost</span>
          </h1>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <TabsContent members={members} activities={activities} />
      </main>
    </div>
  )
}