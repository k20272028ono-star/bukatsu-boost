'use client'

import { useState } from 'react'
import AddMemberForm from './AddMemberForm'
import DeleteButton from './DeleteButton'
import AddActivityForm from './AddActivityForm'
import DeleteActivityButton from './DeleteActivityButton'

type Member = {
  id: string
  name: string
  role: string | null
  created_at: string
}

type Activity = {
  id: string
  title: string
  date: string
  image_url?: string | null
  created_at: string
}

export default function TabsContent({
  members,
  activities,
}: {
  members: Member[] | null
  activities: Activity[] | null
}) {
  const [activeTab, setActiveTab] = useState<'activities' | 'members'>('activities')

  return (
    <div>
      {/* タブ切り替えボタン */}
      <div className="flex space-x-2 border-b border-slate-200 mb-8">
        <button
          onClick={() => setActiveTab('activities')}
          className={`pb-3 px-5 font-bold text-sm transition-colors border-b-2 ${
            activeTab === 'activities'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          📅 活動記録・予定 ({activities?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('members')}
          className={`pb-3 px-5 font-bold text-sm transition-colors border-b-2 ${
            activeTab === 'members'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          👥 部員一覧 ({members?.length || 0})
        </button>
      </div>

      {/* タブ1: 活動記録 */}
      {activeTab === 'activities' && (
        <section>
          <AddActivityForm />

          {activities && activities.length === 0 && (
            <div className="text-center py-8 bg-white rounded-2xl shadow-sm border border-slate-200">
              <p className="text-slate-400">まだ活動予定が登録されていません。</p>
            </div>
          )}

          <div className="space-y-4">
            {activities?.map((activity) => (
              <div
                key={activity.id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-center">
                      <span className="text-xs font-bold text-emerald-700 block">
                        {activity.date}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-base">{activity.title}</h3>
                  </div>
                  <DeleteActivityButton id={activity.id} />
                </div>

                {/* 画像が存在する場合は表示 */}
                {activity.image_url && (
                  <div className="mt-4 rounded-xl overflow-hidden max-h-64 border border-slate-100">
                    <img
                      src={activity.image_url}
                      alt={activity.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* タブ2: 部員一覧 */}
      {activeTab === 'members' && (
        <section>
          <AddMemberForm />

          {members && members.length === 0 && (
            <div className="text-center py-8 bg-white rounded-2xl shadow-sm border border-slate-200">
              <p className="text-slate-400">まだ部員データが登録されていません。</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members?.map((member) => (
              <div
                key={member.id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg shadow-inner">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{member.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      登録日: {new Date(member.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-full font-medium border border-slate-200">
                    {member.role || '一般部員'}
                  </span>
                  <DeleteButton id={member.id} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}