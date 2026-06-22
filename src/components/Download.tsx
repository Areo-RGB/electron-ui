import { useState } from 'react';
import { DownloadCloud, Search, Film, Music, Link as LinkIcon, Loader2 } from 'lucide-react';

export function Download() {
  const [url, setUrl] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [videoFound, setVideoFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsSearching(true);
    setVideoFound(false);
    
    // Simulate API fetch delay
    setTimeout(() => {
      setIsSearching(false);
      setVideoFound(true);
    }, 1000);
  };

  return (
    <div className="max-w-3xl space-y-8 animate-in fade-in duration-500 pb-12">
      <header>
        <h1 className="text-2xl font-bold text-zinc-100">Download Media</h1>
        <p className="text-zinc-400 mt-1">Download videos or extract audio for local editing purposes.</p>
      </header>

      <form onSubmit={handleSearch} className="bg-zinc-800 rounded-xl border border-zinc-700/50 p-6 shadow-sm">
        <label className="block text-sm font-medium text-zinc-300 mb-3">YouTube URL</label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LinkIcon className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-10 pr-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 placeholder-zinc-500 transition-shadow"
              placeholder="https://www.youtube.com/watch?v=..."
              required
            />
          </div>
          <button 
            type="submit"
            disabled={isSearching || !url}
            className="bg-zinc-100 text-zinc-900 px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px]"
          >
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Fetch Info'}
          </button>
        </div>
      </form>

      {videoFound && (
        <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 overflow-hidden shadow-sm animate-in zoom-in-95 duration-300">
          <div className="flex flex-col md:flex-row border-b border-zinc-700/50">
             <div className="md:w-64 bg-zinc-900 h-40 md:h-auto relative">
               {/* Video Thumbnail Placeholder */}
               <div className="absolute inset-0 flex items-center justify-center">
                 <Film className="w-12 h-12 text-zinc-700" />
               </div>
               <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                 10:24
               </div>
             </div>
             <div className="p-6 flex-1">
                <h3 className="text-lg font-medium text-zinc-100 leading-tight mb-2">Beautiful Landscape Scenery - 4K Nature Video</h3>
                <p className="text-zinc-400 text-sm mb-4">Nature Relaxation Channel • 1.2M views</p>
                
                <div className="flex gap-4">
                  <div className="bg-zinc-900/50 p-3 rounded-lg flex-1 border border-zinc-700/50">
                     <p className="text-xs text-zinc-500 mb-1">Quality</p>
                     <p className="text-sm font-medium text-zinc-200">1080p60 (MP4)</p>
                  </div>
                  <div className="bg-zinc-900/50 p-3 rounded-lg flex-1 border border-zinc-700/50">
                     <p className="text-xs text-zinc-500 mb-1">Estimated Size</p>
                     <p className="text-sm font-medium text-zinc-200">~245 MB</p>
                  </div>
                </div>
             </div>
          </div>

          <div className="p-6 bg-zinc-800/50">
            <h4 className="text-sm font-medium text-zinc-300 mb-4">Select Format</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <button className="flex items-center gap-4 p-4 rounded-xl border-2 border-red-500 bg-red-500/5 text-left transition-colors">
                <div className="p-2 bg-red-500/20 text-red-500 rounded-lg">
                  <Film className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-zinc-100">Video (MP4)</p>
                  <p className="text-xs text-zinc-400 mt-0.5">High Quality 1080p</p>
                </div>
              </button>
              <button className="flex items-center gap-4 p-4 rounded-xl border-2 border-transparent hover:border-zinc-600 bg-zinc-900 text-left transition-colors cursor-pointer">
                <div className="p-2 bg-zinc-800 text-zinc-400 rounded-lg">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-zinc-100">Audio Only (MP3)</p>
                  <p className="text-xs text-zinc-400 mt-0.5">High Quality 320kbps</p>
                </div>
              </button>
            </div>

            <button className="w-full bg-red-600 hover:bg-red-500 text-white rounded-xl py-3.5 px-4 font-medium transition-colors shadow-sm flex items-center justify-center gap-2">
              <DownloadCloud className="w-5 h-5" />
              Start Download
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
