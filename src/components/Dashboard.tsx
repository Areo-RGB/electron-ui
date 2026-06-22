import { VideoDraft } from '../types';
import { PlayCircle, Clock, CheckCircle2, UploadCloud, TrendingUp, Users, Eye, Film } from 'lucide-react';

const recentDrafts: VideoDraft[] = [
  { id: '1', title: 'Q3 Development Update', duration: '12:45', lastEdited: '2 hours ago', status: 'draft' },
  { id: '2', title: 'React Performance Tips', duration: '08:20', lastEdited: 'Yesterday', status: 'ready' },
  { id: '3', title: 'Vlog: Setup Tour 2026', duration: '15:10', lastEdited: '3 days ago', status: 'published' },
];

export function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold text-zinc-100">Overview</h1>
        <p className="text-zinc-400 mt-1">Welcome back. Here's what's happening with your content.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Total Views</h3>
            <Eye className="w-5 h-5 text-zinc-500" />
          </div>
          <p className="text-3xl font-bold text-zinc-100">124.5K</p>
          <p className="text-sm text-emerald-400 mt-2 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> +12% this week
          </p>
        </div>
        <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Subscribers</h3>
            <Users className="w-5 h-5 text-zinc-500" />
          </div>
          <p className="text-3xl font-bold text-zinc-100">8,240</p>
          <p className="text-sm text-emerald-400 mt-2 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> +43 new
          </p>
        </div>
        <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Local Drafts</h3>
            <PlayCircle className="w-5 h-5 text-zinc-500" />
          </div>
          <p className="text-3xl font-bold text-zinc-100">12</p>
          <p className="text-sm text-zinc-400 mt-2 flex items-center gap-1">
            2 pending export
          </p>
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Recent Projects</h2>
        <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden">
          <div className="divide-y divide-zinc-700/50">
            {recentDrafts.map((draft) => (
              <div key={draft.id} className="p-4 hover:bg-zinc-700/30 transition-colors flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-24 h-14 bg-zinc-900 rounded border border-zinc-700 flex items-center justify-center relative overflow-hidden">
                     <Film className="w-5 h-5 text-zinc-600" />
                     {draft.status === 'ready' && (
                        <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500" />
                     )}
                  </div>
                  <div>
                    <h4 className="font-medium text-zinc-200 group-hover:text-red-400 transition-colors">{draft.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {draft.duration}</span>
                      <span>•</span>
                      <span>{draft.lastEdited}</span>
                    </div>
                  </div>
                </div>
                <div>
                  {draft.status === 'draft' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-900 text-zinc-400 border border-zinc-700"><Clock className="w-3 h-3" /> Draft</span>}
                  {draft.status === 'ready' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><CheckCircle2 className="w-3 h-3" /> Ready to publish</span>}
                  {draft.status === 'published' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><UploadCloud className="w-3 h-3" /> Published</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
