import { useState, useRef } from 'react';
import { UploadCloud, FileVideo, Youtube, X } from 'lucide-react';

export function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-500 pb-12">
      <header>
        <h1 className="text-2xl font-bold text-zinc-100">Upload to YouTube</h1>
        <p className="text-zinc-400 mt-1">Upload your finished videos directly to your channel.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div 
            className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${dragActive ? 'border-red-500 bg-red-500/5' : 'border-zinc-700 hover:border-zinc-500 bg-zinc-800/50'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input 
              ref={inputRef}
              type="file" 
              accept="video/*" 
              className="hidden" 
              onChange={handleChange}
            />
            
            {selectedFile ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <FileVideo className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h3 className="text-zinc-100 font-medium">{selectedFile.name}</h3>
                  <p className="text-zinc-400 text-sm mt-1">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                  className="text-sm text-red-400 hover:text-red-300 transition-colors mt-2"
                >
                  Remove File
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                  <UploadCloud className="w-8 h-8 text-zinc-400" />
                </div>
                <h3 className="text-lg font-medium text-zinc-200 mb-2">Drag and drop video files to upload</h3>
                <p className="text-zinc-500 text-sm max-w-sm">Your videos will be private until you publish them. Supported formats: MP4, MOV, AVI, WMV.</p>
                <div className="mt-6 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-md text-zinc-100 text-sm font-medium transition-colors">
                  Select Files
                </div>
              </>
            )}
          </div>

          <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Title (required)</label>
              <input 
                type="text" 
                placeholder="Add a title that describes your video"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-sans text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Description</label>
              <textarea 
                rows={5}
                placeholder="Tell viewers about your video"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-sans text-sm resize-none"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-800 rounded-xl border border-zinc-700/50 p-6 space-y-5">
             <h3 className="font-semibold text-zinc-100">Publish Details</h3>
             
             <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Visibility</label>
              <select className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-sans text-sm appearance-none">
                <option value="private">Private</option>
                <option value="unlisted">Unlisted</option>
                <option value="public">Public</option>
              </select>
             </div>

             <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Tags</label>
              <input 
                type="text" 
                placeholder="e.g. vlog, setup, editing"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-sans text-sm"
              />
              <p className="text-xs text-zinc-500 mt-2">Separate tags with commas</p>
             </div>
          </div>

          <button 
            className="w-full bg-red-600 hover:bg-red-500 text-white rounded-xl py-3.5 px-4 font-medium transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedFile}
          >
            <Youtube className="w-5 h-5" />
            Upload Video
          </button>
        </div>
      </div>
    </div>
  );
}
