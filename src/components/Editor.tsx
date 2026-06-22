import { Play, Pause, SkipBack, SkipForward, Scissors, Layers, Settings2, Volume2, Spline } from 'lucide-react';
import { useState } from 'react';

export function Editor() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Local Editor</h1>
          <p className="text-zinc-400 text-sm mt-1">Editing: Q3 Development Update.mp4</p>
        </div>
        <button className="bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-md font-medium shadow-sm transition-colors text-sm">
          Export Video
        </button>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 min-h-0 flex flex-col gap-6">
        {/* Top: Video Player */}
        <div className="flex-1 bg-black rounded-xl border border-zinc-700/50 relative flex items-center justify-center overflow-hidden shadow-xl ring-1 ring-white/5 shadow-black/50">
           {/* Placeholder for video frame */}
           <div className="text-center text-zinc-600 space-y-4">
              <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Play className="w-8 h-8 text-zinc-700 translate-x-0.5" />
              </div>
              <p className="font-mono text-sm tracking-widest uppercase">Video Canvas</p>
           </div>

           {/* Overlay Controls */}
           <div className="absolute top-4 right-4 flex gap-2">
             <button className="w-8 h-8 bg-zinc-900/80 backdrop-blur rounded flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
               <Settings2 className="w-4 h-4" />
             </button>
           </div>
           
           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-zinc-900/90 backdrop-blur px-6 py-3 rounded-full border border-zinc-700 shadow-2xl">
              <button className="text-zinc-400 hover:text-white transition-colors">
                 <SkipBack className="w-5 h-5 fill-current" />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors shadow-lg"
              >
                 {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
              </button>
              <button className="text-zinc-400 hover:text-white transition-colors">
                 <SkipForward className="w-5 h-5 fill-current" />
              </button>
              <div className="w-px h-6 bg-zinc-700 mx-2" />
              <button className="text-zinc-400 hover:text-white transition-colors">
                <Volume2 className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono text-zinc-400 w-16 text-center">02:14:05</span>
           </div>
        </div>

        {/* Bottom: Timeline */}
        <div className="h-64 bg-zinc-800 rounded-xl border border-zinc-700/50 flex flex-col shadow-sm">
           {/* Timeline Context Menu */}
           <div className="h-10 border-b border-zinc-700/50 flex items-center justify-between px-4 bg-zinc-800/80 rounded-t-xl">
             <div className="flex gap-2">
                <button className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 rounded transition-colors" title="Cut">
                  <Scissors className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 rounded transition-colors" title="Add Layer">
                  <Layers className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 rounded transition-colors" title="Transitions">
                  <Spline className="w-4 h-4" />
                </button>
             </div>
             <div className="flex items-center gap-3 w-48">
                <span className="text-xs text-zinc-500">Zoom</span>
                <input type="range" className="flex-1 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-500" />
             </div>
           </div>

           {/* Tracks Area */}
           <div className="flex-1 relative overflow-y-auto overflow-x-hidden p-4 space-y-2 group">
              {/* Playhead */}
              <div className="absolute top-0 bottom-0 left-[35%] w-px bg-red-500 z-20 overflow-visible before:content-[''] before:absolute before:-top-1 before:-translate-x-1.5 before:w-3 before:h-2 before:bg-red-500 before:rounded-sm"></div>

              {/* Video Track 1 */}
              <div className="h-14 bg-zinc-900 rounded-md flex items-center relative overflow-hidden border border-zinc-700/80">
                 <div className="w-24 border-r border-zinc-700 h-full flex flex-col justify-center px-3 bg-zinc-800/50 z-10 sticky left-0">
                    <span className="text-xs font-semibold text-zinc-300">V1</span>
                 </div>
                 <div className="flex-1 flex gap-1 px-4 items-center">
                    <div className="h-10 bg-indigo-500/20 border border-indigo-500/40 rounded w-1/3 flex items-center px-3" />
                    <div className="h-10 bg-red-500/20 border-l-2 border-r-2 border-y border-y-red-500/40 border-l-red-500 border-r-red-400 rounded-sm w-2/3 flex items-center px-3 relative shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                       <span className="text-[10px] text-zinc-300 font-medium truncate">A-Roll.mp4</span>
                    </div>
                 </div>
              </div>

              {/* Audio Track 1 */}
              <div className="h-14 bg-zinc-900 rounded-md flex items-center relative overflow-hidden border border-zinc-700/80">
                 <div className="w-24 border-r border-zinc-700 h-full flex flex-col justify-center px-3 bg-zinc-800/50 z-10 sticky left-0">
                    <span className="text-xs font-semibold text-zinc-300">A1</span>
                 </div>
                 <div className="flex-1 flex gap-1 px-4 items-center">
                    <div className="h-10 bg-emerald-500/10 border border-emerald-500/30 rounded w-full flex items-center justify-center opacity-70">
                       <div className="w-full h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0wIDVMMTAgMTBMMjAgNUwzMCAxMEw0MCA1TDUwIDEwTDYwIDVMNzAgMTBMODAgNUw5MCAxMEwxMDAgNSIgc3Ryb2tlPSIjMTRiODg2IiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] bg-repeat-x opacity-50" />
                    </div>
                 </div>
              </div>

           </div>
        </div>
      </div>
    </div>
  );
}
