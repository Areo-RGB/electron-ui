import { useState } from 'react';
import { ListVideo, ChevronDown, ChevronUp, Trash2, Edit2, Plus, Film, Check, X, GripVertical } from 'lucide-react';
import { Playlist, PlaylistVideo } from '../types';

const INITIAL_PLAYLISTS: Playlist[] = [
  {
    id: '1',
    title: 'React Tutorials 2026',
    updatedAt: '2 days ago',
    videos: [
      { id: 'v1', title: 'React 19 Server Components Explained', duration: '14:20' },
      { id: 'v2', title: 'State Management in 2026', duration: '08:45' },
      { id: 'v3', title: 'Tailwind CSS v4 New Features', duration: '11:15' },
    ]
  },
  {
    id: '2',
    title: 'Vlogs & Studio Tours',
    updatedAt: '1 week ago',
    videos: [
      { id: 'v4', title: 'New 4K Camera Setup!', duration: '12:30' },
      { id: 'v5', title: 'A Day in the Life of a Dev', duration: '18:50' },
    ]
  },
  {
    id: '3',
    title: 'Shorts & Highlights',
    updatedAt: 'Yesterday',
    videos: [
      { id: 'v6', title: 'Fix this common React bug #shorts', duration: '0:55' },
    ]
  }
];

export function Playlists() {
  const [playlists, setPlaylists] = useState<Playlist[]>(INITIAL_PLAYLISTS);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // State for renaming
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    // Prevent toggle when clicking action buttons
    if ((e.target as HTMLElement).closest('button')) return;
    if ((e.target as HTMLElement).closest('input')) return;
    
    setExpandedId(prev => prev === id ? null : id);
  };

  const deletePlaylist = (id: string) => {
    setPlaylists(playlists.filter(p => p.id !== id));
  };

  const removeVideo = (playlistId: string, videoId: string) => {
    setPlaylists(playlists.map(p => {
      if (p.id === playlistId) {
        return { ...p, videos: p.videos.filter(v => v.id !== videoId) };
      }
      return p;
    }));
  };

  const startRename = (playlist: Playlist) => {
    setEditingId(playlist.id);
    setEditTitle(playlist.title);
  };

  const saveRename = (id: string) => {
    if (editTitle.trim()) {
      setPlaylists(playlists.map(p => p.id === id ? { ...p, title: editTitle.trim() } : p));
    }
    setEditingId(null);
  };

  const cancelRename = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const createNewPlaylist = () => {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      title: 'New Playlist',
      updatedAt: 'Just now',
      videos: []
    };
    setPlaylists([newPlaylist, ...playlists]);
    setExpandedId(newPlaylist.id);
    startRename(newPlaylist);
  };

  const addMockVideo = (playlistId: string) => {
    const newVideo: PlaylistVideo = {
      id: `v-${Date.now()}`,
      title: `Recently Uploaded Video ${Math.floor(Math.random() * 100)}`,
      duration: '10:00'
    };
    setPlaylists(playlists.map(p => {
      if (p.id === playlistId) {
        return { ...p, videos: [...p.videos, newVideo], updatedAt: 'Just now' };
      }
      return p;
    }));
  };

  return (
    <div className="max-w-5xl space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100 flex items-center gap-3">
            <ListVideo className="w-6 h-6 text-red-500" /> Playlists
          </h1>
          <p className="text-zinc-400 mt-1">Organize your content and manage video collections.</p>
        </div>
        <button 
          onClick={createNewPlaylist}
          className="bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-md font-medium shadow-sm transition-colors text-sm flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create Playlist
        </button>
      </header>

      <div className="space-y-4">
        {playlists.length === 0 ? (
          <div className="text-center py-12 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
            <ListVideo className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-zinc-300">No playlists yet</h3>
            <p className="text-zinc-500 mt-1">Create your first playlist to organize your videos.</p>
          </div>
        ) : (
          playlists.map((playlist) => {
            const isExpanded = expandedId === playlist.id;
            const isEditing = editingId === playlist.id;

            return (
              <div 
                key={playlist.id} 
                className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden shadow-sm transition-all"
              >
                {/* Playlist Header */}
                <div 
                  onClick={(e) => toggleExpand(playlist.id, e)}
                  className="p-4 hover:bg-zinc-700/30 transition-colors flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-700">
                      <ListVideo className="w-6 h-6 text-zinc-500" />
                    </div>
                    
                    <div className="flex-1">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <input 
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && saveRename(playlist.id)}
                            autoFocus
                            className="bg-zinc-900 border border-red-500/50 rounded px-3 py-1.5 text-zinc-100 focus:outline-none focus:border-red-500 font-medium w-64"
                          />
                          <button onClick={() => saveRename(playlist.id)} className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded transition-colors"><Check className="w-4 h-4" /></button>
                          <button onClick={cancelRename} className="p-1.5 text-zinc-500 hover:bg-zinc-700 rounded transition-colors"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-red-400 transition-colors">{playlist.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-zinc-500">
                            <span>{playlist.videos.length} videos</span>
                            <span>•</span>
                            <span>Updated {playlist.updatedAt}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                     {!isEditing && (
                       <button 
                        onClick={() => startRename(playlist)}
                        className="p-2 text-zinc-500 hover:text-zinc-200 hover:bg-zinc-700 rounded-md transition-colors"
                        title="Rename Playlist"
                       >
                         <Edit2 className="w-4 h-4" />
                       </button>
                     )}
                     <button 
                      onClick={() => deletePlaylist(playlist.id)}
                      className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                      title="Delete Playlist"
                     >
                       <Trash2 className="w-4 h-4" />
                     </button>
                     <div className="w-px h-6 bg-zinc-700 mx-1"></div>
                     <button className="p-2 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                       {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                     </button>
                  </div>
                </div>

                {/* Playlist Videos Content (Expanded state) */}
                {isExpanded && (
                  <div className="border-t border-zinc-700/50 bg-zinc-900/50 p-4">
                    <div className="flex items-center justify-between mb-4 px-2">
                       <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Videos in playlist</h4>
                       <button 
                         onClick={() => addMockVideo(playlist.id)}
                         className="text-xs font-medium text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-500/10"
                       >
                         <Plus className="w-3 h-3" /> Add Video
                       </button>
                    </div>

                    <div className="space-y-2">
                      {playlist.videos.length === 0 ? (
                        <div className="text-center py-6 text-zinc-500 text-sm">
                           No videos in this playlist yet.
                        </div>
                      ) : (
                        playlist.videos.map((video, idx) => (
                          <div key={video.id} className="flex items-center justify-between bg-zinc-800 p-3 rounded-lg border border-zinc-700/50 group">
                             <div className="flex items-center gap-4">
                                <GripVertical className="w-4 h-4 text-zinc-600 cursor-grab" />
                                <span className="text-zinc-500 text-sm font-medium w-4">{idx + 1}</span>
                                <div className="w-16 h-10 bg-zinc-900 rounded border border-zinc-700 flex flex-col justify-end overflow-hidden relative">
                                   <div className="absolute inset-0 flex items-center justify-center">
                                      <Film className="w-4 h-4 text-zinc-700" />
                                   </div>
                                   <span className="absolute bottom-0 right-0 bg-black/80 text-[9px] font-mono text-white px-1 m-0.5 rounded z-10">{video.duration}</span>
                                </div>
                                <span className="font-medium text-zinc-200 text-sm">{video.title}</span>
                             </div>
                             
                             <button 
                               onClick={() => removeVideo(playlist.id, video.id)}
                               className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors opacity-0 group-hover:opacity-100"
                               title="Remove from playlist"
                             >
                               <Trash2 className="w-4 h-4" />
                             </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
